ALTER TABLE public.profiles ADD COLUMN application_access_status text NOT NULL DEFAULT 'approved';
ALTER TABLE public.learning_paths ADD COLUMN named_approval_required boolean NOT NULL DEFAULT false;
UPDATE public.learning_paths SET named_approval_required=true WHERE name IN ('LMA','Integração e Desenvolvimento','T&D');
CREATE TABLE public.access_request_catalog (track_id uuid PRIMARY KEY REFERENCES public.tracks(id), title text NOT NULL, position integer NOT NULL UNIQUE);
GRANT SELECT ON public.access_request_catalog TO anon, authenticated;
GRANT ALL ON public.access_request_catalog TO service_role;
ALTER TABLE public.access_request_catalog ENABLE ROW LEVEL SECURITY;
CREATE POLICY catalog_public ON public.access_request_catalog FOR SELECT TO anon,authenticated USING (true);
INSERT INTO public.access_request_catalog(track_id,title,position)
SELECT t.id, v.title,v.position FROM (VALUES
('Instalação de Terminais e Aplicativo',1),('Nexti - Control',2),('Nexti - Quiosque',3),('Nexti - Operador de Mesa',4),('Nexti - Livro de Ocorrências',5),('Nexti - DOC''s',6),('Nexti - Direct',7),('Nexti - Dashboard',8),('Nexti - Administração de Cadastros',9),('Nexti - Quiosque Facial',10),('Nexti - Requisição de Operação',11),('Nexti - RH Digital',12),('Nexti - Start',13),('Nexti - Supervisor de Aplicativos e Terminais',14),('Nexti - Time',15),('Nexti - Visão Geral',16),('Nexti Talent',17),('Nexti - Checklist',18)) v(title,position)
JOIN public.tracks t ON t.title=CASE WHEN v.position=18 THEN 'Nexti- Checklist' ELSE v.title END
WHERE EXISTS(SELECT 1 FROM public.learning_path_courses c JOIN public.learning_paths p ON p.id=c.path_id WHERE c.track_id=t.id AND p.name='Jornada de Aprendizagem');
DO $$ BEGIN IF (SELECT count(*) FROM public.access_request_catalog)<>18 THEN RAISE EXCEPTION 'Os 18 cursos da Jornada precisam estar vinculados antes de ativar solicitações'; END IF; END $$;
CREATE TABLE public.access_requests (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), company_id uuid NOT NULL DEFAULT public.default_company_id(),
 full_name text NOT NULL, email text NOT NULL UNIQUE, workplace text NOT NULL, phone text NOT NULL,
 requested_courses uuid[] NOT NULL, approved_courses uuid[] NOT NULL DEFAULT '{}',
 status text NOT NULL DEFAULT 'pending', user_id uuid, reviewed_by uuid, reviewed_at timestamptz,
 review_note text, processing_at timestamptz, last_error text, created_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT ON public.access_requests TO authenticated;
