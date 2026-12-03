import { describe, expect, it } from "vitest";
import { contextQuery, orientationPath, prioritizeHits, questionIntent, type KnowledgeHit } from "../../supabase/functions/nexti-ai-chat/retrieval";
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
  it("keeps short follow-up questions contextualized", () => {
    expect(contextQuery("E no aplicativo?", "Como cadastrar biometria?")).toBe("Como cadastrar biometria? E no aplicativo?");
  });
  it("accepts only real in-app path shapes, not external or traversal links", () => {
    expect(orientationPath("cadastros/horario/como-cadastrar-uma-escala-e-um-horario")).toBe("cadastros/horario/como-cadastrar-uma-escala-e-um-horario");
    expect(orientationPath("https://evil.example/x/y")).toBeNull();
    expect(orientationPath("cadastros/../x")).toBeNull();
  });
});