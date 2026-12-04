CREATE OR REPLACE FUNCTION public.learning_course_access(_track uuid, _user uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO public AS $$
 SELECT (_user = auth.uid() AND public.is_master() AND EXISTS(SELECT 1 FROM tracks WHERE id=_track)) OR
 (_user IS NOT NULL AND EXISTS(SELECT 1 FROM profiles p WHERE p.user_id=_user AND p.application_access_status='approved' AND coalesce(p.is_active,true)) AND
 ((EXISTS(SELECT 1 FROM access_course_grants g JOIN tracks t ON t.id=g.track_id WHERE g.user_id=_user AND g.track_id=_track AND t.is_active AND (t.company_id=public.user_company_id(_user) OR EXISTS(SELECT 1 FROM track_company_access a WHERE a.track_id=t.id AND a.company_id=public.user_company_id(_user)))) AND NOT EXISTS(SELECT 1 FROM enrollments e WHERE e.user_id=_user AND e.track_id=_track AND NOT access_window_ok(e.access_starts_at,e.access_expires_at))) OR
 (NOT EXISTS(SELECT 1 FROM access_request_accounts WHERE user_id=_user) AND (has_role(_user,'admin') OR EXISTS(SELECT 1 FROM tracks t WHERE t.id=_track AND t.is_active AND (learning_course_via_path(_track,_user) OR (NOT t.learning_path_restricted AND NOT EXISTS(SELECT 1 FROM enrollments e WHERE e.track_id=_track AND e.user_id=_user AND NOT access_window_ok(e.access_starts_at,e.access_expires_at)))))))));
$$;
CREATE OR REPLACE FUNCTION public.can_access_learning_path(_path uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO public AS $$
 SELECT (public.is_master() AND EXISTS(SELECT 1 FROM learning_paths WHERE id=_path)) OR has_role(auth.uid(),'admin') OR (EXISTS(SELECT 1 FROM learning_paths WHERE id=_path AND status='published') AND learning_path_authorized(_path,auth.uid()));
$$;
CREATE OR REPLACE FUNCTION public.learning_lesson_access(_lesson uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO public AS $$
 SELECT EXISTS(SELECT 1 FROM lessons WHERE id=_lesson AND (is_published OR public.is_master() OR has_role(auth.uid(),'admin')) AND learning_course_access(track_id,auth.uid()));
$$;