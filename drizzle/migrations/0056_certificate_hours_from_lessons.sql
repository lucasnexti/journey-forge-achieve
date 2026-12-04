CREATE OR REPLACE FUNCTION public.certificate_build_snapshot(_user uuid, _track uuid, _issued timestamp with time zone)
 RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  SELECT jsonb_build_object(
    'student', regexp_replace(trim(coalesce(p.nome, '')), '\s+', ' ', 'g'),
    'course', t.title,
    'hours', CASE WHEN coalesce(t.estimated_hours,0) > 0 THEN t.estimated_hours
                  ELSE nullif(round((SELECT coalesce(sum(l.duration),0) FROM public.lessons l WHERE l.track_id = t.id) / 60.0) / 60.0, 0) END,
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
$function$;

UPDATE public.tracks t SET estimated_hours = round(s.secs / 60.0) / 60.0
FROM (SELECT track_id, sum(coalesce(duration,0)) secs FROM public.lessons GROUP BY track_id) s
WHERE s.track_id = t.id AND coalesce(t.estimated_hours,0) = 0 AND s.secs >= 30;