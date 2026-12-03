ALTER TABLE public.tracks ADD COLUMN named_approval_required boolean NOT NULL DEFAULT false;
UPDATE public.tracks SET named_approval_required=true WHERE EXISTS(SELECT 1 FROM public.learning_path_courses c JOIN public.learning_paths p ON p.id=c.path_id WHERE c.track_id=tracks.id AND p.named_approval_required);
CREATE OR REPLACE FUNCTION public.access_track_requires_named(_track uuid) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$ SELECT coalesce((SELECT named_approval_required FROM public.tracks WHERE id=_track),false); $$;
CREATE OR REPLACE FUNCTION public.guard_approval_status() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$ BEGIN IF auth.uid() IS NOT NULL THEN IF TG_OP='INSERT' THEN NEW.application_access_status:='pending'; ELSIF NEW.application_access_status IS DISTINCT FROM OLD.application_access_status THEN RAISE EXCEPTION 'A aprovação de acesso só pode ser alterada pelo serviço autorizado'; END IF; END IF; RETURN NEW; END; $$;
CREATE TRIGGER approval_status_guard BEFORE INSERT OR UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.guard_approval_status();
CREATE OR REPLACE FUNCTION public.guard_named_path_content() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ BEGIN
 IF TG_TABLE_NAME='learning_paths' THEN IF OLD.named_approval_required AND NOT NEW.named_approval_required THEN RAISE EXCEPTION 'A restrição dos responsáveis não pode ser removida'; END IF;
 ELSIF TG_TABLE_NAME='tracks' THEN IF OLD.named_approval_required AND NOT NEW.named_approval_required THEN RAISE EXCEPTION 'A restrição dos responsáveis não pode ser removida'; END IF;
 ELSE
 IF public.access_track_requires_named(NEW.track_id) AND EXISTS(SELECT 1 FROM learning_path_grants WHERE path_id=NEW.path_id AND revoked_at IS NULL) AND (NOT public.access_named_approver(auth.uid()) OR (public.has_role(auth.uid(),'master') AND NOT public.is_master())) THEN RAISE EXCEPTION 'Não é permitido liberar curso restrito por outra trilha'; END IF;
 IF EXISTS(SELECT 1 FROM public.learning_paths WHERE id=NEW.path_id AND named_approval_required) THEN UPDATE public.tracks SET named_approval_required=true WHERE id=NEW.track_id; END IF;
 END IF; RETURN NEW;
END; $$;
CREATE TRIGGER named_track_lock BEFORE UPDATE ON public.tracks FOR EACH ROW EXECUTE FUNCTION public.guard_named_path_content();
CREATE OR REPLACE FUNCTION public.guard_named_access_release() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE protected boolean; actor uuid:=auth.uid();
BEGIN
 IF TG_TABLE_NAME='learning_path_grants' THEN
 IF NEW.revoked_at IS NOT NULL THEN RETURN NEW; END IF;
 SELECT named_approval_required OR EXISTS(SELECT 1 FROM learning_path_courses c WHERE c.path_id=NEW.path_id AND public.access_track_requires_named(c.track_id)) INTO protected FROM learning_paths WHERE id=NEW.path_id;
 ELSE protected:=public.access_track_requires_named(NEW.track_id); END IF;
 IF protected THEN
 IF TG_TABLE_NAME='enrollments' THEN IF actor=NEW.user_id AND public.learning_course_access(NEW.track_id,NEW.user_id) THEN RETURN NEW; END IF; END IF;
 IF TG_TABLE_NAME='access_course_grants' AND actor IS NULL THEN actor:=NEW.granted_by; END IF;
 IF actor IS NULL OR NOT public.access_named_approver(actor) OR (auth.uid() IS NOT NULL AND public.has_role(actor,'master') AND NOT public.is_master()) THEN RAISE EXCEPTION 'Somente os quatro responsáveis autorizados podem liberar cursos desta trilha'; END IF;
 END IF; RETURN NEW;
END; $$;
CREATE TRIGGER named_individual_release BEFORE INSERT OR UPDATE ON public.access_course_grants FOR EACH ROW EXECUTE FUNCTION public.guard_named_access_release();
CREATE OR REPLACE FUNCTION public.access_release_options() RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=public AS $$ BEGIN
 IF NOT public.access_request_manager() THEN RAISE EXCEPTION 'Sem permissão'; END IF;
 RETURN jsonb_build_object('users',(SELECT coalesce(jsonb_agg(jsonb_build_object('id',p.user_id,'name',p.nome,'email',u.email) ORDER BY p.nome),'[]') FROM profiles p JOIN auth.users u ON u.id=p.user_id JOIN learning_company_memberships m ON m.user_id=p.user_id WHERE m.company_id=public.default_company_id() AND m.revoked_at IS NULL AND p.application_access_status='approved' AND p.is_active), 'courses',(SELECT coalesce(jsonb_agg(jsonb_build_object('id',t.id,'title',t.title,'restricted',t.named_approval_required) ORDER BY t.title),'[]') FROM tracks t WHERE t.company_id=public.default_company_id() AND t.is_active AND (NOT t.named_approval_required OR public.access_named_approver(auth.uid()))),'named_approver',public.access_named_approver(auth.uid())); END; $$;
