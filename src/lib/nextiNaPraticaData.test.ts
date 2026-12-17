import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

type Sub = { id: string; nome: string; descricao: string; aprender?: string };
type Mod = { id: string; nome: string; descricao: string; submodulos: Sub[] };
type Ori = { id: string; modulo: string; submodulos: string[]; status: string; palavrasChave: string[] };
type Dados = { modulos: Mod[]; orientacoes: Ori[]; atalhos: string[] };

// dados.js is the fallback content of the embedded knowledge base (window.DADOS = {...};)
const src = readFileSync(resolve(process.cwd(), "public/nexti-na-pratica/dados.js"), "utf8");
const dados: Dados = JSON.parse(src.replace(/^[\s\S]*?window\.DADOS\s*=\s*/, "").replace(/;\s*$/, ""));
const publicados = dados.orientacoes.filter((o) => o.status === "publicado");

describe("Nexti na Prática: conteúdo publicado", () => {
  it("has at most four home shortcuts, all pointing to published guides", () => {
    expect(dados.atalhos.length).toBeGreaterThan(0);
    expect(dados.atalhos.length).toBeLessThanOrEqual(4);
    for (const id of dados.atalhos) expect(publicados.some((o) => o.id === id)).toBe(true);
  });

  it("gives every topic with a published guide one sentence about what the person learns", () => {
    for (const m of dados.modulos)
      for (const s of m.submodulos) {
        const temGuia = publicados.some((o) => o.modulo === m.id && o.submodulos.includes(s.id));
        if (temGuia) expect(s.aprender, `${m.id}/${s.id}`).toMatch(/^[^.!?]+[.!?]$/);
        else expect(s.aprender ?? "", `${m.id}/${s.id}`).toBe("");
      }
  });

  it("uses the requested example sentence for Horário", () => {
    const horario = dados.modulos.find((m) => m.id === "cadastros")!.submodulos.find((s) => s.id === "horario")!;
    expect(horario.aprender).toBe("Cadastre um horário e associe-o aos dias da escala.");
  });

  it("finds Escala and Horário by the everyday term 'jornada'", () => {
    const guia = publicados.find((o) => o.modulo === "cadastros" && o.submodulos.includes("escala") && o.submodulos.includes("horario"))!;
    expect(guia.palavrasChave).toContain("jornada");
  });

  it("counts a guide linked to several topics once in its module", () => {
    const cadastros = publicados.filter((o) => o.modulo === "cadastros");
    expect(new Set(cadastros.map((o) => o.id)).size).toBe(cadastros.length);
    expect(cadastros.some((o) => o.submodulos.length > 1)).toBe(true);
  });

  it("presents what the solution does and when to use it on the described catalog pages", () => {
    const desc = (id: string) => dados.modulos.find((m) => m.id === id)!.descricao;
    expect(desc("nexti-docs")).toBe("Centraliza o controle de vencimentos de documentos. Use para cadastrar modelos e acompanhar prazos.");
    expect(desc("mesa-de-operacoes")).toBe("Reúne alertas e eventos dos postos. Use para acompanhar o que acontece na operação e tratar as ocorrências do dia a dia.");
  });
});
