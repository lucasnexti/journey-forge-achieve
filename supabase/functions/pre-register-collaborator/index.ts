import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "https://esm.sh/zod@3.23.8";

const headers = {
  ...corsHeaders,
  "Access-Control-Allow-Headers": `${corsHeaders["Access-Control-Allow-Headers"]}, x-api-key`,
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...headers, "Content-Type": "application/json" },
  });

const PUBLIC_BASE_URL = "https://nextiacademy.nexti.com";
const CORPORATE_EMAIL_ERROR =
  "Cadastro permitido apenas com e-mail corporativo. E-mails pessoais (como Gmail, Hotmail, Outlook ou Yahoo) não são aceitos.";

const bodySchema = z.object({
  nome: z.string().trim().min(2, "Informe o nome completo.").max(100),
  email: z.string().trim().toLowerCase().email("Informe um e-mail válido.").max(255),
  empresa: z.string().trim().max(150).optional().nullable(),
  cargo: z.string().trim().max(100).optional().nullable(),
  source_system: z.string().trim().max(100).optional().nullable(),
});

function timingSafeEqual(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const ab = enc.encode(a);
  const bb = enc.encode(b);
  if (ab.length !== bb.length) return false;
  let diff = 0;
  for (let i = 0; i < ab.length; i++) diff |= ab[i]! ^ bb[i]!;
  return diff === 0;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers });
  if (req.method !== "POST") return json({ error: "Método não permitido." }, 405);

  const expectedKey = Deno.env.get("PREREGISTER_API_KEY");
  if (!expectedKey) {
    return json({ error: "Chave de integração não configurada no servidor." }, 503);
  }

  const providedKey = req.headers.get("x-api-key") ?? "";
  if (!providedKey || !timingSafeEqual(providedKey, expectedKey)) {
    return json({ error: "Chave de integração inválida." }, 401);
  }

  const url = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !serviceKey) return json({ error: "Serviço indisponível." }, 503);

  let raw: unknown;
  try {
    if (Number(req.headers.get("content-length")) > 10_000) throw new Error();
    raw = await req.json();
  } catch {
    return json({ error: "Corpo JSON inválido." }, 400);
  }

  const parsed = bodySchema.safeParse(raw);
  if (!parsed.success) {
    return json({ error: "Dados inválidos.", details: parsed.error.flatten().fieldErrors }, 400);
  }

  const { nome, email, empresa, cargo, source_system } = parsed.data;
  const admin = createClient(url, serviceKey);

  const { data: corporate, error: corpErr } = await admin.rpc("is_corporate_email", { _email: email });
  if (corpErr || corporate !== true) {
    return json({ error: CORPORATE_EMAIL_ERROR }, 400);
  }

  const { data: existingProfile, error: profileError } = await admin
    .from("profiles")
    .select("user_id")
    .ilike("email", email)
    .maybeSingle();

  if (profileError) return json({ error: "Não foi possível verificar o cadastro." }, 503);
  if (existingProfile) {
    return json({
      ok: true,
      status: "already_registered",
      message: "Este colaborador já possui conta na Nexti Academy.",
      login_url: `${PUBLIC_BASE_URL}/auth`,
    });
  }

  const { data: existingPrereg, error: preregError } = await admin
    .from("collaborator_preregistrations")
    .select("id, status")
    .eq("email", email)
    .maybeSingle();

  if (preregError) return json({ error: "Não foi possível verificar o pré-cadastro." }, 503);
  if (existingPrereg?.status === "completed") {
    return json({
      ok: true,
      status: "already_registered",
      message: "Este pré-cadastro já foi concluído.",
      login_url: `${PUBLIC_BASE_URL}/auth`,
    });
  }

  const payload = {
    email,
    nome,
    empresa: empresa || null,
    cargo: cargo || null,
    source_system: source_system || null,
    status: "pending",
    updated_at: new Date().toISOString(),
  };

  const saved = existingPrereg
    ? await admin.from("collaborator_preregistrations").update(payload)
        .eq("id", existingPrereg.id).eq("status", "pending")
        .select("invitation_token").maybeSingle()
    : await admin.from("collaborator_preregistrations").insert(payload)
        .select("invitation_token").single();

  if (saved.error || !saved.data) {
    return json({ error: "Não foi possível salvar o pré-cadastro. Tente novamente." }, 409);
  }

  // The receiving service sends this individual link only to the collaborator.
  const firstAccessUrl = `${PUBLIC_BASE_URL}/primeiroacesso?email=${encodeURIComponent(email)}&token=${saved.data.invitation_token}`;
  return json(
    {
      ok: true,
      status: "pending",
      updated: Boolean(existingPrereg),
      email,
      nome,
      first_access_url: firstAccessUrl,
    },
    existingPrereg ? 200 : 201,
  );
});