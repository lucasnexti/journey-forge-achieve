DO $migration$
DECLARE definition text; old_order text := 'FROM ranked WHERE rn<=2 ORDER BY score DESC LIMIT';
BEGIN
 SELECT pg_get_functiondef('public.search_assistant_sources(text,boolean,text,text,integer)'::regprocedure) INTO definition;
 IF position(old_order IN definition)=0 THEN RAISE EXCEPTION 'Definição da consulta mudou; revisar antes de alterar'; END IF;
 EXECUTE replace(definition,old_order,'FROM ranked WHERE rn<=2 ORDER BY (prov=''pratica'') DESC, score DESC LIMIT');
END $migration$;
REVOKE ALL ON FUNCTION public.search_assistant_sources(text,boolean,text,text,integer) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.search_assistant_sources(text,boolean,text,text,integer) TO service_role;