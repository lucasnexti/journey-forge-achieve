import { createClient } from "@supabase/supabase-js";
import { describe, expect, it } from "vitest";
import { certificateVerifyUrl } from "./certificates";

const client = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

describe("Validação pública de certificados", () => {
  it("código inexistente retorna não encontrado, sem dados", async () => {
    const { data, error } = await client.rpc("verify_certificate", { _code: "NAOEXISTE0000000" });
    expect(error).toBeNull();
    expect(data).toEqual({ found: false });
  });

  it("visitante não consegue emitir certificado pelo navegador", async () => {
    const { error } = await client.from("certificates").insert({
      user_id: "00000000-0000-4000-8000-000000000000", track_id: "9270dc5e-6997-491a-ba01-8c6c5fd85866",
    });
    expect(error).not.toBeNull();
  });

  it("visitante não consegue reemitir certificado", async () => {
    const { error } = await client.rpc("admin_reissue_certificate", { _id: "00000000-0000-4000-8000-000000000000", _reason: "teste" });
    expect(error).not.toBeNull();
  });

  it("QR Code aponta para o domínio publicado com HTTPS", () => {
    expect(certificateVerifyUrl("ABC123")).toBe("https://journey-forge-achieve.lovable.app/validar-certificado/ABC123");
  });
});
