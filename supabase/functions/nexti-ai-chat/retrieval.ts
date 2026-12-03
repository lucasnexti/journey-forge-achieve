export type Intent = "concept" | "procedure" | "problem" | "learning";
export interface KnowledgeHit {
  chunk_id: string | null; page_id: string; page_title: string; section: string;
  url: string | null; page_updated_at: string | null; content: string; rank: number;
  provider: string; linked_orientation_path: string | null; linked_orientation_title: string | null;
}
const normalize = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
export function questionIntent(question: string): Intent {
  const q = normalize(question);
  if (/\b(erro|problema|dificuldade|falha|nao consigo|nao funciona|inconsistencia|nao aparece)\b/.test(q)) return "problem";
  if (/\b(aprender|estudar|aula|tutorial|treinamento|aprofundar|material|conteudo)\b/.test(q)) return "learning";
  if (/\b(como|passo a passo|cadastrar|configurar|realizar|criar|liberar|enviar|alterar)\b/.test(q)) return "procedure";
  return "concept";
}
// Both groups are always consulted. Priority changes order, never excludes the complementary source.
export function prioritizeHits(wiki: KnowledgeHit[], practical: KnowledgeHit[], intent: Intent): KnowledgeHit[] {
  const groups = intent === "concept" ? [wiki, practical] : intent === "problem" ? null : [practical, wiki];
  const ordered = groups ? groups.flat() : wiki.flatMap((hit, i) => practical[i] ? [hit, practical[i]] : [hit]).concat(practical.slice(wiki.length));
  const seen = new Set<string>();
  return ordered.filter((h) => {
    const key = h.chunk_id ?? `${h.page_id}:${h.section}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
export function orientationPath(path: string | null): string | null {
  return path && /^[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9-]+$/.test(path) ? path : null;
}
export function contextQuery(question: string, previous: string) {
  return previous && question.split(/\s+/).length <= 5 ? `${previous} ${question}` : question;
}