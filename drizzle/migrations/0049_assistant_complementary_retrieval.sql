CREATE FUNCTION public.search_assistant_sources(_query text, _include_admin boolean, _module text, _group text, _limit integer DEFAULT 6)
RETURNS TABLE(chunk_id uuid,page_id text,page_title text,section text,url text,page_updated_at timestamptz,content text,rank real,linked_orientation_path text,linked_orientation_title text,provider text)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public, extensions AS $$
DECLARE tsq tsquery;
BEGIN
 IF _group NOT IN ('wiki','pratica') OR (_module IS NOT NULL AND _module NOT IN ('nexti','talent','admissao')) THEN RAISE EXCEPTION 'Consulta inválida'; END IF;
 tsq := websearch_to_tsquery('portuguese',extensions.unaccent(left(coalesce(_query,''),500)));
 IF numnode(tsq)=0 THEN RETURN; END IF;
 -- OR terms preserve the existing full-text recall for conversational questions.
 tsq := to_tsquery('portuguese',replace(plainto_tsquery('portuguese',extensions.unaccent(left(_query,500)))::text,' & ',' | '));
 RETURN QUERY WITH indexed AS (
 SELECT c.id AS cid,c.page_id AS pid,c.page_title AS title,c.section AS sec,c.url AS link,c.page_updated_at AS edited,c.content AS txt,
 (ts_rank_cd(c.search,tsq) * CASE WHEN c.orientation_path IS NOT NULL THEN 1.3 ELSE 1 END)::real AS score,
 coalesce(c.orientation_path,s.linked_orientation_path) AS opath,coalesce(c.orientation_title,s.linked_orientation_title) AS otitle,s.provider AS prov
 FROM public.notion_chunks c JOIN public.notion_sources s ON s.id=c.source_id
 WHERE s.status='approved' AND s.removed_at IS NULL AND (s.audience='clientes' OR _include_admin)
 AND (_module IS NULL OR s.module IS NULL OR s.module=_module)
 AND ((_group='wiki' AND s.provider='wiki') OR (_group='pratica' AND s.provider IN ('octadesk','manuais')))
 AND c.search @@ tsq
 ), published AS (
 SELECT o, concat(o->>'modulo','/',o->'submodulos'->>0,'/',o->>'slug') AS path,
 concat_ws(E'\n',o->>'titulo',o->>'resumo',o->>'finalidade',
 (SELECT string_agg(DISTINCT v #>> '{}',E'\n') FROM jsonb_path_query(jsonb_build_object('preparacao',o->'preparacao','procedimento',o->'resumoProcedimento','passos',o->'passos','atencao',o->'atencao'),'$.** ? (@.type() == "string")') v)) AS txt
 FROM public.knowledge_base_content k CROSS JOIN LATERAL jsonb_array_elements(k.dados->'orientacoes') o
 WHERE k.id='nexti-na-pratica' AND o->>'status'='publicado' AND _group='pratica'
 AND (_module IS NULL OR CASE WHEN o->>'modulo'='talent' THEN 'talent' WHEN o->>'modulo'='admissao' THEN 'admissao' ELSE 'nexti' END=_module)
 ), practical AS (
 SELECT NULL::uuid AS cid,'pratica:' || (o->>'id') AS pid,o->>'titulo' AS title,'Nexti na Prática'::text AS sec,NULL::text AS link,
 NULL::timestamptz AS edited,txt,ts_rank_cd(setweight(to_tsvector('portuguese',extensions.unaccent(coalesce(o->>'titulo',''))),'A') || to_tsvector('portuguese',extensions.unaccent(txt)),tsq)::real AS score,
 path AS opath,o->>'titulo' AS otitle,'pratica'::text AS prov
 FROM published WHERE path ~ '^[a-z0-9-]+/[a-z0-9-]+/[a-z0-9-]+$'
 AND to_tsvector('portuguese',extensions.unaccent(txt)) @@ tsq
 ), combined AS (SELECT * FROM indexed UNION ALL SELECT * FROM practical), ranked AS (
 SELECT combined.*,row_number() OVER(PARTITION BY pid ORDER BY score DESC) AS rn FROM combined)
 SELECT cid,pid,title,sec,link,edited,left(txt,6000),score,opath,otitle,prov FROM ranked WHERE rn<=2 ORDER BY score DESC LIMIT greatest(1,least(coalesce(_limit,6),12));
END $$;
REVOKE ALL ON FUNCTION public.search_assistant_sources(text,boolean,text,text,integer) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.search_assistant_sources(text,boolean,text,text,integer) TO service_role;