CREATE TABLE public.collaborator_preregistrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE CHECK (email = lower(trim(email)) AND length(email) <= 255),
  nome text NOT NULL CHECK (length(trim(nome)) >= 2 AND length(nome) <= 100),
  empresa text,
  cargo text,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed')),
  source_system text,
  completed_user_id uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz
);

REVOKE ALL ON public.collaborator_preregistrations FROM anon, authenticated;
GRANT ALL ON public.collaborator_preregistrations TO service_role;
ALTER TABLE public.collaborator_preregistrations ENABLE ROW LEVEL SECURITY;

CREATE INDEX collaborator_preregistrations_completed_user_idx
  ON public.collaborator_preregistrations (completed_user_id)
  WHERE completed_user_id IS NOT NULL;

CREATE INDEX collaborator_preregistrations_status_idx
  ON public.collaborator_preregistrations (status, created_at DESC);

CREATE TABLE public.preregistration_rate_limits (
  fingerprint text PRIMARY KEY,
  attempts integer NOT NULL DEFAULT 1,
  window_start timestamptz NOT NULL DEFAULT now()
);

REVOKE ALL ON public.preregistration_rate_limits FROM anon, authenticated;
GRANT ALL ON public.preregistration_rate_limits TO service_role;
ALTER TABLE public.preregistration_rate_limits ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.preregistration_rate_limit(_fingerprint text, _max integer DEFAULT 20)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  n integer;
BEGIN
  IF _fingerprint !~ '^[a-f0-9]{64}$' THEN
    RETURN false;
  END IF;
  INSERT INTO public.preregistration_rate_limits (fingerprint)
  VALUES (_fingerprint)
  ON CONFLICT (fingerprint) DO UPDATE
    SET attempts = CASE
          WHEN public.preregistration_rate_limits.window_start < now() - interval '1 hour' THEN 1
          ELSE public.preregistration_rate_limits.attempts + 1
        END,
        window_start = CASE
          WHEN public.preregistration_rate_limits.window_start < now() - interval '1 hour' THEN now()
          ELSE public.preregistration_rate_limits.window_start
        END
  RETURNING attempts INTO n;
  RETURN n <= greatest(1, least(coalesce(_max, 20), 60));
END;
$function$;

