import { describe, expect, it } from "vitest";
import {
  buildSearchPlan, clarifyingQuestion, coverage, fixTypo, orientationPath, prioritizeHits, questionIntent, rerank, weakResults, type KnowledgeHit,
} from "../../supabase/functions/nexti-ai-chat/retrieval";
const hit = (provider: string): KnowledgeHit => ({ chunk_id: provider, page_id: provider, page_title: provider, section: "", url: null, page_updated_at: null, content: "", rank: 1, provider, linked_orientation_path: null, linked_orientation_title: null });
describe("complementary retrieval", () => {
  it("prioritizes official documentation for functionality concepts, retaining practical examples", () => {
    const intent = questionIntent("O que é um horário móvel?");
    expect(intent).toBe("concept");
    expect(prioritizeHits([hit("wiki")], [hit("pratica")], intent).map(h => h.provider)).toEqual(["wiki", "pratica"]);
  });
  it("prioritizes practical guides for activities, retaining official rules", () => {
    expect(prioritizeHits([hit("wiki")], [hit("pratica")], questionIntent("Como cadastrar uma escala?")).map(h => h.provider)).toEqual(["pratica", "wiki"]);
  });
  it("consults both sources for problems", () => {
    expect(questionIntent("Não consigo cadastrar o horário")).toBe("problem");
    expect(prioritizeHits([hit("wiki")], [hit("pratica")], "problem")).toHaveLength(2);
  });
  it("prioritizes educational materials when the user wants to learn", () => {
    expect(questionIntent("Quero aprender sobre escalas")).toBe("learning");
    expect(prioritizeHits([hit("wiki")], [hit("pratica")], "learning")[0].provider).toBe("pratica");
  });
  it("does not invent a result when one or both sources have no match", () => {
    expect(prioritizeHits([], [], "procedure")).toEqual([]);
    expect(prioritizeHits([hit("wiki")], [], "learning")).toEqual([hit("wiki")]);
  });
  it("accepts only real in-app path shapes, not external or traversal links", () => {
    expect(orientationPath("cadastros/horario/como-cadastrar-uma-escala-e-um-horario")).toBe("cadastros/horario/como-cadastrar-uma-escala-e-um-horario");
    expect(orientationPath("https://evil.example/x/y")).toBeNull();
    expect(orientationPath("cadastros/../x")).toBeNull();
  });
});
describe("search built from everyday language", () => {
  const words = (q: string) => q.split(" ");
  it("searches a clock-in difficulty on the time clock as point registration on the terminal", () => {
    const plan = buildSearchPlan("Não consigo bater ponto no relógio");
    expect(words(plan.primary)).toEqual(expect.arrayContaining(["registrar", "ponto", "terminal"]));
    expect(words(plan.primary)).not.toEqual(expect.arrayContaining(["nao"]));
    expect(words(plan.primary)).not.toEqual(expect.arrayContaining(["consigo"]));
    expect(words(plan.primary)).not.toEqual(expect.arrayContaining(["relogio"]));
    expect(plan.details).toContain("no terminal");
    expect(words(plan.secondary)).toEqual(expect.arrayContaining(["relogio", "marcacao"]));
  });
  it("searches changing the schedule of several employees at once as a batch schedule change", () => {
    const plan = buildSearchPlan("Como troco o horário de vários funcionários de uma vez?");
    expect(words(plan.primary).sort()).toEqual(["colaborador", "horario", "lote", "troca", "troco"]);
    expect(plan.details).toContain("em lote");
  });
  it("uses the previous subject for 'Não aparece no app' and asks what is missing when there is none", () => {
    const withContext = buildSearchPlan("Não aparece no app", ["Como consulto meu contracheque?"]);
    expect(withContext.subjectMissing).toBe(false);
    expect(withContext.usedContext).toBe(true);
    expect(words(withContext.primary)).toEqual(expect.arrayContaining(["contracheque", "aplicativo"]));
    expect(withContext.details).toEqual(expect.arrayContaining(["não aparece", "pelo app"]));
    const alone = buildSearchPlan("Não aparece no app");
    expect(alone.subjectMissing).toBe(true);
    expect(clarifyingQuestion(alone, "Nexti")).toBe("O que não aparece no app? Diga qual tela, informação ou cadastro você está procurando.");
  });
  it("searches 'Como crio um checklist?' by the checklist in every module, without the generic verb", () => {
    const plan = buildSearchPlan("Como crio um checklist?");
    expect(plan.primary).toBe("checklist");
    expect(plan.subjectMissing).toBe(false);
    expect(plan.usedContext).toBe(false);
  });
  it("does not carry the previous subject into a complete new question", () => {
    expect(buildSearchPlan("Como crio um checklist?", ["Como cadastrar biometria?"]).primary).toBe("checklist");
    expect(words(buildSearchPlan("E no aplicativo?", ["Como cadastrar biometria?"]).primary)).toEqual(expect.arrayContaining(["biometria", "aplicativo"]));
  });
  it("treats 'vale' as a benefit only when the question is about benefits", () => {
    expect(words(buildSearchPlan("Como lanço o vale transporte?").primary)).toContain("beneficio");
    expect(words(buildSearchPlan("Vale a pena usar escala móvel?").primary)).not.toContain("beneficio");
  });
  it("corrects simple typos in system words and leaves correct or unknown words alone", () => {
    expect(fixTypo("horaro")).toBe("horario");
    expect(fixTypo("colaboardor")).toBe("colaborador");
    expect(fixTypo("horário")).toBeNull();
    expect(fixTypo("xyzabc")).toBeNull();
    expect(words(buildSearchPlan("cadastrar horaro").primary)).toContain("horario");
  });
  it("orders by how much of the question a material covers and flags weak results", () => {
    const doc = (title: string, content: string): KnowledgeHit => ({ ...hit(title), page_title: title, content });
    const terms = ["troca", "horario", "lote", "colaborador"];
    const log = doc("Execução 05/11", "horário horário horário");
    const guide = doc("Troca de horário em lote", "Selecione os colaboradores");
    expect(rerank([log, guide], terms)[0]).toBe(guide);
    expect(coverage("Trocas de horários", ["troca", "horario"])).toBe(1);
    expect(weakResults([log, log], terms)).toBe(true);
    expect(weakResults([log, guide], terms)).toBe(false);
    expect(weakResults([guide], terms)).toBe(true);
  });
});
