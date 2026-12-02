ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS access_starts_at timestamptz, ADD COLUMN IF NOT EXISTS access_expires_at timestamptz;
ALTER TABLE public.learning_path_grants ADD COLUMN IF NOT EXISTS access_starts_at timestamptz, ADD COLUMN IF NOT EXISTS access_expires_at timestamptz;

CREATE OR REPLACE FUNCTION public.access_window_ok(_s timestamptz, _e timestamptz)
RETURNS boolean LANGUAGE sql STABLE SET search_path TO 'public'
AS $$ SELECT (_s IS NULL OR _s <= now()) AND (_e IS NULL OR _e > now()); $$;

CREATE OR REPLACE FUNCTION public.learning_path_authorized(_path uuid, _user uuid)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$ SELECT _user IS NOT NULL AND EXISTS(SELECT 1 FROM learning_path_grants g WHERE g.path_id=_path AND g.revoked_at IS NULL AND access_window_ok(g.access_starts_at,g.access_expires_at) AND (g.user_id=_user OR EXISTS(SELECT 1 FROM learning_company_memberships m WHERE m.user_id=_user AND m.company_id=g.company_id AND m.revoked_at IS NULL))) AND EXISTS(SELECT 1 FROM profiles WHERE user_id=_user AND coalesce(is_active,true)); $function$;

CREATE OR REPLACE FUNCTION public.learning_course_via_path(_track uuid, _user uuid)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$ SELECT EXISTS(SELECT 1 FROM learning_path_courses c JOIN learning_paths p ON p.id=c.path_id WHERE c.track_id=_track AND p.status='published' AND learning_path_authorized(p.id,_user) AND (p.progression='free' OR NOT EXISTS(SELECT 1 FROM learning_path_courses prior WHERE prior.path_id=p.id AND prior.position<c.position AND NOT EXISTS(SELECT 1 FROM enrollments e WHERE e.track_id=prior.track_id AND e.user_id=_user AND e.status='completed')))); $$;

CREATE OR REPLACE FUNCTION public.learning_course_access(_track uuid, _user uuid)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
 SELECT _user IS NOT NULL AND (has_role(_user,'admin') OR EXISTS(SELECT 1 FROM tracks t WHERE t.id=_track AND t.is_active AND (
   learning_course_via_path(_track,_user)
   OR (NOT t.learning_path_restricted AND NOT EXISTS(SELECT 1 FROM enrollments e WHERE e.track_id=_track AND e.user_id=_user AND NOT access_window_ok(e.access_starts_at,e.access_expires_at)))
 )));
$function$;

CREATE OR REPLACE FUNCTION public.my_blocked_track_ids()
 RETURNS SETOF uuid LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$ SELECT e.track_id FROM enrollments e WHERE e.user_id=auth.uid() AND NOT learning_course_access(e.track_id,auth.uid()); $$;
REVOKE ALL ON FUNCTION public.my_blocked_track_ids() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.my_blocked_track_ids() TO authenticated;

CREATE OR REPLACE FUNCTION public.master_set_access_window(_kind text, _id uuid, _starts timestamptz, _expires timestamptz)
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $$
BEGIN
  IF NOT is_master() THEN RAISE EXCEPTION 'Somente o Master pode alterar prazos de acesso'; END IF;
  IF _starts IS NOT NULL AND _expires IS NOT NULL AND _expires <= _starts THEN RAISE EXCEPTION 'O vencimento deve ser depois do início'; END IF;
  IF _kind='course' THEN UPDATE enrollments SET access_starts_at=_starts, access_expires_at=_expires WHERE id=_id;
  ELSIF _kind='path' THEN UPDATE learning_path_grants SET access_starts_at=_starts, access_expires_at=_expires WHERE id=_id AND user_id IS NOT NULL;
  ELSE RAISE EXCEPTION 'Tipo inválido'; END IF;
  IF NOT FOUND THEN RAISE EXCEPTION 'Matrícula não encontrada'; END IF;
  INSERT INTO audit_logs(user_id, action, details) VALUES (auth.uid(), 'set_access_window', jsonb_build_object('kind',_kind,'id',_id,'starts',_starts,'expires',_expires));
END $$;
REVOKE ALL ON FUNCTION public.master_set_access_window(text,uuid,timestamptz,timestamptz) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.master_set_access_window(text,uuid,timestamptz,timestamptz) TO authenticated;

CREATE OR REPLACE FUNCTION public.master_access_report()
 RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$
