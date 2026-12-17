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

// ---- Building the search from everyday language -------------------------------------------------------------
// The search RPC ORs every word it receives, so filler words ("não", "consigo", "vez") bury the right documents.
// The plan keeps only what identifies the subject, adds the names the system uses and keeps a wider second query.
export interface SearchPlan {
  /** First query: extracted keywords plus the names used in the system. */
  primary: string;
  /** Second query, used only when the first one is weak: adds the most relevant synonyms. */
  secondary: string;
  /** Terms used to judge and order the results. */
  terms: string[];
  /** Details that change the answer ("não aparece", "em lote", "pelo app", "no terminal"). */
  details: string[];
  /** True when neither the question nor the conversation names what the doubt is about. */
  subjectMissing: boolean;
  usedContext: boolean;
}
interface Rule { re: RegExp; needs?: RegExp; official: string[]; extra?: string[]; drop?: RegExp; detail?: string; modifier?: boolean }
const RULES: Rule[] = [
  { re: /\bbat\w*\s+(o\s+|a\s+|meu\s+)?ponto\b|\bbatidas?\b/, official: ["registrar", "registro", "ponto"], extra: ["marcacao"], drop: /^bat(er|o|e|i|eu|em|endo|ida|idas)$/ },
  { re: /\brelogios?(\s+de\s+ponto)?\b/, official: ["terminal", "ponto"], extra: ["relogio"], drop: /^relogios?$/, detail: "no terminal" },
  { re: /\bterminal\b/, official: ["terminal"], drop: /^terminal$/, detail: "no terminal", modifier: true },
  { re: /\b(funcionari[oa]s?|empregad[oa]s?|trabalhador(es|as?)?)\b/, official: ["colaborador"], extra: ["funcionario"], drop: /^(funcionari[oa]s?|empregad[oa]s?|trabalhador(es|as?)?)$/ },
  { re: /\bvales?\b/, needs: /\b(beneficios?|alimentacao|refeicao|transporte|combustivel|cultura|vr|va|vt)\b/, official: ["beneficio"] },
  { re: /\b(de uma( so)? vez|ao mesmo tempo|em massa|em lote|vari[oa]s|muit[oa]s|tod[oa]s (os|as))\b/, official: ["lote"], extra: ["massa"], drop: /^(lote|massa|vari[oa]s|muit[oa]s|tod[oa]s|mesmo|tempo)$/, detail: "em lote", modifier: true },
  { re: /\b(app|aplicativo|celular|telefone|smartphone)\b/, official: ["aplicativo", "app"], extra: ["celular"], drop: /^(app|aplicativo|celular|telefone|smartphone)$/, detail: "pelo app", modifier: true },
  { re: /\bnao\s+(esta\s+)?(aparec\w*|mostra\w*|exib\w*|consta\w*|carreg\w*|abr\w*)\b|\bsumi(u|ram)\b/, official: [], extra: ["aparece", "exibir"], drop: /^(aparec\w*|mostra\w*|exib\w*|consta\w*|carreg\w*|abr[ei]\w*|sumi(u|ram))$/, detail: "não aparece", modifier: true },
  { re: /\b(impressao digital|dedo)\b/, official: ["biometria"], extra: ["digital"], drop: /^(impressao|dedo)$/ },
  { re: /\bholerites?\b/, official: ["contracheque"], extra: ["holerite"], drop: /^holerites?$/ },
  { re: /\bcontracheques?\b/, official: ["contracheque"], extra: ["holerite"] },
  { re: /\bmud\w+\s+(o\s+|a\s+|de\s+|os\s+|as\s+)?(horario|escala|posto|turno)s?\b/, official: ["troca", "alterar"], drop: /^mud\w+$/ },
  { re: /\b(mandar embora|demit\w+|demissao)\b/, official: ["desligamento"], extra: ["demissao"], drop: /^(mandar|embora|demit\w+)$/ },
];
// Words that never identify a subject. The database drops Portuguese stopwords, but not their unaccented forms.
const FILLER = new Set(("a o e as os um uma uns umas de do da dos das no na nos nas em por pra pro para com sem que qual quais quando onde porque pq " +
  "nao sim ja so tambem ate mais muito pouco ainda agora hoje aqui la isso isto esse essa este esta aquele aquela ele ela eles elas eu voce vc me meu minha " +
  "seu sua nosso nossa se ou mas entao como oi ola bom dia boa tarde noite favor ajuda ajudar duvida sobre " +
  "consigo consegue conseguir conseguindo consegui quero queria quer preciso precisa precisava gostaria posso pode podem tenho tem ter estou esta estao to ta tava " +
  "e eh foi ser sendo vai vou vez vezes coisa algo alguem tipo tudo nada pelo pela pelos pelas ao aos").split(" "));
// Generic actions: kept only in the wider second query, where they cannot outrank the subject.
const GENERIC = /^(cri(o|a|ar|ei|ando)|fac(o|a)|faz(er|endo)?|fiz|coloc(o|a|ar)|us(o|a|ar)|ver|vejo|sab(er|e)|sei|mex(o|e|er)|ach(o|a|ar)|encontr(o|a|ar)|funcion(a|ar|ando)|d(a|ar|eu)|fic(a|ar|ou)|resolv(o|e|er)|arrum(o|a|ar)|acess(o|a|ar))$/;
// System words a simple typo is corrected to ("horaro" -> "horario").
const VOCAB = ("ponto horario escala colaborador terminal biometria checklist ferias beneficio aplicativo cadastro registro registrar marcacao " +
  "ausencia atestado afastamento folga jornada posto cliente empresa contrato cargo sindicato feriado inconsistencia cobertura substituicao troca lote " +
  "senha usuario permissao perfil relatorio importacao exportacao contracheque documento assinatura admissao desligamento transferencia " +
  "banco horas extra adicional noturno tolerancia intervalo marcacoes espelho fechamento periodo apuracao ocorrencia notificacao convocacao aviso " +
  "operacional supervisor gestor unidade departamento equipamento dispositivo facial reconhecimento localizacao cerca").split(" ");
