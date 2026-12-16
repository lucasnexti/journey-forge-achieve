import { describe, expect, it } from "vitest";
import { cpfDigits, formatCpf, isValidCpf } from "./cpf";
import { isCorporateEmail } from "./corporateEmail";
import { isStrongPassword } from "./passwordPolicy";

describe("Validações do pré-cadastro (/primeiroacesso)", () => {
  it("formata e valida CPF pelos dígitos verificadores", () => {
    expect(formatCpf("52998224725")).toBe("529.982.247-25");
    expect(cpfDigits("529.982.247-25")).toBe("52998224725");
    expect(isValidCpf("529.982.247-25")).toBe(true);
    expect(isValidCpf("111.111.111-11")).toBe(false);
    expect(isValidCpf("529.982.247-00")).toBe(false);
  });

  it("bloqueia e-mails pessoais e aceita e-mail corporativo", () => {
    expect(isCorporateEmail("colaborador@gmail.com")).toBe(false);
    expect(isCorporateEmail("colaborador@hotmail.com")).toBe(false);
    expect(isCorporateEmail("colaborador@empresa.com.br")).toBe(true);
  });

  it("exige senha forte com 8+ caracteres, maiúscula, minúscula, número e especial", () => {
    expect(isStrongPassword("Nexti123")).toBe(false);
    expect(isStrongPassword("nexti@123")).toBe(false);
    expect(isStrongPassword("Nexti@123")).toBe(true);
  });
});