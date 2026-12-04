ALTER TABLE public.certificates
  ADD COLUMN IF NOT EXISTS snapshot jsonb,
  ADD COLUMN IF NOT EXISTS enrollment_id uuid,
  ADD COLUMN IF NOT EXISTS version integer NOT NULL DEFAULT 1,
  ADD COLUMN IF NOT EXISTS reissued_at timestamptz,
  ADD COLUMN IF NOT EXISTS reissue_reason text,
  ADD COLUMN IF NOT EXISTS reissued_by uuid;

CREATE TABLE IF NOT EXISTS public.certificate_revisions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  certificate_id uuid NOT NULL REFERENCES public.certificates(id) ON DELETE CASCADE,
  version integer NOT NULL,
  snapshot jsonb,
  file_path text,
  reason text NOT NULL,
  actor_id uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.certificate_revisions TO authenticated;
GRANT ALL ON public.certificate_revisions TO service_role;
ALTER TABLE public.certificate_revisions ENABLE ROW LEVEL SECURITY;
CREATE POLICY cert_revisions_admin_read ON public.certificate_revisions FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin') AND EXISTS (
    SELECT 1 FROM public.certificates c WHERE c.id = certificate_id AND public.can_see_user(c.user_id)));

CREATE OR REPLACE FUNCTION public.certificate_build_snapshot(_user uuid, _track uuid, _issued timestamptz)
RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT jsonb_build_object(
    'student', regexp_replace(trim(coalesce(p.nome, '')), '\s+', ' ', 'g'),
    'course', t.title,
    'hours', t.estimated_hours,
    'instructor', t.instructor,
    'started_at', e.enrolled_at,
    'completed_at', coalesce(e.completed_at, _issued),
    'issued_at', _issued,
    'enrollment_id', e.id,
    'institution', 'Nexti Academy')
  FROM public.tracks t
  LEFT JOIN public.profiles p ON p.user_id = _user
  LEFT JOIN public.enrollments e ON e.user_id = _user AND e.track_id = _track
  WHERE t.id = _track
$$;
REVOKE EXECUTE ON FUNCTION public.certificate_build_snapshot(uuid, uuid, timestamptz) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.certificate_build_snapshot(uuid, uuid, timestamptz) TO service_role;

CREATE OR REPLACE FUNCTION public.certificate_before_insert()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  -- Código aleatório (64 bits, gerador criptográfico), independente do que o chamador enviar.
  NEW.certificate_code := upper(encode(extensions.gen_random_bytes(8), 'hex'));
  NEW.issued_at := coalesce(NEW.issued_at, now());
  NEW.snapshot := public.certificate_build_snapshot(NEW.user_id, NEW.track_id, NEW.issued_at);
  NEW.enrollment_id := (NEW.snapshot->>'enrollment_id')::uuid;
  NEW.version := 1;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS certificate_before_insert ON public.certificates;
CREATE TRIGGER certificate_before_insert BEFORE INSERT ON public.certificates
  FOR EACH ROW EXECUTE FUNCTION public.certificate_before_insert();

-- Registros já existentes: congela os dados atuais, preservando código e PDF.
UPDATE public.certificates c
   SET snapshot = public.certificate_build_snapshot(c.user_id, c.track_id, c.issued_at),
       enrollment_id = (public.certificate_build_snapshot(c.user_id, c.track_id, c.issued_at)->>'enrollment_id')::uuid
 WHERE c.snapshot IS NULL;

-- Emissão e alteração apenas pelos processos do servidor.
REVOKE INSERT, UPDATE, DELETE ON public.certificates FROM anon, authenticated;

CREATE OR REPLACE FUNCTION public.guard_track_certificates()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF EXISTS (SELECT 1 FROM public.certificates WHERE track_id = OLD.id) THEN
    RAISE EXCEPTION 'Este curso tem certificados emitidos e não pode ser excluído. Arquive-o para preservar a validação.';
  END IF;
  RETURN OLD;
END $$;
DROP TRIGGER IF EXISTS guard_track_certificates ON public.tracks;
CREATE TRIGGER guard_track_certificates BEFORE DELETE ON public.tracks
  FOR EACH ROW EXECUTE FUNCTION public.guard_track_certificates();