const VOCAB_SET = new Set(VOCAB);
function editDistance(a: string, b: string): number {
  // Damerau-Levenshtein (adjacent swaps count as one), enough for one-keystroke typos.
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i, ...new Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    const cost = a[i - 1] === b[j - 1] ? 0 : 1;
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
}
/** The system word a simple typo most likely means, or null when the word is fine or the guess is not unique. */
export function fixTypo(word: string): string | null {
  const w = normalize(word).replace(/s$/, "");
  if (w.length < 5 || VOCAB_SET.has(w)) return null;
  const close = VOCAB.filter((v) => Math.abs(v.length - w.length) <= 1 && v[0] === w[0] && editDistance(w, v) === 1);
  return close.length === 1 ? close[0] : null;
}
interface Analysis { subject: string[]; official: string[]; extra: string[]; details: string[] }
function analyze(text: string, hint = ""): Analysis {
  const q = normalize(text).replace(/[^a-z0-9\s-]/g, " ").replace(/\s+/g, " ").trim();
  const official: string[] = [], extra: string[] = [], details: string[] = [], drops: RegExp[] = [];
  let hasSubjectRule = false;
  for (const r of RULES) {
    if (!r.re.test(q) || (r.needs && !r.needs.test(`${q} ${normalize(hint)}`))) continue;
    official.push(...r.official); extra.push(...(r.extra ?? []));
    if (r.drop) drops.push(r.drop);
    if (r.detail) details.push(r.detail);
    if (!r.modifier && r.official.length) hasSubjectRule = true;
  }
  const subject: string[] = [];
  for (const t of q.split(" ")) {
    if (t.length < 2 || FILLER.has(t) || drops.some((d) => d.test(t))) continue;
    if (GENERIC.test(t)) { extra.push(t); continue; }
    subject.push(t);
    const fixed = fixTypo(t);
    if (fixed) subject.push(fixed);
  }
  // "bater ponto" has a subject even though every word of it was replaced by the system's names.
  if (!subject.length && hasSubjectRule) subject.push(...official.filter((o) => !["registrar", "registro"].includes(o)));
  return { subject, official, extra, details };
}
const unique = (list: string[]) => [...new Set(list.filter(Boolean))];
/**
 * Turns a question into the queries sent to the search. `previous` holds the earlier user messages, newest first:
 * they are used when the question alone does not say what it is about ("Não aparece no app", "E no terminal?").
 */
export function buildSearchPlan(question: string, previous: string[] = [], forceContext = false): SearchPlan {
  const hint = previous[0] ?? "";
  const now = analyze(question, hint);
  const continues = /^(e|mas|ou|tambem|entao)\b/.test(normalize(question).trim());
  let base: Analysis | null = null;
  if (!now.subject.length || continues || forceContext) {
    for (const p of previous) { const a = analyze(p); if (a.subject.length) { base = a; break; } }
  }
  const subject = unique([...(base?.subject ?? []), ...now.subject]);
  const official = unique([...(base?.official ?? []), ...now.official]);
  const terms = unique([...subject, ...official]);
  const extra = unique([...(base?.extra ?? []), ...now.extra]).filter((t) => !terms.includes(t));
  return {
    primary: terms.join(" "), secondary: [...terms, ...extra].join(" "), terms,
    details: unique([...now.details, ...(base?.details ?? [])]),
    subjectMissing: subject.length === 0, usedContext: base !== null,
  };
}
/** Short question asked when nothing says what the doubt is about. */
export function clarifyingQuestion(plan: SearchPlan, moduleName: string): string {
  if (plan.details.includes("não aparece")) {
    const where = plan.details.includes("pelo app") ? " no app" : plan.details.includes("no terminal") ? " no terminal" : "";
    return `O que não aparece${where}? Diga qual tela, informação ou cadastro você está procurando.`;
  }
  const device = plan.details.includes("pelo app") ? " no app" : plan.details.includes("no terminal") ? " no terminal" : "";
  return `Sobre qual tela ou atividade do **${moduleName}**${device} é a sua dúvida? Por exemplo: registro de ponto, escala, horário ou cadastro de colaborador.`;
}
const stem = (t: string) => t.slice(0, Math.max(4, t.length - 2));
/** Share of the terms that a text mentions (0 to 1), comparing word beginnings so plurals and verb forms count. */
export function coverage(text: string, terms: string[]): number {
  if (!terms.length) return 0;
  const words = normalize(text).split(/[^a-z0-9]+/);
  return terms.filter((t) => { const s = stem(normalize(t)); return words.some((w) => w.startsWith(s)); }).length / terms.length;
}
/** Puts first the materials that cover more of the question, the title counting double; ties keep the search order. */
export function rerank(hits: KnowledgeHit[], terms: string[]): KnowledgeHit[] {
  const score = (h: KnowledgeHit) => 2 * coverage(h.page_title, terms) + coverage(`${h.section} ${h.content}`, terms);
  return hits.map((h, i) => ({ h, i, s: score(h) })).sort((a, b) => b.s - a.s || a.i - b.i).map((x) => x.h);
}
/** Weak results: almost nothing came back, or no material mentions most of what was asked. */
export function weakResults(hits: KnowledgeHit[], terms: string[]): boolean {
  if (hits.length < 2) return true;
  if (terms.length < 2) return false;
  return Math.max(...hits.map((h) => coverage(`${h.page_title} ${h.section} ${h.content}`, terms))) < 0.6;
}
