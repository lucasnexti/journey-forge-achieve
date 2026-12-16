import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "https://esm.sh/zod@3.23.8";

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

const CORPORATE_EMAIL_ERROR =
  "Cadastro permitido apenas com e-mail corporativo. E-mails pessoais (como Gmail, Hotmail, Outlook ou Yahoo) não são aceitos.";
const PASSWORD_POLICY_ERROR =
  "A senha deve ter no mínimo 8 caracteres, com letra maiúscula, letra minúscula, número e caractere especial.";
const NOT_FOUND_MESSAGE =
  "Não encontramos um pré-cadastro pendente para este e-mail. Se você já tem conta, faça login; caso contrário, solicite acesso.";

const lookupSchema = z.object({
  action: z.literal("lookup"),
  email: z.string().trim().toLowerCase().email().max(255),
  token: z.string().regex(/^[a-f0-9]{64}$/),
});

const completeSchema = z.object({
  action: z.literal("complete"),
  email: z.string().trim().toLowerCase().email().max(255),
  token: z.string().regex(/^[a-f0-9]{64}$/),
  nome: z.string().trim().min(2).max(100),
  cpf: z.string().transform((v) => v.replace(/\D/g, "")),
  telefone: z.string().transform((v) => v.replace(/\D/g, "")),
  workplace_empresa: z.string().trim().min(2).max(150),
  cargo: z.string().trim().max(100).optional().default(""),
  password: z.string().min(8).max(128),
});

function isValidCpf(digits: string): boolean {
  if (digits.length !== 11 || /^(\d)\1{10}$/.test(digits)) return false;
  let sum = 0;
  for (let i = 0; i < 9; i++) sum += Number(digits[i]) * (10 - i);
  let rest = (sum * 10) % 11;
  if (rest === 10) rest = 0;
  if (rest !== Number(digits[9])) return false;
  sum = 0;
  for (let i = 0; i < 10; i++) sum += Number(digits[i]) * (11 - i);
  rest = (sum * 10) % 11;
  if (rest === 10) rest = 0;
  return rest === Number(digits[10]);
}

function isStrongPassword(password: string): boolean {
  return (
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /\d/.test(password) &&
    /[^A-Za-z0-9\s]/.test(password)
  );
}

function isValidBrazilianPhone(digits: string): boolean {
  return /^[1-9][0-9]([2-5][0-9]{7}|9[0-9]{8})$/.test(digits);
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Método não permitido." }, 405);

  const url = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !serviceKey) return json({ error: "Serviço indisponível." }, 503);

  let raw: unknown;
  try {
    if (Number(req.headers.get("content-length")) > 10_000) throw new Error();
    raw = await req.json();
  } catch {
    return json({ error: "Dados inválidos." }, 400);
  }

  const admin = createClient(url, serviceKey);
  const address = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`prereg:${address}`));
  const fingerprint = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
  const { data: withinLimit, error: limitErr } = await admin.rpc("preregistration_rate_limit", {
    _fingerprint: fingerprint,
    _max: 25,
  });
  if (limitErr || withinLimit !== true) {
    return json({ error: "Muitas tentativas. Aguarde alguns minutos para tentar novamente." }, 429);
  }

  const actionCheck = z.object({ action: z.enum(["lookup", "complete"]) }).passthrough().safeParse(raw);
  if (!actionCheck.success) return json({ error: "Ação inválida." }, 400);

  if (actionCheck.data.action === "lookup") {
    const parsed = lookupSchema.safeParse(raw);
    if (!parsed.success) return json({ error: "Informe um e-mail corporativo válido." }, 400);

    const { email, token } = parsed.data;
    const { data: corporate } = await admin.rpc("is_corporate_email", { _email: email });
    if (corporate !== true) return json({ error: CORPORATE_EMAIL_ERROR }, 400);

    const [{ data: prereg }, { data: existingProfile }] = await Promise.all([
      admin
        .from("collaborator_preregistrations")
        .select("nome, empresa, cargo, status")
        .eq("email", email)
        .eq("invitation_token", token)
        .eq("status", "pending")
        .maybeSingle(),
      admin.from("profiles").select("user_id").ilike("email", email).maybeSingle(),
    ]);

    if (!prereg || existingProfile) {
      return json({ found: false, message: NOT_FOUND_MESSAGE });
    }

    return json({
      found: true,
      nome: prereg.nome,
      empresa: prereg.empresa ?? "",
      cargo: prereg.cargo ?? "",
    });
  }

  const parsed = completeSchema.safeParse(raw);
  if (!parsed.success) {
    return json({ error: "Confira todos os campos obrigatórios." }, 400);
  }

  const data = parsed.data;
  const { data: corporate } = await admin.rpc("is_corporate_email", { _email: data.email });
  if (corporate !== true) return json({ error: CORPORATE_EMAIL_ERROR }, 400);
  if (!isValidCpf(data.cpf)) return json({ error: "Informe um CPF válido." }, 400);
  if (!isValidBrazilianPhone(data.telefone)) {
    return json({ error: "Informe um telefone fixo ou celular válido com DDD." }, 400);
  }
  if (!isStrongPassword(data.password)) return json({ error: PASSWORD_POLICY_ERROR }, 400);

  const { data: prereg } = await admin
    .from("collaborator_preregistrations")
    .select("id, status")
    .eq("email", data.email)
    .eq("invitation_token", data.token)
    .eq("status", "pending")
    .maybeSingle();

  if (!prereg) return json({ error: NOT_FOUND_MESSAGE }, 404);

  const [{ data: existingEmail }, { data: existingCpf }] = await Promise.all([
    admin.from("profiles").select("user_id").ilike("email", data.email).maybeSingle(),
    admin.from("profiles").select("user_id").eq("cpf", data.cpf).maybeSingle(),
  ]);

  if (existingEmail) {
    return json({ error: "Este e-mail já possui conta. Use a tela de login para entrar." }, 409);
  }
  if (existingCpf) {
    return json({ error: "Este CPF já está cadastrado." }, 409);
  }

  const { data: created, error: createErr } = await admin.auth.admin.createUser({
    email: data.email,
    password: data.password,
    email_confirm: true,
    user_metadata: {
      nome: data.nome,
      cpf: data.cpf,
      empresa: data.workplace_empresa,
      cargo: data.cargo,
    },
  });

  if (createErr || !created.user) {
    const msg = /already|registered|exists/i.test(createErr?.message ?? "")
      ? "Este e-mail já possui conta. Use a tela de login para entrar."
      : "Não foi possível concluir o cadastro agora. Tente novamente.";
    return json({ error: msg }, 400);
  }

  const { data: result, error: finalizeErr } = await admin.rpc("finalize_collaborator_preregistration", {
    _prereg_id: prereg.id,
    _user_id: created.user.id,
    _nome: data.nome,
    _cpf: data.cpf,
    _telefone: data.telefone,
    _workplace: data.workplace_empresa,
    _cargo: data.cargo,
  });

  if (finalizeErr) {
    await admin.auth.admin.deleteUser(created.user.id);
    const msg = /CPF já está cadastrado/i.test(finalizeErr.message)
      ? "Este CPF já está cadastrado."
      : "Não foi possível concluir a liberação do cadastro. Tente novamente.";
    return json({ error: msg }, 400);
  }

  return json({ ok: true, granted_courses: (result as { granted_courses?: number })?.granted_courses ?? 0 });
});