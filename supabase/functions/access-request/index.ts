import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { z } from 'https://esm.sh/zod@3.23.8';
const cors = { 'Access-Control-Allow-Origin':'*', 'Access-Control-Allow-Headers':'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version' };
const json = (data:unknown,status=200) => new Response(JSON.stringify(data),{status,headers:{...cors,'Content-Type':'application/json'}});
const submission = z.object({ full_name:z.string().trim().min(2).max(100),email:z.string().trim().toLowerCase().email().max(255),workplace:z.string().trim().min(2).max(150),phone:z.string().regex(/^\d{10,11}$/),courses:z.array(z.string().uuid()).min(1).max(18) });
const decision = z.object({ id:z.string().uuid(),decision:z.enum(['approve','reject']),courses:z.array(z.string().uuid()).max(18).default([]),note:z.string().trim().max(1000).default('') });
Deno.serve(async req => {
  if(req.method==='OPTIONS') return new Response('ok',{headers:cors});
  if(req.method!=='POST') return json({error:'Método não permitido'},405);
  const url=Deno.env.get('SUPABASE_URL');const secret=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');const publishable=Deno.env.get('SUPABASE_ANON_KEY');
  if(!url||!secret||!publishable) return json({error:'Serviço indisponível'},503);
  const admin=createClient(url,secret);
  let body; try { if(Number(req.headers.get('content-length'))>12000) throw new Error(); body=await req.json(); } catch {return json({error:'Dados inválidos'},400);}
  if(!z.object({action:z.enum(['submit','review'])}).passthrough().safeParse(body).success) return json({error:'Ação inválida'},400);
  if(body.action==='submit') {
    const parsed=submission.safeParse(body.data);
    if(!parsed.success) return json({error:'Confira os dados obrigatórios e os cursos selecionados.'},400);
    const address=req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()||'unknown';
    const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(address));
    const fingerprint=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
    const {data:withinLimit,error:limitError}=await admin.rpc('access_request_rate_limit',{_fingerprint:fingerprint});
    if(limitError||withinLimit!==true) return json({error:'Muitas solicitações. Aguarde para tentar novamente.'},429);
    const {error}=await admin.rpc('submit_access_request',{_data:parsed.data});
    if(error) return json({error:'Confira os dados e selecione apenas cursos disponíveis da Jornada de Aprendizagem.'},400);
    return json({ok:true,message:'Recebemos sua solicitação. O acesso depende da aprovação da equipe. Se você já possui cadastro ou já solicitou acesso, use o login, a recuperação de senha ou aguarde a análise existente.'});
  }
  const authorization=req.headers.get('Authorization');
  if(!authorization) return json({error:'Entre para analisar solicitações.'},401);
  const caller=createClient(url,publishable,{global:{headers:{Authorization:authorization}}});
  const {data:identity,error:identityError}=await caller.auth.getUser();
  if(identityError||!identity.user) return json({error:'Sessão inválida.'},401);
  const {data:allowed,error:permissionError}=await caller.rpc('access_request_manager');
  if(permissionError||allowed!==true) return json({error:'Sem permissão para analisar solicitações. Master precisa confirmar a verificação em duas etapas.'},403);
  if(body.action!=='review') return json({error:'Ação inválida'},400);
  const parsed=decision.safeParse(body);
  if(!parsed.success) return json({error:'Decisão inválida'},400);
  const d=parsed.data;
  const {data:r,error:reviewError}=await caller.rpc('review_access_request',{_id:d.id,_decision:d.decision,_courses:d.courses,_note:d.note});
  if(reviewError) return json({error:reviewError.message},400);
  if(d.decision==='reject') return json({ok:true});
  // Invite only after an authorized decision. New profile stays pending until finalization.
  const origin=req.headers.get('origin');
  const allowedOrigin=origin && (origin==='http://localhost:8080'||/^https:\/\/([a-z0-9-]+\.)?lovable\.app$/.test(origin)) ? origin : 'https://journey-forge-achieve.lovable.app';
  try {
    const {data:existing,error:lookupError}=await admin.from('profiles').select('user_id,application_access_status').eq('email',r.email).maybeSingle();
    if(lookupError) throw new Error('Não foi possível verificar o cadastro.');
    // An independently-created account must never be silently moved or restricted.
    if(existing && existing.application_access_status==='approved') throw new Error('Este e-mail já possui conta. Libere os cursos pelo gerenciamento de usuários existentes.');
    let userId=existing?.user_id;
    if(!userId) {
      const {data:invitation,error:inviteError}=await admin.auth.admin.inviteUserByEmail(r.email,{data:{nome:r.full_name},redirectTo:`${allowedOrigin}/reset-password`});
      if(inviteError||!invitation.user) throw new Error('Não foi possível enviar o convite. Confira o serviço de e-mail e tente novamente.');
      userId=invitation.user.id;
    }
    const {error:finalError}=await admin.rpc('finalize_access_request',{_id:d.id,_user:userId});
    if(finalError) throw new Error('Não foi possível concluir a liberação. A conta permanece pendente.');
    return json({ok:true});
  } catch(e) {
    const message=e instanceof Error?e.message:'Não foi possível aprovar.';
    await admin.from('access_requests').update({status:'pending',last_error:message,processing_at:null}).eq('id',d.id).eq('status','processing');
    return json({error:message},400);
  }
});
