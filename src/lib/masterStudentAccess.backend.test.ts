import { createClient } from "@supabase/supabase-js";
import { describe, expect, it } from "vitest";

const client = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

describe("Exceção Master na área do aluno", () => {
  it("não permite que um visitante use a verificação Master", async () => {
    const { data, error } = await client.rpc("is_master");
    expect(error?.code).toBe("42501");
    expect(data).toBeNull();
  });

  it("não permite acessar cursos alegando ser outro usuário", async () => {
    const { data, error } = await client.rpc("learning_course_access", {
      _track: "9270dc5e-6997-491a-ba01-8c6c5fd85866",
      _user: "00000000-0000-4000-8000-000000000000",
    });
    expect(error?.code).toBe("42501");
    expect(data).toBeNull();
  });
});