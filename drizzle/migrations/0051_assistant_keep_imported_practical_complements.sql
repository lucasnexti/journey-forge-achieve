DO $migration$
DECLARE definition text; old_selection text := 'FROM ranked WHERE rn<=2 ORDER BY (prov=''pratica'') DESC, score DESC LIMIT';
BEGIN
 SELECT pg_get_functiondef('public.search_assistant_sources(text,boolean,text,text,integer)'::regprocedure) INTO definition;
 IF position(old_selection IN definition)=0 THEN RAISE EXCEPTION 'Definição da consulta mudou; revisar antes de alterar'; END IF;
 EXECUTE replace(definition,old_selection,'FROM (SELECT ranked.*,row_number() OVER (PARTITION BY (prov=''pratica'') ORDER BY score DESC) AS group_rn FROM ranked WHERE rn<=2) selected WHERE (prov<>''pratica'' OR group_rn<=3) ORDER BY (prov=''pratica'') DESC, score DESC LIMIT');
END $migration$;
REVOKE ALL ON FUNCTION public.search_assistant_sources(text,boolean,text,text,integer) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.search_assistant_sources(text,boolean,text,text,integer) TO service_role;