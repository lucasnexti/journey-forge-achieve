import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { z } from "https://esm.sh/zod@3.23.8";
import { masterPromotionRoles } from "./master-access.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

const schema = z.object({
  nome: z.string().trim().min(2).max(100),
  email: z.string().trim().toLowerCase().email().max(255),
  empresa: z.string().trim().max(100).optional().nullable(),
  cargo: z.string().trim().max(100).optional().nullable(),
  role: z.enum(["user", "moderator", "admin", "master"]).default("user"),
  redirectTo: z.string().url().optional(),
  // Ambiente do colaborador. Só o Master escolhe outro ambiente; os demais usam o próprio.
  company_id: z.string().uuid().optional().nullable(),
  env_role: z.enum(["admin", "member"]).default("member"),
});

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  const url = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  if (!url || !serviceKey || !anonKey) return json({ error: "Serviço indisponível" }, 503);
  const admin = createClient(url, serviceKey);

  // Only authenticated admins may invite users
  const token = req.headers.get("Authorization")?.replace("Bearer ", "");
  if (!token) return json({ error: "Não autenticado" }, 401);
  const { data: userData, error: userErr } = await admin.auth.getUser(token);
  if (userErr || !userData.user) return json({ error: "Não autenticado" }, 401);
  const callerId = userData.user.id;

  let body;
  try {
    body = schema.parse(await req.json());
  } catch (e) {
    return json({ error: "Dados inválidos", details: String(e) }, 400);
  }

  const { data: callerRoles } = await admin.from("user_roles").select("role").eq("user_id", callerId);
  const isMaster = (callerRoles ?? []).some((r) => r.role === "master");
  if (isMaster) {
    const caller = createClient(url, anonKey, { global: { headers: { Authorization: `Bearer ${token}` } } });
    const { data: verifiedMaster, error: mfaError } = await caller.rpc("is_master");
    if (mfaError || verifiedMaster !== true) return json({ error: "Confirme a verificação em duas etapas antes de aprovar um cadastro." }, 403);
  }
  const { data: callerMembership } = await admin.from("learning_company_memberships")
    .select("company_id, role").eq("user_id", callerId).is("revoked_at", null).maybeSingle();
  const companyId = isMaster && body.company_id ? body.company_id : callerMembership?.company_id;
  if (!companyId) return json({ error: "Seu usuário não está em nenhum ambiente" }, 403);
  if (!isMaster && callerMembership?.role !== "admin") return json({ error: "Acesso restrito a administradores do ambiente" }, 403);
  if (body.role === "master" && !isMaster) return json({ error: "Somente um Master com verificação em duas etapas pode conceder acesso geral." }, 403);
  // Papel global "admin"/"moderator" (ferramentas da Nexti) só o Master concede
  if (!isMaster) body.role = "user";

  const { data: corporate } = await admin.rpc("is_corporate_email", { _email: body.email });
  if (corporate === false) return json({ error: "Cadastro permitido apenas com e-mail corporativo. E-mails pessoais (como Gmail, Hotmail, Outlook ou Yahoo) não são aceitos." }, 400);

  const { data: existing } = await admin.from("profiles").select("user_id").ilike("email", body.email).maybeSingle();
  if (existing) {
    // Colaborador que mudou de empresa: vale sempre o cadastro mais recente.
    if (existing.user_id === callerId) return json({ error: "Você não pode alterar o seu próprio ambiente" }, 400);
    const { data: isTargetMaster } = await admin.from("user_roles").select("role").eq("user_id", existing.user_id).eq("role", "master").maybeSingle();
    if (isTargetMaster && !isMaster) return json({ error: "Sem permissão para alterar este usuário" }, 403);
    if (body.role === "master") {
      const roles = masterPromotionRoles(isMaster);
      if (!roles) return json({ error: "Acesso restrito a Master" }, 403);
      const { error: roleError } = await admin.from("user_roles").upsert(
        roles.map((role) => ({ user_id: existing.user_id, role })),
        { onConflict: "user_id,role" },
      );
      if (roleError) return json({ error: "Não foi possível conceder o acesso geral" }, 500);
      const { error: profileError } = await admin.from("profiles").update({ is_active: true, application_access_status: "approved" }).eq("user_id", existing.user_id);
      if (profileError) return json({ error: "Perfil geral atribuído, mas a ativação não foi concluída" }, 500);
      const { error: auditError } = await admin.from("audit_logs").insert({ user_id: callerId, action: "grant_master", entity_type: "profile", entity_id: existing.user_id,
        details: { email: body.email, roles, mfa_verified: true } });
      if (auditError) return json({ error: "Perfil geral atribuído, mas o registro de auditoria falhou" }, 500);
      return json({ user: { id: existing.user_id, email: body.email }, roles, promoted: true });
    }
    const { error: moveErr } = await admin.from("learning_company_memberships").upsert({
      user_id: existing.user_id, company_id: companyId, role: body.env_role, revoked_at: null,
      validated_by: callerId, validated_at: new Date().toISOString(),
    }, { onConflict: "user_id,company_id" });
    if (moveErr) return json({ error: "Não foi possível vincular o usuário à nova empresa" }, 500);
    await admin.from("profiles").update({ empresa: body.empresa || null, cargo: body.cargo || null, is_active: true }).eq("user_id", existing.user_id);
    await admin.from("audit_logs").insert({ user_id: callerId, action: "move_user_company", entity_type: "profile", entity_id: existing.user_id,
      details: { email: body.email, company_id: companyId, env_role: body.env_role } });
    return json({ user: { id: existing.user_id, email: body.email }, moved: true });
  }

  if (body.role === "master") return json({ error: "Convide o usuário como administrador antes de conceder o perfil Master." }, 400);

  const { data, error } = await admin.auth.admin.inviteUserByEmail(body.email, {
    data: { nome: body.nome, empresa: body.empresa ?? "", cargo: body.cargo ?? "" },
    redirectTo: body.redirectTo ? `${new URL(body.redirectTo).origin}/reset-password` : undefined,
  });
  if (error) {
    const msg = /already|registered|exists/i.test(error.message)
      ? "Já existe um usuário com este e-mail"
      : error.message;
    return json({ error: msg }, 400);
  }

  const newId = data.user.id;
  const { error: approvalError } = await admin.from("profiles").update({
    nome: body.nome, email: body.email, empresa: body.empresa || null, cargo: body.cargo || null, is_active: true, application_access_status: "approved",
  }).eq("user_id", newId);
  if (approvalError) return json({ error: "O convite foi criado, mas a aprovação não foi concluída." }, 500);

  await admin.from("user_roles").delete().eq("user_id", newId).in("role", ["admin", "moderator", "user"]);
  await admin.from("user_roles").insert({ user_id: newId, role: body.role });

  // Coloca o colaborador no ambiente certo (o cadastro automático o coloca na Nexti)
  await admin.from("learning_company_memberships").update({ revoked_at: new Date().toISOString() })
    .eq("user_id", newId).neq("company_id", companyId).is("revoked_at", null);
  const { error: memberErr } = await admin.from("learning_company_memberships").upsert({
    user_id: newId, company_id: companyId, role: body.env_role, revoked_at: null,
    validated_by: callerId, validated_at: new Date().toISOString(),
  }, { onConflict: "user_id,company_id" });
  if (memberErr) return json({ error: "Usuário convidado, mas não foi possível vinculá-lo ao ambiente" }, 500);

  await admin.from("audit_logs").insert({
    user_id: userData.user.id,
    action: "invite_user",
    entity_type: "profile",
    entity_id: newId,
    details: { email: body.email, role: body.role, company_id: companyId, env_role: body.env_role },
  });

  return json({ user: { id: newId, email: body.email } });
});