REVOKE ALL ON FUNCTION public.access_release_options() FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.access_release_options() TO authenticated;
CREATE OR REPLACE FUNCTION public.release_access_courses(_user uuid,_courses uuid[]) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ BEGIN
 IF NOT public.access_request_manager() OR NOT EXISTS(SELECT 1 FROM profiles p JOIN learning_company_memberships m ON m.user_id=p.user_id WHERE p.user_id=_user AND m.company_id=public.default_company_id() AND m.revoked_at IS NULL AND p.is_active AND p.application_access_status='approved') THEN RAISE EXCEPTION 'Usuário ou permissão inválidos'; END IF;
 IF cardinality(_courses) IS NULL OR cardinality(_courses) NOT BETWEEN 1 AND 100 OR EXISTS(SELECT 1 FROM unnest(_courses) x WHERE NOT EXISTS(SELECT 1 FROM tracks WHERE id=x AND company_id=public.default_company_id() AND is_active) OR (public.access_track_requires_named(x) AND NOT public.access_named_approver(auth.uid()))) THEN RAISE EXCEPTION 'Sem permissão para liberar os cursos selecionados'; END IF;
 INSERT INTO access_course_grants(user_id,track_id,granted_by) SELECT _user,x,auth.uid() FROM unnest(_courses) x ON CONFLICT(user_id,track_id) DO NOTHING;
 INSERT INTO enrollments(user_id,track_id) SELECT _user,x FROM unnest(_courses) x ON CONFLICT(user_id,track_id) DO NOTHING;
 INSERT INTO audit_logs(user_id,action,entity_type,entity_id,details) VALUES(auth.uid(),'access_request.release_courses','profile',_user::text,jsonb_build_object('courses',_courses)); END; $$;
REVOKE ALL ON FUNCTION public.release_access_courses(uuid,uuid[]) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.release_access_courses(uuid,uuid[]) TO authenticated;
CREATE OR REPLACE FUNCTION public.learning_course_access(_track uuid,_user uuid) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 SELECT _user IS NOT NULL AND EXISTS(SELECT 1 FROM profiles p WHERE p.user_id=_user AND p.application_access_status='approved' AND coalesce(p.is_active,true)) AND
 ((EXISTS(SELECT 1 FROM access_course_grants g JOIN tracks t ON t.id=g.track_id WHERE g.user_id=_user AND g.track_id=_track AND t.is_active AND (t.company_id=public.user_company_id(_user) OR EXISTS(SELECT 1 FROM track_company_access a WHERE a.track_id=t.id AND a.company_id=public.user_company_id(_user)))) AND NOT EXISTS(SELECT 1 FROM enrollments e WHERE e.user_id=_user AND e.track_id=_track AND NOT access_window_ok(e.access_starts_at,e.access_expires_at))) OR
 (NOT EXISTS(SELECT 1 FROM access_request_accounts WHERE user_id=_user) AND (has_role(_user,'admin') OR EXISTS(SELECT 1 FROM tracks t WHERE t.id=_track AND t.is_active AND (learning_course_via_path(_track,_user) OR (NOT t.learning_path_restricted AND NOT EXISTS(SELECT 1 FROM enrollments e WHERE e.track_id=_track AND e.user_id=_user AND NOT access_window_ok(e.access_starts_at,e.access_expires_at)))))))); $$;
CREATE TABLE public.access_request_rate_limits (fingerprint text PRIMARY KEY, window_start timestamptz NOT NULL DEFAULT now(), attempts integer NOT NULL DEFAULT 1);
GRANT ALL ON public.access_request_rate_limits TO service_role;
ALTER TABLE public.access_request_rate_limits ENABLE ROW LEVEL SECURITY;
CREATE OR REPLACE FUNCTION public.access_request_rate_limit(_fingerprint text) RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ DECLARE n integer; BEGIN
 IF _fingerprint !~ '^[a-f0-9]{64}$' THEN RETURN false; END IF;
 INSERT INTO access_request_rate_limits(fingerprint) VALUES(_fingerprint) ON CONFLICT(fingerprint) DO UPDATE SET attempts=CASE WHEN access_request_rate_limits.window_start<now()-interval '1 hour' THEN 1 ELSE access_request_rate_limits.attempts+1 END,window_start=CASE WHEN access_request_rate_limits.window_start<now()-interval '1 hour' THEN now() ELSE access_request_rate_limits.window_start END RETURNING attempts INTO n;
 RETURN n<=5; END; $$;
REVOKE ALL ON FUNCTION public.access_request_rate_limit(text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.access_request_rate_limit(text) TO service_role;