import { Fragment, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import { Download, Pencil, ChevronDown, ChevronRight } from "lucide-react";
import { downloadWorkbook } from "@/lib/spreadsheet";

type Row = {
  kind: "course" | "path"; id: string; nome: string | null; email: string | null; content: string;
  starts_at: string | null; expires_at: string | null; access: "agendado" | "vigente" | "vencido";
  learning: "nao_iniciado" | "andamento" | "concluido"; progress: number; started_at: string | null; completed_at: string | null;
  courses: { title: string; progress: number; learning: Row["learning"]; completed_at: string | null }[] | null;
};
const ACCESS = { agendado: "Agendado", vigente: "Vigente", vencido: "Vencido" } as const;
const LEARN = { nao_iniciado: "Não iniciado", andamento: "Em andamento", concluido: "Concluído" } as const;
const d = (v: string | null) => (v ? new Date(v).toLocaleDateString("pt-BR") : "—");
const toInput = (v: string | null) => (v ? new Date(v).toISOString().slice(0, 10) : "");

export default function AdminRelatorioAcessos() {
  const qc = useQueryClient();
  const [params, setParams] = useSearchParams();
  const f = (k: string) => params.get(k) || "";
  const setF = (k: string, v: string) => { const n = new URLSearchParams(params); v ? n.set(k, v) : n.delete(k); setParams(n, { replace: true }); };
  const [open, setOpen] = useState<string | null>(null);
  const [editing, setEditing] = useState<Row | null>(null);
  const [dates, setDates] = useState({ s: "", e: "" });

  const { data = [], isLoading, error } = useQuery({
    queryKey: ["master-access-report"],
    queryFn: async () => { const { data, error } = await supabase.rpc("master_access_report" as never); if (error) throw error; return (data as unknown as Row[]) || []; },
  });

  const rows = useMemo(() => data.filter(r => {
    const s = f("aluno").toLowerCase();
    if (s && !`${r.nome} ${r.email}`.toLowerCase().includes(s)) return false;
    const c = f("conteudo").toLowerCase();
    if (c && !r.content.toLowerCase().includes(c)) return false;
    if (f("tipo") && r.kind !== f("tipo")) return false;
    if (f("acesso") && r.access !== f("acesso")) return false;
    if (f("aprendizagem") && r.learning !== f("aprendizagem")) return false;
    if (f("de") && r.expires_at && r.expires_at.slice(0, 10) < f("de")) return false;
    if (f("ate") && r.starts_at && r.starts_at.slice(0, 10) > f("ate")) return false;
    return true;
  }), [data, params]);

  const save = async () => {
    if (!editing) return;
    const { error } = await supabase.rpc("master_set_access_window" as never, {
      _kind: editing.kind, _id: editing.id,
      _starts: dates.s ? new Date(`${dates.s}T00:00:00`).toISOString() : null,
      _expires: dates.e ? new Date(`${dates.e}T23:59:59`).toISOString() : null,
    } as never);
    if (error) return toast.error(error.message);
    toast.success("Prazo de acesso atualizado.");
    setEditing(null);
    qc.invalidateQueries({ queryKey: ["master-access-report"] });
  };

  const exportRows = () => downloadWorkbook("matriculas-prazos.xlsx", [{ name: "Matrículas", rows: rows.flatMap(r => [{
    Aluno: r.nome, "E-mail": r.email, Tipo: r.kind === "path" ? "Trilha" : "Curso", Conteúdo: r.content, Curso: "",
    Início: d(r.starts_at), Vencimento: d(r.expires_at), "Situação do acesso": ACCESS[r.access], "Situação da aprendizagem": LEARN[r.learning],
    "Progresso (%)": r.progress, "Iniciou em": d(r.started_at), "Concluiu em": d(r.completed_at),
  }, ...(r.courses || []).map(c => ({ Aluno: r.nome, "E-mail": r.email, Tipo: "Curso da trilha", Conteúdo: r.content, Curso: c.title,
    Início: "", Vencimento: "", "Situação do acesso": ACCESS[r.access], "Situação da aprendizagem": LEARN[c.learning], "Progresso (%)": c.progress, "Iniciou em": "", "Concluiu em": d(c.completed_at) }))]) }]);

  const sel = "w-full rounded-md border border-input bg-background px-3 py-2 text-sm";
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-1"><Label htmlFor="f-aluno">Aluno</Label><Input id="f-aluno" placeholder="Nome ou e-mail" value={f("aluno")} onChange={e => setF("aluno", e.target.value)} /></div>
        <div className="space-y-1"><Label htmlFor="f-conteudo">Curso ou trilha</Label><Input id="f-conteudo" placeholder="Nome do conteúdo" value={f("conteudo")} onChange={e => setF("conteudo", e.target.value)} /></div>
        <div className="space-y-1"><Label htmlFor="f-tipo">Tipo</Label><select id="f-tipo" className={sel} value={f("tipo")} onChange={e => setF("tipo", e.target.value)}><option value="">Cursos e trilhas</option><option value="course">Cursos</option><option value="path">Trilhas</option></select></div>
        <div className="space-y-1"><Label htmlFor="f-acesso">Situação do acesso</Label><select id="f-acesso" className={sel} value={f("acesso")} onChange={e => setF("acesso", e.target.value)}><option value="">Todas</option>{Object.entries(ACCESS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
        <div className="space-y-1"><Label htmlFor="f-aprend">Situação da aprendizagem</Label><select id="f-aprend" className={sel} value={f("aprendizagem")} onChange={e => setF("aprendizagem", e.target.value)}><option value="">Todas</option>{Object.entries(LEARN).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
        <div className="space-y-1"><Label htmlFor="f-de">Período: de</Label><Input id="f-de" type="date" value={f("de")} onChange={e => setF("de", e.target.value)} /></div>
        <div className="space-y-1"><Label htmlFor="f-ate">Período: até</Label><Input id="f-ate" type="date" value={f("ate")} onChange={e => setF("ate", e.target.value)} /></div>
        <div className="flex items-end"><Button variant="outline" className="w-full gap-2" onClick={exportRows} disabled={!rows.length}><Download className="h-4 w-4" />Exportar Excel</Button></div>
      </div>
      {error ? <p className="text-destructive">Não foi possível carregar o relatório. Confirme a verificação em duas etapas do Master.</p> : isLoading ? <p role="status">Carregando…</p> : (
        <div className="card-surface overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b bg-secondary/50 text-left text-xs uppercase text-muted-foreground">
              {["Aluno", "Conteúdo", "Início", "Vencimento", "Acesso", "Aprendizagem", "Progresso", "Iniciou", "Concluiu", ""].map(h => <th key={h} className="px-3 py-2">{h}</th>)}
            </tr></thead>
            <tbody>
              {!rows.length && <tr><td colSpan={10} className="px-3 py-8 text-center text-muted-foreground">Nenhuma matrícula encontrada.</td></tr>}
              {rows.map(r => (
                <Fragment key={r.kind + r.id}>
                  <tr className="border-b">
                    <td className="px-3 py-2"><div className="font-medium">{r.nome || "—"}</div><div className="text-xs text-muted-foreground">{r.email}</div></td>
                    <td className="px-3 py-2">
                      {r.kind === "path" ? <button className="flex items-center gap-1 text-left" onClick={() => setOpen(open === r.id ? null : r.id)}>{open === r.id ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}<span>Trilha · {r.content}</span></button> : <span>Curso · {r.content}</span>}
                    </td>
                    <td className="px-3 py-2 tabular-nums">{d(r.starts_at)}</td>
                    <td className="px-3 py-2 tabular-nums">{d(r.expires_at)}</td>
                    <td className="px-3 py-2">{ACCESS[r.access]}</td>
                    <td className="px-3 py-2">{LEARN[r.learning]}</td>
                    <td className="px-3 py-2 tabular-nums">{r.progress}%</td>
                    <td className="px-3 py-2 tabular-nums">{d(r.started_at)}</td>
                    <td className="px-3 py-2 tabular-nums">{d(r.completed_at)}</td>
                    <td className="px-3 py-2"><Button size="sm" variant="ghost" aria-label="Editar prazo" onClick={() => { setEditing(r); setDates({ s: toInput(r.starts_at), e: toInput(r.expires_at) }); }}><Pencil className="h-4 w-4" /></Button></td>
                  </tr>
                  {open === r.id && (r.courses || []).map(c => (
                    <tr key={c.title} className="border-b bg-secondary/20 text-xs">
                      <td /><td className="px-3 py-1 pl-8">{c.title}</td><td colSpan={3} />
                      <td className="px-3 py-1">{LEARN[c.learning]}</td><td className="px-3 py-1">{c.progress}%</td><td /><td className="px-3 py-1">{d(c.completed_at)}</td><td />
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Dialog open={!!editing} onOpenChange={v => !v && setEditing(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Prazo de acesso — {editing?.content}</DialogTitle></DialogHeader>
          <p className="text-sm text-muted-foreground">{editing?.nome}. Deixe o vencimento vazio para acesso sem prazo.</p>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1"><Label htmlFor="d-s">Data de início</Label><Input id="d-s" type="date" value={dates.s} onChange={e => setDates(x => ({ ...x, s: e.target.value }))} /></div>
            <div className="space-y-1"><Label htmlFor="d-e">Data de vencimento</Label><Input id="d-e" type="date" value={dates.e} onChange={e => setDates(x => ({ ...x, e: e.target.value }))} /></div>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setEditing(null)}>Cancelar</Button><Button onClick={save}>Salvar prazo</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