REVOKE ALL ON FUNCTION public.preregistration_rate_limit(text, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.preregistration_rate_limit(text, integer) TO service_role;

CREATE OR REPLACE FUNCTION public.finalize_collaborator_preregistration(
  _prereg_id uuid,
  _user_id uuid,
  _nome text,
  _cpf text,
  _telefone text,
  _workplace text,
  _cargo text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  r public.collaborator_preregistrations;
  _company uuid;
  _granted integer;
BEGIN
  SELECT * INTO r
  FROM public.collaborator_preregistrations
  WHERE id = _prereg_id
  FOR UPDATE;

  IF NOT FOUND OR r.status <> 'pending' THEN
    RAISE EXCEPTION 'Pré-cadastro não encontrado ou já concluído.';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM auth.users WHERE id = _user_id AND lower(email) = r.email
  ) THEN
    RAISE EXCEPTION 'Conta incompatível com o pré-cadastro.';
  END IF;

  IF EXISTS (
    SELECT 1 FROM public.profiles WHERE cpf = _cpf AND user_id <> _user_id
  ) THEN
    RAISE EXCEPTION 'Este CPF já está cadastrado.';
  END IF;

  UPDATE public.profiles
  SET nome = trim(_nome),
      cpf = _cpf,
      telefone = _telefone,
      workplace_empresa = trim(_workplace),
      cargo = NULLIF(trim(coalesce(_cargo, '')), ''),
      application_access_status = 'approved',
      is_active = true,
      updated_at = now()
  WHERE user_id = _user_id;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Perfil do colaborador não localizado.';
  END IF;

  INSERT INTO public.user_roles (user_id, role)
  VALUES (_user_id, 'user')
  ON CONFLICT (user_id, role) DO NOTHING;

  _company := public.default_company_id();
  IF _company IS NOT NULL THEN
    INSERT INTO public.learning_company_memberships (user_id, company_id, role, revoked_at, validated_at)
    VALUES (_user_id, _company, 'member', NULL, now())
    ON CONFLICT (user_id, company_id) DO UPDATE
      SET revoked_at = NULL,
          validated_at = now();
  END IF;

  WITH eligible AS (
    SELECT c.track_id
    FROM public.access_request_catalog c
    WHERE public.access_request_course_available(c.track_id)
      AND NOT public.access_track_requires_named(c.track_id)
  ),
  ins_grants AS (
    INSERT INTO public.access_course_grants (user_id, track_id, granted_by)
    SELECT _user_id, e.track_id, _user_id
    FROM eligible e
    ON CONFLICT (user_id, track_id) DO NOTHING
    RETURNING track_id
  ),
  ins_enroll AS (
    INSERT INTO public.enrollments (user_id, track_id)
    SELECT _user_id, e.track_id
    FROM eligible e
    ON CONFLICT (user_id, track_id) DO NOTHING
    RETURNING track_id
  )
  SELECT count(*) INTO _granted FROM eligible;

  UPDATE public.collaborator_preregistrations
  SET status = 'completed',
      nome = trim(_nome),
      empresa = trim(_workplace),
      cargo = NULLIF(trim(coalesce(_cargo, '')), ''),
      completed_user_id = _user_id,
      completed_at = now(),
      updated_at = now()
  WHERE id = _prereg_id;

  RETURN jsonb_build_object('ok', true, 'granted_courses', coalesce(_granted, 0));
END;
$function$;

REVOKE ALL ON FUNCTION public.finalize_collaborator_preregistration(uuid, uuid, text, text, text, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.finalize_collaborator_preregistration(uuid, uuid, text, text, text, text, text) TO service_role;

CREATE OR REPLACE FUNCTION public.learning_course_access(_track uuid, _user uuid)
RETURNS boolean
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path TO 'public'
AS $function$
  SELECT (_user = auth.uid() AND public.is_master() AND EXISTS(SELECT 1 FROM tracks WHERE id = _track))
  OR (
    _user IS NOT NULL
    AND EXISTS(
      SELECT 1 FROM profiles p
      WHERE p.user_id = _user
        AND p.application_access_status = 'approved'
        AND coalesce(p.is_active, true)
    )
    AND (
      (
        EXISTS(
          SELECT 1
          FROM access_course_grants g
          JOIN tracks t ON t.id = g.track_id
          WHERE g.user_id = _user
            AND g.track_id = _track
            AND t.is_active
            AND (
              t.company_id = public.user_company_id(_user)
              OR EXISTS(
                SELECT 1 FROM track_company_access a
                WHERE a.track_id = t.id AND a.company_id = public.user_company_id(_user)
              )
            )
        )
        AND NOT EXISTS(
          SELECT 1 FROM enrollments e
          WHERE e.user_id = _user
            AND e.track_id = _track
            AND NOT access_window_ok(e.access_starts_at, e.access_expires_at)
        )
      )
      OR (
        NOT EXISTS(SELECT 1 FROM access_request_accounts WHERE user_id = _user)
        AND NOT EXISTS(
          SELECT 1 FROM collaborator_preregistrations
          WHERE completed_user_id = _user AND status = 'completed'
        )
        AND (
          has_role(_user, 'admin')
          OR EXISTS(
            SELECT 1 FROM tracks t
            WHERE t.id = _track
              AND t.is_active
              AND (
                learning_course_via_path(_track, _user)
                OR (
                  NOT t.learning_path_restricted
                  AND NOT EXISTS(
                    SELECT 1 FROM enrollments e
                    WHERE e.track_id = _track
                      AND e.user_id = _user
                      AND NOT access_window_ok(e.access_starts_at, e.access_expires_at)
                  )
                )
              )
          )
        )
      )
    )
  );
$function$;