GRANT ALL ON public.access_requests TO service_role;
ALTER TABLE public.access_requests ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.access_request_accounts (user_id uuid PRIMARY KEY, request_id uuid NOT NULL REFERENCES public.access_requests(id));
GRANT SELECT ON public.access_request_accounts TO authenticated;
GRANT ALL ON public.access_request_accounts TO service_role;
ALTER TABLE public.access_request_accounts ENABLE ROW LEVEL SECURITY;
CREATE POLICY account_self ON public.access_request_accounts FOR SELECT TO authenticated USING (user_id=auth.uid());
CREATE TABLE public.access_course_grants (user_id uuid NOT NULL, track_id uuid NOT NULL REFERENCES public.tracks(id), granted_by uuid NOT NULL, granted_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY(user_id,track_id));
GRANT SELECT ON public.access_course_grants TO authenticated;
GRANT ALL ON public.access_course_grants TO service_role;
ALTER TABLE public.access_course_grants ENABLE ROW LEVEL SECURITY;
CREATE POLICY course_grant_self ON public.access_course_grants FOR SELECT TO authenticated USING(user_id=auth.uid());
CREATE TABLE public.access_request_email_jobs (id uuid PRIMARY KEY DEFAULT gen_random_uuid(),request_id uuid NOT NULL REFERENCES public.access_requests(id), recipient text NOT NULL, status text NOT NULL DEFAULT 'blocked_config', last_error text DEFAULT 'Domínio de envio não configurado', created_at timestamptz NOT NULL DEFAULT now(), UNIQUE(request_id,recipient));
GRANT SELECT ON public.access_request_email_jobs TO authenticated;
GRANT ALL ON public.access_request_email_jobs TO service_role;
ALTER TABLE public.access_request_email_jobs ENABLE ROW LEVEL SECURITY;
CREATE OR REPLACE FUNCTION public.access_named_approver(_user uuid) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 SELECT EXISTS(SELECT 1 FROM auth.users u JOIN public.learning_company_memberships m ON m.user_id=u.id JOIN public.profiles p ON p.user_id=u.id WHERE u.id=_user AND lower(u.email) IN ('aline.rodriguez@nexti.com','daniela.ribeiro@nexti.com','alessandra.lopes@nexti.com','maria.martins@nexti.com') AND u.email_confirmed_at IS NOT NULL AND m.company_id=public.default_company_id() AND m.revoked_at IS NULL AND p.is_active AND p.application_access_status='approved'); $$;
REVOKE ALL ON FUNCTION public.access_named_approver(uuid) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.access_named_approver(uuid) TO authenticated,service_role;
CREATE OR REPLACE FUNCTION public.access_request_manager() RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 SELECT auth.uid() IS NOT NULL AND (NOT public.has_role(auth.uid(),'master') OR public.is_master()) AND (public.is_master() OR (public.current_company_id()=public.default_company_id() AND (public.has_role(auth.uid(),'admin') OR public.access_named_approver(auth.uid())))); $$;
REVOKE ALL ON FUNCTION public.access_request_manager() FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.access_request_manager() TO authenticated,service_role;
CREATE POLICY requests_managers ON public.access_requests FOR SELECT TO authenticated USING(public.access_request_manager() AND company_id=public.default_company_id());
CREATE POLICY email_jobs_managers ON public.access_request_email_jobs FOR SELECT TO authenticated USING(public.access_request_manager());
CREATE OR REPLACE FUNCTION public.access_track_requires_named(_track uuid) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 SELECT EXISTS(SELECT 1 FROM public.learning_path_courses c JOIN public.learning_paths p ON p.id=c.path_id WHERE c.track_id=_track AND p.named_approval_required); $$;
REVOKE ALL ON FUNCTION public.access_track_requires_named(uuid) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.access_track_requires_named(uuid) TO authenticated,service_role;
CREATE OR REPLACE FUNCTION public.submit_access_request(_data jsonb) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE em text:=lower(btrim(_data->>'email')); ids uuid[]; rid uuid;
BEGIN
 IF length(btrim(coalesce(_data->>'full_name',''))) NOT BETWEEN 2 AND 100 OR length(em)>255 OR em !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' OR NOT public.is_corporate_email(em) OR length(btrim(coalesce(_data->>'workplace',''))) NOT BETWEEN 2 AND 150 OR coalesce(_data->>'phone','') !~ '^[0-9]{10,11}$' OR jsonb_typeof(_data->'courses') IS DISTINCT FROM 'array' THEN RAISE EXCEPTION 'Confira os dados obrigatórios e utilize e-mail corporativo'; END IF;
 SELECT array_agg(DISTINCT x::uuid) INTO ids FROM jsonb_array_elements_text(_data->'courses') x;
 IF cardinality(ids) IS NULL OR cardinality(ids) NOT BETWEEN 1 AND 18 OR EXISTS(SELECT 1 FROM unnest(ids) x WHERE NOT EXISTS(SELECT 1 FROM public.access_request_catalog a JOIN public.tracks t ON t.id=a.track_id JOIN public.learning_path_courses c ON c.track_id=t.id JOIN public.learning_paths p ON p.id=c.path_id WHERE a.track_id=x AND t.is_active AND p.name='Jornada de Aprendizagem' AND NOT public.access_track_requires_named(x))) THEN RAISE EXCEPTION 'Selecione apenas cursos disponíveis da Jornada de Aprendizagem'; END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(em,0));
 IF EXISTS(SELECT 1 FROM auth.users WHERE lower(email)=em) OR EXISTS(SELECT 1 FROM public.access_requests WHERE email=em) THEN RETURN; END IF;
 INSERT INTO public.access_requests(full_name,email,workplace,phone,requested_courses) VALUES(btrim(_data->>'full_name'),em,btrim(_data->>'workplace'),_data->>'phone',ids) RETURNING id INTO rid;
 INSERT INTO public.access_request_email_jobs(request_id,recipient) VALUES(rid,'universidade@nexti.com'),(rid,'aline.rodriguez@nexti.com');
 INSERT INTO public.notifications(user_id,title,message,type) SELECT u.id,'Solicitação de acesso pendente','Uma nova solicitação aguarda análise em Solicitações de acesso.','info' FROM auth.users u WHERE lower(u.email) IN ('universidade@nexti.com','aline.rodriguez@nexti.com');
