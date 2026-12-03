DROP TRIGGER IF EXISTS learning_path_publication ON public.learning_paths;
CREATE OR REPLACE FUNCTION public.save_learning_path(_id uuid, _data jsonb)
 RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
DECLARE pid uuid:=coalesce(_id,gen_random_uuid()); item jsonb; idx integer:=0;
BEGIN
 IF NOT has_role(auth.uid(),'admin') THEN RAISE EXCEPTION 'Acesso restrito a administradores'; END IF;
 IF btrim(coalesce(_data->>'name',''))='' OR btrim(coalesce(_data->>'description',''))='' THEN RAISE EXCEPTION 'Informe nome e descrição.'; END IF;
 IF jsonb_typeof(_data->'courses') IS DISTINCT FROM 'array' THEN RAISE EXCEPTION 'Conteúdo inválido'; END IF;
 IF jsonb_typeof(_data->'categories') IS DISTINCT FROM 'array' OR EXISTS(SELECT 1 FROM jsonb_array_elements_text(_data->'categories') v WHERE btrim(v)='') THEN RAISE EXCEPTION 'Informe os nomes das categorias'; END IF;
 IF (SELECT count(*) FROM jsonb_array_elements(_data->'courses'))<>(SELECT count(DISTINCT v->>'track_id') FROM jsonb_array_elements(_data->'courses') v) THEN RAISE EXCEPTION 'Um curso não pode aparecer duas vezes na mesma trilha.'; END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(pid::text,0)); IF _id IS NOT NULL AND NOT EXISTS(SELECT 1 FROM learning_paths WHERE id=_id) THEN RAISE EXCEPTION 'Trilha não encontrada'; END IF;
 INSERT INTO learning_paths(id,name,description,cover_path,status,progression,categories,created_by) VALUES(pid,btrim(_data->>'name'),btrim(_data->>'description'),nullif(_data->>'cover_path',''),_data->>'status',_data->>'progression',_data->'categories',auth.uid()) ON CONFLICT(id) DO UPDATE SET name=excluded.name,description=excluded.description,cover_path=excluded.cover_path,status=excluded.status,progression=excluded.progression,categories=excluded.categories,updated_at=now();
 DELETE FROM learning_path_courses WHERE path_id=pid;
 FOR item IN SELECT value FROM jsonb_array_elements(_data->'courses') LOOP
  IF NOT (_data->'categories' ? (item->>'category')) THEN RAISE EXCEPTION 'Categoria inválida'; END IF;
  INSERT INTO learning_path_courses(path_id,track_id,category,position) VALUES(pid,(item->>'track_id')::uuid,item->>'category',idx);
  UPDATE tracks SET learning_path_restricted=true WHERE id=(item->>'track_id')::uuid;
  idx:=idx+1;
 END LOOP;
 INSERT INTO audit_logs(user_id,action,entity_type,entity_id) VALUES(auth.uid(),'learning_path.save','learning_paths',pid::text);
 RETURN pid;
END; $function$;