DECLARE r jsonb;
BEGIN
  IF NOT is_master() THEN RAISE EXCEPTION 'Somente o Master'; END IF;
  WITH lp AS (
    SELECT l.track_id, count(*) FILTER (WHERE l.completed)::numeric done, min(l.created_at) first_at, (SELECT count(*) FROM lessons x WHERE x.track_id=l.track_id AND x.is_published) total, l.user_id
    FROM lesson_progress l GROUP BY l.track_id, l.user_id
  ), courses AS (
    SELECT 'course'::text kind, e.id, e.user_id, e.track_id content_id, t.title content, NULL::uuid path_id,
      coalesce(e.access_starts_at,e.enrolled_at) starts_at, e.access_expires_at expires_at,
      e.status, e.completed_at, lp.first_at started_at,
      CASE WHEN e.status='completed' THEN 100 WHEN lp.total>0 THEN round(100*lp.done/lp.total) ELSE 0 END progress
    FROM enrollments e JOIN tracks t ON t.id=e.track_id LEFT JOIN lp ON lp.track_id=e.track_id AND lp.user_id=e.user_id
  ), paths AS (
    SELECT 'path'::text kind, g.id, g.user_id, g.path_id content_id, p.name content, g.path_id,
      coalesce(g.access_starts_at,g.granted_at) starts_at, g.access_expires_at expires_at,
      CASE WHEN g.revoked_at IS NOT NULL THEN 'cancelled' END status,
      (SELECT CASE WHEN count(*)>0 AND count(*)=count(*) FILTER (WHERE e.status='completed') THEN max(e.completed_at) END FROM learning_path_courses c LEFT JOIN enrollments e ON e.track_id=c.track_id AND e.user_id=g.user_id WHERE c.path_id=g.path_id) completed_at,
      (SELECT min(lp.first_at) FROM learning_path_courses c JOIN lp ON lp.track_id=c.track_id AND lp.user_id=g.user_id WHERE c.path_id=g.path_id) started_at,
      (SELECT CASE WHEN count(*)=0 THEN 0 ELSE round(100.0*count(*) FILTER (WHERE e.status='completed')/count(*)) END FROM learning_path_courses c LEFT JOIN enrollments e ON e.track_id=c.track_id AND e.user_id=g.user_id WHERE c.path_id=g.path_id) progress
    FROM learning_path_grants g JOIN learning_paths p ON p.id=g.path_id WHERE g.user_id IS NOT NULL
  ), all_rows AS (SELECT * FROM courses UNION ALL SELECT * FROM paths)
  SELECT coalesce(jsonb_agg(jsonb_build_object(
    'kind',a.kind,'id',a.id,'user_id',a.user_id,'nome',pr.nome,'email',pr.email,'content_id',a.content_id,'content',a.content,
    'starts_at',a.starts_at,'expires_at',a.expires_at,'cancelled',a.status='cancelled',
    'access',CASE WHEN a.status='cancelled' OR (a.expires_at IS NOT NULL AND a.expires_at<=now()) THEN 'vencido' WHEN a.starts_at>now() THEN 'agendado' ELSE 'vigente' END,
    'learning',CASE WHEN a.completed_at IS NOT NULL OR a.status='completed' THEN 'concluido' WHEN a.started_at IS NOT NULL OR a.progress>0 THEN 'andamento' ELSE 'nao_iniciado' END,
    'progress',a.progress,'started_at',a.started_at,'completed_at',a.completed_at,
    'courses',CASE WHEN a.kind='path' THEN (SELECT coalesce(jsonb_agg(jsonb_build_object('title',t.title,'progress',coalesce(CASE WHEN e.status='completed' THEN 100 WHEN lp.total>0 THEN round(100*lp.done/lp.total) END,0),'learning',CASE WHEN e.status='completed' THEN 'concluido' WHEN lp.first_at IS NOT NULL THEN 'andamento' ELSE 'nao_iniciado' END,'completed_at',e.completed_at) ORDER BY c.position),'[]') FROM learning_path_courses c JOIN tracks t ON t.id=c.track_id LEFT JOIN enrollments e ON e.track_id=c.track_id AND e.user_id=a.user_id LEFT JOIN lp ON lp.track_id=c.track_id AND lp.user_id=a.user_id WHERE c.path_id=a.path_id) END
  ) ORDER BY pr.nome),'[]') INTO r
  FROM all_rows a LEFT JOIN profiles pr ON pr.user_id=a.user_id;
  RETURN r;
END $$;
REVOKE ALL ON FUNCTION public.master_access_report() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.master_access_report() TO authenticated;