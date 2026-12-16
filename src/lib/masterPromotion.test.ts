import { describe, expect, it } from "vitest";
import { masterPromotionRoles } from "../../supabase/functions/admin-create-user/master-access";

describe("concessão do mesmo acesso geral de Robson e Aline", () => {
  it("concede administrador e Master quando o solicitante é Master verificado", () => {
    expect(masterPromotionRoles(true)).toEqual(["admin", "master"]);
  });
  it("não concede acesso geral sem a verificação do Master", () => {
    expect(masterPromotionRoles(false)).toBeNull();
  });
});