CREATE OR REPLACE FUNCTION public.verify_certificate(_code text)
RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT COALESCE((
    SELECT jsonb_build_object(
      'found', true,
      'valid', c.revoked_at IS NULL,
      'revoked', c.revoked_at IS NOT NULL,
      'revoked_at', c.revoked_at,
      'code', c.certificate_code,
      'course', s->>'course',
      'hours', s->'hours',
      'completed_at', s->>'completed_at',
      'issued_at', coalesce(s->>'issued_at', c.issued_at::text),
      'student', s->>'student',
      'version', c.version,
      'reissued_at', c.reissued_at,
      'institution', 'Nexti Academy')
    FROM public.certificates c
    CROSS JOIN LATERAL (SELECT coalesce(c.snapshot, public.certificate_build_snapshot(c.user_id, c.track_id, c.issued_at)) AS s) x
    WHERE length(_code) <= 64 AND upper(c.certificate_code) = upper(trim(_code))
    LIMIT 1
  ), jsonb_build_object('found', false))
$$;
GRANT EXECUTE ON FUNCTION public.verify_certificate(text) TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.admin_revoke_certificate(_id uuid, _reason text)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE _c certificates;
BEGIN
  IF NOT has_role(auth.uid(), 'admin') THEN RAISE EXCEPTION 'Acesso restrito a administradores'; END IF;
  IF coalesce(length(trim(_reason)),0) < 3 THEN RAISE EXCEPTION 'Informe o motivo da revogação'; END IF;
  SELECT * INTO _c FROM certificates WHERE id = _id FOR UPDATE;
  IF NOT FOUND OR NOT can_see_user(_c.user_id) THEN RAISE EXCEPTION 'Certificado não encontrado'; END IF;
  IF _c.revoked_at IS NOT NULL THEN RETURN jsonb_build_object('ok', true, 'already', true); END IF;
  UPDATE certificates SET revoked_at = now(), status = 'revoked', revoked_reason = trim(_reason), revoked_by = auth.uid() WHERE id = _id;
  INSERT INTO audit_logs(user_id, action, entity_type, entity_id, details)
  VALUES (auth.uid(), 'revoke_certificate', 'certificate', _id::text, jsonb_build_object('code', _c.certificate_code, 'reason', trim(_reason)));
  RETURN jsonb_build_object('ok', true);
END $$;

CREATE OR REPLACE FUNCTION public.admin_reissue_certificate(_id uuid, _reason text)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE _c certificates; _snap jsonb;
BEGIN
  IF NOT has_role(auth.uid(), 'admin') THEN RAISE EXCEPTION 'Acesso restrito a administradores'; END IF;
  IF coalesce(length(trim(_reason)),0) < 3 THEN RAISE EXCEPTION 'Informe o motivo da correção'; END IF;
  SELECT * INTO _c FROM certificates WHERE id = _id FOR UPDATE;
  IF NOT FOUND OR NOT can_see_user(_c.user_id) THEN RAISE EXCEPTION 'Certificado não encontrado'; END IF;
  IF _c.revoked_at IS NOT NULL THEN RAISE EXCEPTION 'Certificado revogado não pode ser reemitido'; END IF;
  _snap := certificate_build_snapshot(_c.user_id, _c.track_id, _c.issued_at);
  IF _snap IS NULL THEN RAISE EXCEPTION 'Curso do certificado não encontrado'; END IF;
  INSERT INTO certificate_revisions(certificate_id, version, snapshot, file_path, reason, actor_id)
  VALUES (_c.id, _c.version, _c.snapshot, _c.file_path, trim(_reason), auth.uid());
  UPDATE certificates SET snapshot = _snap, enrollment_id = (_snap->>'enrollment_id')::uuid, version = _c.version + 1,
         reissued_at = now(), reissue_reason = trim(_reason), reissued_by = auth.uid(),
         file_path = NULL, status = 'pending', generation_error = NULL
   WHERE id = _id;
  INSERT INTO audit_logs(user_id, action, entity_type, entity_id, details)
  VALUES (auth.uid(), 'reissue_certificate', 'certificate', _id::text,
          jsonb_build_object('code', _c.certificate_code, 'reason', trim(_reason), 'previous_version', _c.version));
  RETURN jsonb_build_object('ok', true, 'version', _c.version + 1);
END $$;
REVOKE EXECUTE ON FUNCTION public.admin_reissue_certificate(uuid, text) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.admin_reissue_certificate(uuid, text) TO authenticated, service_role;