END; $$;
REVOKE ALL ON FUNCTION public.submit_access_request(jsonb) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.submit_access_request(jsonb) TO service_role;
CREATE OR REPLACE FUNCTION public.review_access_request(_id uuid,_decision text,_courses uuid[] DEFAULT '{}',_note text DEFAULT '') RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE r public.access_requests;
BEGIN
 IF NOT public.access_request_manager() THEN RAISE EXCEPTION 'Sem permissão para analisar solicitações'; END IF;
 SELECT * INTO r FROM public.access_requests WHERE id=_id FOR UPDATE;
 IF NOT FOUND OR r.status NOT IN ('pending','processing') OR (r.status='processing' AND r.processing_at>now()-interval '10 minutes') THEN RAISE EXCEPTION 'Solicitação indisponível ou em análise'; END IF;
 IF length(_note)>1000 OR _decision NOT IN ('approve','reject') THEN RAISE EXCEPTION 'Decisão inválida'; END IF;
 IF _decision='reject' THEN
 UPDATE public.access_requests SET status='rejected',reviewed_by=auth.uid(),reviewed_at=now(),review_note=_note WHERE id=_id;
 ELSE
 IF cardinality(_courses) NOT BETWEEN 1 AND 18 OR cardinality(_courses) IS NULL OR NOT _courses <@ r.requested_courses OR EXISTS(SELECT 1 FROM unnest(_courses) x WHERE NOT EXISTS(SELECT 1 FROM public.access_request_catalog a JOIN public.learning_path_courses c ON c.track_id=a.track_id JOIN public.learning_paths p ON p.id=c.path_id JOIN public.tracks t ON t.id=a.track_id WHERE a.track_id=x AND p.name='Jornada de Aprendizagem' AND t.is_active) OR public.access_track_requires_named(x)) THEN RAISE EXCEPTION 'Selecione cursos solicitados e disponíveis da Jornada'; END IF;
 UPDATE public.access_requests SET status='processing',processing_at=now(),reviewed_by=auth.uid(),approved_courses=_courses,review_note=_note,last_error=NULL WHERE id=_id;
 END IF;
 INSERT INTO public.audit_logs(user_id,action,entity_type,entity_id) VALUES(auth.uid(),'access_request.'||_decision,'access_requests',_id::text);
 RETURN jsonb_build_object('email',r.email,'full_name',r.full_name,'workplace',r.workplace,'phone',r.phone);
