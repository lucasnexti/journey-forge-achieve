import { describe, expect, it } from "vitest";
import { inAppViewer, needsSupportHint, NOT_FOUND, parseAnswer, type CandidateSource } from "./nextiAssistant";

const src = (n: number, page: string, title = `Página ${page}`): CandidateSource => ({
  n, page_id: page, title, section: "", url: `https://manuais-nexti.pages.dev/?manual=${page}`, updated_at: null, orientation_path: null, orientation_title: null,
});
const candidates = [src(1, "a"), src(2, "b"), src(3, "a"), src(4, "c")];

describe("parseAnswer", () => {
  it("shows only the pages the answer cites", () => {
    const r = parseAnswer("1. Abra o menu Cadastros.\nFONTES: 2, 4", candidates);
    expect(r.body).toBe("1. Abra o menu Cadastros.");
    expect(r.pages.map((p) => p.page_id)).toEqual(["b", "c"]);
  });
  it("lists a page once even when two of its sections are cited", () => {
    expect(parseAnswer("Resposta\nFONTES: 1, 3", candidates).pages.map((p) => p.page_id)).toEqual(["a"]);
  });
  it("shows no source when the model cites none", () => {
    expect(parseAnswer("Você se refere à escala ou ao horário?\nFONTES: nenhuma", candidates).pages).toEqual([]);
  });
  it("never cites numbers that were not retrieved", () => {
    expect(parseAnswer("Resposta\nFONTES: 9", candidates).pages).toEqual([]);
  });
  it("shows no source on the not-found answer", () => {
    const r = parseAnswer(`${NOT_FOUND}\nFONTES: 1`, candidates);
    expect(r.notFound).toBe(true);
    expect(r.pages).toEqual([]);
  });
  it("links each cited material to the Nexti na Prática guides its passages came from, once each", () => {
    const withGuides: CandidateSource[] = [
      { ...src(1, "octadesk:escala", "Cadastro Horário e Escala Completo"), provider: "octadesk", orientation_path: "cadastros/escala/x", orientation_title: "Escala e horário" },
      { ...src(2, "octadesk:escala", "Cadastro Horário e Escala Completo"), provider: "octadesk", orientation_path: "cadastros/escala/x", orientation_title: "Escala e horário" },
      { ...src(3, "octadesk:escala", "Cadastro Horário e Escala Completo"), provider: "octadesk" },
    ];
    const r = parseAnswer("Resposta\nFONTES: 1, 2, 3", withGuides);
    expect(r.pages).toHaveLength(1);
    expect(r.pages[0].orientations).toEqual([{ path: "cadastros/escala/x", title: "Escala e horário" }]);
  });
});

describe("Octadesk materials", () => {
  const octa = (n: number, extra: Partial<CandidateSource> = {}): CandidateSource => ({
    ...src(n, "octadesk:guia-cadastro-horario-e-escala-completo", "Cadastro Horário e Escala Completo"), provider: "octadesk",
    url: "https://nexti.octadesk.com/kb/article/guia-cadastro-horario-e-escala-completo",
    viewer_url: "https://drive.google.com/file/d/1q-1vEp9HvV2H-L9ugeZdbG42VFgjzOJQ/preview", ...extra,
  });
  it("keeps only the Nexti na Prática guide and drops the Octadesk link and file", () => {
    const r = parseAnswer("Resposta\nFONTES: 1", [octa(1, { orientation_path: "cadastros/escala/x", orientation_title: "Escala e horário" })]);
    expect(r.pages).toHaveLength(1);
    expect(r.pages[0].url).toBeNull();
    expect(r.pages[0].viewer_url).toBeNull();
    expect(r.pages[0].orientations).toEqual([{ path: "cadastros/escala/x", title: "Escala e horário" }]);
  });
  it("shows nothing for an Octadesk article without a Nexti na Prática guide", () => {
    expect(parseAnswer("Resposta\nFONTES: 1", [octa(1)]).pages).toEqual([]);
  });
  it("still links the implantation manuals", () => {
    const m: CandidateSource = { ...src(1, "manuais:filiais", "Filiais"), provider: "manuais", url: "https://manuais-nexti.pages.dev/?manual=filiais",
      viewer_url: "https://manuais-nexti.pages.dev/arquivos/admissao-filiais.pdf" };
    expect(parseAnswer("Resposta\nFONTES: 1", [m]).pages[0].viewer_url).toBe("https://manuais-nexti.pages.dev/arquivos/admissao-filiais.pdf");
  });
  it("hides a partial sources marker while streaming", () => {
    expect(parseAnswer("Resposta\nFON", candidates, true).body).toBe("Resposta");
  });
});

