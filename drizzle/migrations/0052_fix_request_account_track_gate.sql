DROP POLICY IF EXISTS request_account_track_gate ON public.tracks;
CREATE POLICY request_account_track_gate ON public.tracks AS RESTRICTIVE FOR SELECT TO public
USING (
  EXISTS (SELECT 1 FROM public.profiles p WHERE p.user_id = auth.uid() AND p.application_access_status = 'approved')
  AND (NOT EXISTS (SELECT 1 FROM public.access_request_accounts a WHERE a.user_id = auth.uid())
       OR public.can_access_learning_course(id))
);