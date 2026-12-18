CREATE OR REPLACE FUNCTION public.is_company_admin(_company uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT public.is_master() OR (_company IS NOT NULL AND EXISTS(
    SELECT 1 FROM learning_company_memberships WHERE user_id=auth.uid() AND company_id=_company AND revoked_at IS NULL AND role='admin')) $function$;