END; $$;
REVOKE ALL ON FUNCTION public.review_access_request(uuid,text,uuid[],text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.review_access_request(uuid,text,uuid[],text) TO authenticated;
CREATE OR REPLACE FUNCTION public.finalize_access_request(_id uuid,_user uuid) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE r public.access_requests;
BEGIN
 SELECT * INTO r FROM public.access_requests WHERE id=_id FOR UPDATE;
 IF NOT FOUND OR r.status<>'processing' OR NOT EXISTS(SELECT 1 FROM auth.users WHERE id=_user AND lower(email)=r.email) THEN RAISE EXCEPTION 'Aprovação inválida'; END IF;
 IF EXISTS(SELECT 1 FROM unnest(r.approved_courses) x WHERE public.access_track_requires_named(x)) THEN RAISE EXCEPTION 'Curso restrito não pode ser aprovado no cadastro público'; END IF;
 INSERT INTO public.access_request_accounts(user_id,request_id) VALUES(_user,r.id) ON CONFLICT(user_id) DO NOTHING;
 INSERT INTO public.access_course_grants(user_id,track_id,granted_by) SELECT _user,x,r.reviewed_by FROM unnest(r.approved_courses) x ON CONFLICT(user_id,track_id) DO NOTHING;
 UPDATE public.profiles SET application_access_status='approved',is_active=true,workplace_empresa=r.workplace,telefone=r.phone WHERE user_id=_user;
 INSERT INTO public.user_roles(user_id,role) VALUES(_user,'user') ON CONFLICT(user_id,role) DO NOTHING;
 INSERT INTO public.learning_company_memberships(user_id,company_id,validated_by,role) VALUES(_user,r.company_id,r.reviewed_by,'member') ON CONFLICT(user_id,company_id) DO UPDATE SET revoked_at=NULL,validated_by=excluded.validated_by,validated_at=now();
 INSERT INTO public.enrollments(user_id,track_id) SELECT _user,x FROM unnest(r.approved_courses) x ON CONFLICT(user_id,track_id) DO NOTHING;
 UPDATE public.access_requests SET status='approved',user_id=_user,reviewed_at=now(),last_error=NULL WHERE id=_id;
END; $$;
REVOKE ALL ON FUNCTION public.finalize_access_request(uuid,uuid) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.finalize_access_request(uuid,uuid) TO service_role;
CREATE OR REPLACE FUNCTION public.handle_new_user() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ BEGIN
 INSERT INTO public.profiles(user_id,nome,email,empresa,cargo,application_access_status) VALUES(NEW.id,coalesce(NEW.raw_user_meta_data->>'nome',NEW.email),NEW.email,NULLIF(NEW.raw_user_meta_data->>'empresa',''),NULLIF(NEW.raw_user_meta_data->>'cargo',''),'pending'); RETURN NEW; END; $$;
CREATE OR REPLACE FUNCTION public.learning_course_access(_track uuid,_user uuid) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 SELECT _user IS NOT NULL AND EXISTS(SELECT 1 FROM profiles p WHERE p.user_id=_user AND p.application_access_status='approved' AND coalesce(p.is_active,true)) AND
 CASE WHEN EXISTS(SELECT 1 FROM access_request_accounts WHERE user_id=_user) THEN
 EXISTS(SELECT 1 FROM access_course_grants g JOIN tracks t ON t.id=g.track_id WHERE g.user_id=_user AND g.track_id=_track AND t.is_active AND (t.company_id=public.user_company_id(_user) OR EXISTS(SELECT 1 FROM track_company_access a WHERE a.track_id=t.id AND a.company_id=public.user_company_id(_user)))) AND NOT EXISTS(SELECT 1 FROM enrollments e WHERE e.user_id=_user AND e.track_id=_track AND NOT access_window_ok(e.access_starts_at,e.access_expires_at))
 ELSE (has_role(_user,'admin') OR EXISTS(SELECT 1 FROM tracks t WHERE t.id=_track AND t.is_active AND (learning_course_via_path(_track,_user) OR (NOT t.learning_path_restricted AND NOT EXISTS(SELECT 1 FROM enrollments e WHERE e.track_id=_track AND e.user_id=_user AND NOT access_window_ok(e.access_starts_at,e.access_expires_at)))))) END;
$$;
CREATE OR REPLACE FUNCTION public.guard_named_access_release() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE protected boolean; actor uuid:=auth.uid();
BEGIN
 IF TG_TABLE_NAME='learning_path_grants' THEN
  IF NEW.revoked_at IS NOT NULL THEN RETURN NEW; END IF;
  SELECT named_approval_required OR EXISTS(SELECT 1 FROM learning_path_courses c WHERE c.path_id=NEW.path_id AND public.access_track_requires_named(c.track_id)) INTO protected FROM learning_paths WHERE id=NEW.path_id;
 ELSE protected:=public.access_track_requires_named(NEW.track_id); END IF;
 IF protected THEN
  IF TG_TABLE_NAME='enrollments' AND actor=NEW.user_id AND public.learning_course_access(NEW.track_id,NEW.user_id) THEN RETURN NEW; END IF;
  IF actor IS NULL OR NOT public.access_named_approver(actor) OR (public.has_role(actor,'master') AND NOT public.is_master()) THEN RAISE EXCEPTION 'Somente os quatro responsáveis autorizados podem liberar cursos desta trilha'; END IF;
 END IF;
 RETURN NEW;
END; $$;
CREATE TRIGGER named_path_release BEFORE INSERT OR UPDATE ON public.learning_path_grants FOR EACH ROW EXECUTE FUNCTION public.guard_named_access_release();
CREATE TRIGGER named_enrollment_release BEFORE INSERT OR UPDATE OF track_id,user_id,access_starts_at,access_expires_at ON public.enrollments FOR EACH ROW EXECUTE FUNCTION public.guard_named_access_release();
CREATE TRIGGER named_company_release BEFORE INSERT OR UPDATE ON public.track_company_access FOR EACH ROW EXECUTE FUNCTION public.guard_named_access_release();
CREATE OR REPLACE FUNCTION public.guard_named_path_content() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ BEGIN
 IF TG_TABLE_NAME='learning_paths' THEN
 IF OLD.named_approval_required AND NOT NEW.named_approval_required THEN RAISE EXCEPTION 'A restrição dos responsáveis não pode ser removida'; END IF;
 ELSE
 IF public.access_track_requires_named(NEW.track_id) AND EXISTS(SELECT 1 FROM learning_path_grants WHERE path_id=NEW.path_id AND revoked_at IS NULL) AND (NOT public.access_named_approver(auth.uid()) OR (public.has_role(auth.uid(),'master') AND NOT public.is_master())) THEN RAISE EXCEPTION 'Não é permitido liberar curso restrito por outra trilha'; END IF;
 END IF; RETURN NEW;
END; $$;
CREATE TRIGGER named_path_lock BEFORE UPDATE ON public.learning_paths FOR EACH ROW EXECUTE FUNCTION public.guard_named_path_content();
CREATE TRIGGER named_course_association BEFORE INSERT OR UPDATE ON public.learning_path_courses FOR EACH ROW EXECUTE FUNCTION public.guard_named_path_content();