import { describe, expect, it } from "vitest";
import { createClient } from "@supabase/supabase-js";

const client = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
  { auth: { persistSession: false, autoRefreshToken: false } },
);

describe("Segurança do pré-cadastro no servidor", () => {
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