describe("Wiki materials (support only)", () => {
  const wiki = (n: number, extra: Partial<CandidateSource> = {}): CandidateSource => ({
    ...src(n, "wiki:5f1c", "Procedimento interno"), provider: "wiki", url: "https://wiki.shared.nexti.com/doc/procedimento-abc", ...extra,
  });
  it("never shows a cited Wiki page, even with a link", () => {
    expect(parseAnswer("Resposta\nFONTES: 1", [wiki(1)]).pages).toEqual([]);
  });
  it("never shows a Wiki page even if it came with a guide or a file", () => {
    const r = parseAnswer("Resposta\nFONTES: 1", [wiki(1, { orientation_path: "cadastros/escala/x", orientation_title: "Escala",
      viewer_url: "https://manuais-nexti.pages.dev/arquivos/admissao-filiais.pdf" })]);
    expect(r.pages).toEqual([]);
  });
  it("keeps the manuals cited together with the Wiki", () => {
    const r = parseAnswer("Resposta\nFONTES: 1, 2", [wiki(1), src(2, "manuais:filiais", "Filiais")]);
    expect(r.pages.map((p) => p.page_id)).toEqual(["manuais:filiais"]);
  });
});

describe("needsSupportHint", () => {
  it("points to support only after a second not-found in a row", () => {
    expect(needsSupportHint([true], 0)).toBe(false);
    expect(needsSupportHint([true, true], 1)).toBe(true);
    expect(needsSupportHint([false, true], 1)).toBe(false);
  });
});

describe("verified learning recommendations", () => {
  const guide: CandidateSource = { ...src(1, "pratica:escala", "Como cadastrar uma escala e um horário?"), provider: "pratica", url: null,
    orientation_path: "cadastros/horario/como-cadastrar-uma-escala-e-um-horario", orientation_title: "Como cadastrar uma escala e um horário?" };
  it("recommends only retrieved published guides and separates them from supporting citations", () => {
    const answer = parseAnswer("Explicação\nAPRENDER: 1, 99\nFONTES: 1", [guide]);
    expect(answer.recommendations.map(p => p.page_id)).toEqual(["pratica:escala"]);
    expect(answer.recommendations[0].orientations[0].path).toBe("cadastros/horario/como-cadastrar-uma-escala-e-um-horario");
    expect(answer.pages.map(p => p.page_id)).toEqual(["pratica:escala"]);
  });
  it("never recommends Wiki documents or unlinked Octadesk articles", () => {
    const wiki = { ...src(2, "wiki:interno"), provider: "wiki" };
    const octa = { ...src(3, "octadesk:interno"), provider: "octadesk" };
    expect(parseAnswer("Explicação\nAPRENDER: 2, 3\nFONTES: 2", [wiki, octa]).recommendations).toEqual([]);
  });
  it("does not recommend materials when a reliable answer was not found", () => {
    expect(parseAnswer(`${NOT_FOUND}\nAPRENDER: 1\nFONTES: nenhuma`, [guide]).recommendations).toEqual([]);
  });
  it("rejects invalid guide destinations", () => {
    expect(parseAnswer("Resposta\nAPRENDER: 1\nFONTES: 1", [{ ...guide, orientation_path: "cadastros/../x" }]).recommendations).toEqual([]);
  });
  it("removes invented links and support-only Wiki destinations", () => {
    const r = parseAnswer("[Curso inventado](https://example.com/curso) e https://wiki.shared.nexti.com/doc/x\nFONTES: 1", [guide]);
    expect(r.body).not.toContain("https://example.com");
    expect(r.body).not.toContain("wiki.shared.nexti.com");
  });
  it("limits recommendations to two real materials", () => {
    expect(parseAnswer("Resposta\nAPRENDER: 1, 2, 4\nFONTES: 1", candidates).recommendations.map(p => p.page_id)).toEqual(["a", "b"]);
  });
});

describe("opening a material inside the app", () => {
  it("accepts the implantation manuals' PDFs and videos", () => {
    expect(inAppViewer("https://manuais-nexti.pages.dev/arquivos/admissao-filiais.pdf")).not.toBeNull();
    expect(inAppViewer("https://manuais-nexti.pages.dev/arquivos/admissao-conheca-o-modulo-admissao.mp4")).not.toBeNull();
  });
  it("never embeds other sites", () => {
    expect(inAppViewer("https://evil.example.com/x.pdf")).toBeNull();
    expect(inAppViewer("https://drive.google.com/file/d/abc/view")).toBeNull();
    expect(inAppViewer(null)).toBeNull();
  });
});
