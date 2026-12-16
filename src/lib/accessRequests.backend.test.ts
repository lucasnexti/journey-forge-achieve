import { describe,it,expect } from 'vitest';
import { createClient } from '@supabase/supabase-js';
const client=createClient(import.meta.env.VITE_SUPABASE_URL,import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,{auth:{persistSession:false,autoRefreshToken:false}});
describe('Regras públicas de solicitações no servidor',()=>{
 it('não disponibiliza um curso inexistente no catálogo público',async()=>{
  const {data,error}=await client.rpc('access_request_course_available',{_track:'00000000-0000-4000-8000-000000000000'});
  expect(error).toBeNull();expect(data).toBe(false);
 });
 it('retorna somente cursos elegíveis no catálogo público',async()=>{
  const {data,error}=await client.from('access_request_catalog').select('track_id');
  expect(error).toBeNull();expect(data).toHaveLength(18);
  await Promise.all((data??[]).map(async course=>{
   const result=await client.rpc('access_request_course_available',{_track:course.track_id});
   expect(result.error).toBeNull();expect(result.data).toBe(true);
  }));
 });
 it('oferece exatamente os 18 cursos permitidos da Jornada',async()=>{
  const {data,error}=await client.from('access_request_catalog').select('title').order('position');
  expect(error).toBeNull();
  expect(data?.map(c=>c.title)).toEqual(['Instalação de Terminais e Aplicativo','Nexti - Control','Nexti - Quiosque','Nexti - Operador de Mesa','Nexti - Livro de Ocorrências',"Nexti - DOC's",'Nexti - Direct','Nexti - Dashboard','Nexti - Administração de Cadastros','Nexti - Quiosque Facial','Nexti - Requisição de Operação','Nexti - RH Digital','Nexti - Start','Nexti - Supervisor de Aplicativos e Terminais','Nexti - Time','Nexti - Visão Geral','Nexti Talent','Nexti - Checklist']);
 });
 it('não revela dados dos solicitantes a visitantes',async()=>{
  const {data,error}=await client.from('access_requests').select('email');
  expect(error).toBeNull();expect(data).toEqual([]);
 });
 it('não permite aprovação por visitante mesmo chamando o servidor diretamente',async()=>{
  const {error}=await client.rpc('review_access_request',{_id:'00000000-0000-4000-8000-000000000000',_decision:'approve',_courses:['9270dc5e-6997-491a-ba01-8c6c5fd85866']});
  expect(error?.code).toBe('42501');
 });
 it('não permite liberação de cursos por visitante',async()=>{
  const {error}=await client.rpc('release_access_courses',{_user:'00000000-0000-4000-8000-000000000000',_courses:['6c64a034-91f5-4644-9fba-c4d66084f49d']});
  expect(error?.code).toBe('42501');
 });
 it('não permite inserir uma solicitação diretamente sem passar pela validação do serviço',async()=>{
  const {error}=await client.rpc('submit_access_request',{_data:{}});expect(error?.code).toBe('42501');
 });
});
