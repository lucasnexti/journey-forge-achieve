CREATE OR REPLACE FUNCTION public.access_request_course_available(_track uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.tracks t
    JOIN public.learning_path_courses c ON c.track_id = t.id
    JOIN public.learning_paths p ON p.id = c.path_id
    WHERE t.id = _track
      AND t.is_active
      AND p.name = 'Jornada de Aprendizagem'
      AND NOT t.named_approval_required
  );
$$;
REVOKE ALL ON FUNCTION public.access_request_course_available(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.access_request_course_available(uuid) TO anon, authenticated, service_role;
ALTER POLICY catalog_public ON public.access_request_catalog
  TO anon, authenticated
  USING (public.access_request_course_available(track_id));
COMMENT ON FUNCTION public.access_request_course_available(uuid) IS 'Public boolean eligibility check only; does not grant course access or reveal course content.';