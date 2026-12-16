import { describe, expect, it } from "vitest";
import { createClient } from "@supabase/supabase-js";

const client = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
  { auth: { persistSession: false, autoRefreshToken: false } },
);

describe("Segurança do pré-cadastro no servidor", () => {
  it("não permite identificar pré-cadastro sabendo apenas o e-mail", async () => {
    const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/complete-preregistration`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY },
      body: JSON.stringify({ action: "lookup", email: "teste@empresa.com.br" }),
    });
    expect(response.status).toBe(400);
    expect(await response.json()).not.toHaveProperty("nome");
  });
  it("recusa conclusão sem o código individual do convite", async () => {
    const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/complete-preregistration`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY },
      body: JSON.stringify({ action: "complete", email: "teste@empresa.com.br", nome: "Teste", cpf: "52998224725", telefone: "11999991234", workplace_empresa: "Empresa", password: "Nexti@123" }),
    });
    expect(response.status).toBe(400);
    expect(await response.json()).not.toHaveProperty("ok");
  });
  it("bloqueia leitura direta de collaborator_preregistrations por visitante", async () => {
    const { error } = await client.from("collaborator_preregistrations").select("email");
    expect(error?.code).toBe("42501");
  });

  it("bloqueia execução direta de finalize_collaborator_preregistration por visitante", async () => {
    const { error } = await client.rpc("finalize_collaborator_preregistration", {
      _prereg_id: "00000000-0000-4000-8000-000000000000",
      _user_id: "00000000-0000-4000-8000-000000000000",
      _nome: "Teste",
      _cpf: "52998224725",
      _telefone: "11999999999",
      _workplace: "Empresa",
      _cargo: "",
    });
    expect(error?.code).toBe("42501");
  });

  it("bloqueia execução direta de preregistration_rate_limit por visitante", async () => {
    const { error } = await client.rpc("preregistration_rate_limit", {
      _fingerprint: "0".repeat(64),
      _max: 20,
    });
    expect(error?.code).toBe("42501");
  });
});