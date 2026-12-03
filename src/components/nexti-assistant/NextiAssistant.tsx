import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { ArrowUp, BookOpen, Monitor, Sparkles, UserPlus, Users, ExternalLink, FileText, MessageCircleQuestion, MessageCircleMore, ChevronRight, RotateCcw, ThumbsDown, ThumbsUp, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Conversation, ConversationContent, ConversationScrollButton } from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import { PromptInput, PromptInputFooter, PromptInputSubmit, PromptInputTextarea } from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import {
  ASSISTANT_MODULES, MODULE_SUGGESTIONS, PROVIDER_LABEL, needsSupportHint, parseAnswer,
  type AssistantModule, type CandidateSource, type CitedPage, type OpenedManual,
} from "@/lib/nextiAssistant";

/** A module chosen at a point of the conversation (index = number of chat messages before it). */
type ModuleEvent = { at: number; module: AssistantModule };
const MODULE_ICON: Record<AssistantModule, typeof Monitor> = { nexti: Monitor, talent: Users, admissao: UserPlus };
const moduleLabelOf = (id: AssistantModule) => ASSISTANT_MODULES.find((m) => m.id === id)!.label;

const ENDPOINT = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/nexti-ai-chat`;
export const SUPPORT_HINT = `Não consegui compreender sua dúvida por completo, mas não se preocupe! Nosso time está à disposição para ajudar você a encontrar a melhor solução. Entre em contato por um dos nossos canais oficiais de atendimento:

📧 E-mail: suporte@nexti.com
📱 WhatsApp: (48) 3112-1123
💬 Chat: diretamente pelo sistema.

Conte com a gente! 🧡`;

function friendlyError(error: Error | undefined) {
  if (!error) return null;
  const raw = error.message || "";
  try {
    const j = JSON.parse(raw);
    if (typeof j?.error === "string") return j.error;
  } catch { /* not JSON */ }
  if (/failed to fetch|network/i.test(raw)) return "Sem conexão com o assistente. Verifique sua internet e tente de novo.";
  return raw && raw.length < 200 ? raw : "O assistente está indisponível no momento. Tente novamente em instantes.";
}

/** Discreet launcher + panel. History lives only in memory for the signed-in user (no storage). */
export default function NextiAssistant({ onOpenManual }: { onOpenManual?: (m: OpenedManual) => void }) {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  if (!user) return null;
  // The manual opens beside the chat; on phones the chat covers the screen, so it steps aside.
  const openManual = onOpenManual && ((m: OpenedManual) => {
    onOpenManual(m);
    if (!window.matchMedia("(min-width: 640px)").matches) setOpen(false);
  });
  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Precisa de ajuda? Abrir o Assistente Inteligente"
          className="group fixed bottom-4 right-4 z-40 flex items-center gap-2.5 rounded-full border border-primary/20 bg-card/90 py-1.5 pl-1.5 pr-4 text-sm font-semibold tracking-tight text-foreground shadow-[0_6px_24px_-8px_hsl(var(--primary)/0.35)] backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/5 hover:shadow-[0_10px_30px_-10px_hsl(var(--primary)/0.45)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20 active:translate-y-0"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm transition-transform duration-300 group-hover:scale-105">
            <MessageCircleMore className="h-4 w-4" />
          </span>
          <span>Precisa de ajuda?</span>
          <ChevronRight className="h-4 w-4 text-primary transition-transform duration-300 group-hover:translate-x-0.5" />
        </button>
      )}
      <AssistantPanel key={user.id} open={open} onClose={() => setOpen(false)} onOpenManual={openManual} />
    </>
  );
}

function AssistantPanel({ open, onClose, onOpenManual }: { open: boolean; onClose: () => void; onOpenManual?: (m: OpenedManual) => void }) {
  const [module, setModule] = useState<AssistantModule | null>(null);
  const [events, setEvents] = useState<ModuleEvent[]>([]);
  const moduleRef = useRef<AssistantModule | null>(null);
  moduleRef.current = module;
  const formRef = useRef<HTMLDivElement>(null);

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: ENDPOINT,
        headers: async (): Promise<Record<string, string>> => {
          const { data } = await supabase.auth.getSession();
          return {
            apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
            Authorization: `Bearer ${data.session?.access_token ?? ""}`,
          };
        },
        body: () => ({ module: moduleRef.current }),
      }),
    [],
  );
  const { messages, sendMessage, status, error, stop, setMessages, clearError } = useChat({ transport });
  const busy = status === "submitted" || status === "streaming";
  const moduleLabel = ASSISTANT_MODULES.find((m) => m.id === module)?.label;

  const focusInput = () => setTimeout(() => formRef.current?.querySelector("textarea")?.focus(), 0);
  useEffect(() => {
    if (open && module && !busy) focusInput();
  }, [open, module, busy]);

  const newConversation = () => {
    stop();
    setMessages([]);
    clearError();
    setModule(null);
    setEvents([]);
  };

  const chooseModule = (id: AssistantModule) => {
    setModule(id);
    setEvents((prev) => [...prev, { at: messages.length, module: id }]);
  };
  const ask = (text: string) => {
    const t = text.trim();
    if (!t || !module || busy) return;
    clearError();
    sendMessage({ text: t });
    focusInput();
  };

  const parsed = messages.map((m, i) => {
    if (m.role !== "assistant") return null;
    const text = m.parts.filter((p) => p.type === "text").map((p) => (p as { text: string }).text).join("");
    const sources = (m.parts.find((p) => p.type === "data-sources") as { data?: CandidateSource[] } | undefined)?.data ?? [];
    return parseAnswer(text, sources, busy && i === messages.length - 1);
  });
  const assistantIdx = messages.map((m, i) => (m.role === "assistant" ? i : -1)).filter((i) => i >= 0);
  const notFoundFlags = assistantIdx.map((i) => !!parsed[i]?.notFound);

  return (
    <section
      aria-label="Assistente dos manuais"
      className={cn(
        "fixed z-50 flex flex-col overflow-hidden border border-border/60 bg-card font-sans text-card-foreground shadow-[0_24px_60px_-20px_hsl(var(--foreground)/0.25)]",
        "inset-0 h-[100dvh] sm:inset-auto sm:bottom-4 sm:right-4 sm:h-[min(680px,calc(100dvh-2rem))] sm:w-[420px] sm:rounded-3xl animate-in fade-in-0 slide-in-from-bottom-4 duration-300",
        !open && "hidden",
      )}
    >
      <header className="flex items-center gap-3 border-b border-border/60 bg-card px-4 py-3.5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/10">
          <Sparkles className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="truncate whitespace-nowrap text-[15px] font-semibold leading-tight tracking-tight">Assistente Inteligente</h2>
          <p className="truncate text-xs text-muted-foreground">
            {moduleLabel ? (
              <>
                Módulo: {moduleLabel}
                <button
                  type="button"
                  onClick={() => setModule(null)}
                  disabled={busy}
                  className="ml-2 font-semibold text-primary hover:underline disabled:opacity-50"
                >
                  Trocar
                </button>
              </>
            ) : (
              "Seu conhecimento, sempre ao seu alcance."
            )}
          </p>
        </div>
        {(messages.length > 0 || module) && (
          <Button variant="ghost" size="xs" onClick={newConversation} className="shrink-0 gap-1 px-1.5 text-muted-foreground" aria-label="Nova conversa" title="Nova conversa">
            <RotateCcw className="h-3.5 w-3.5" /> <span className="text-xs">Nova</span>
          </Button>
        )}
        <Button variant="ghost" size="icon-sm" onClick={onClose} aria-label="Fechar" className="rounded-full text-muted-foreground hover:bg-muted hover:text-foreground">
          <X className="h-4 w-4" />
        </Button>
      </header>

      <Conversation className="min-h-0 bg-muted/30">
        <ConversationContent className="gap-4 p-4 sm:p-5">
          <div className="animate-in fade-in-0 slide-in-from-bottom-2 px-1 pt-2 text-center duration-500">
            <h3 className="text-lg font-semibold tracking-tight text-foreground">Como posso ajudar você hoje?</h3>
            <p className="mx-auto mt-1.5 max-w-[320px] text-sm leading-relaxed text-muted-foreground">
              Encontre informações, esclareça dúvidas e descubra orientações de forma rápida e simples.
            </p>
          </div>
          {messages.map((m, i) => {
            const before = events.filter((e) => e.at === i).map((e, k) => (
              <ModuleChosen key={`ev-${i}-${k}`} module={e.module} suggestions={false} onAsk={ask} />
            ));
            if (m.role === "user") {
              const text = m.parts.filter((p) => p.type === "text").map((p) => (p as { text: string }).text).join("");
              return (
                <div key={m.id} className="contents">
                  {before}
                  <Message from="user">
                    <MessageContent className="animate-in fade-in-0 slide-in-from-bottom-1 rounded-2xl rounded-br-md bg-primary text-primary-foreground shadow-sm duration-300">{text}</MessageContent>
                  </Message>
                </div>
              );
            }
            const a = parsed[i];
            if (!a) return null;
            const isLast = i === messages.length - 1;
            const pos = assistantIdx.indexOf(i);
            if (!a.body && isLast && busy) return <div key={m.id} className="contents">{before}</div>;
            return (
              <div key={m.id} className="contents">
              {before}
              <Message from="assistant">
                <MessageContent className="w-full animate-in fade-in-0 slide-in-from-bottom-1 rounded-2xl rounded-bl-md border border-border/60 bg-card px-4 py-3 text-sm leading-relaxed shadow-sm duration-300 [&_a]:font-medium [&_a]:text-primary [&_a]:underline-offset-2 hover:[&_a]:underline [&_strong]:text-foreground">
                  <MessageResponse isAnimating={isLast && status === "streaming"}>{a.body}</MessageResponse>
                  {a.pages.length > 0 && !(isLast && busy) && <SourcesBlock pages={a.pages.filter(p => !a.recommendations.some(r => r.page_id === p.page_id))} onOpenManual={onOpenManual} />}
                  {a.recommendations.length > 0 && !(isLast && busy) && <SourcesBlock pages={a.recommendations} onOpenManual={onOpenManual} label="Continue aprendendo" />}
                  {needsSupportHint(notFoundFlags, pos) && !(isLast && busy) && (
                    <div className="mt-3 whitespace-pre-line rounded-xl border border-primary/30 bg-primary/5 px-3 py-2 text-sm">
                      {SUPPORT_HINT}
                    </div>
                  )}
                  {!(isLast && busy) && a.body && <Feedback message={m} pages={a.pages} />}
                </MessageContent>
              </Message>
              </div>
            );
          })}

          {events.filter((e) => e.at === messages.length).map((e, k, arr) => (
            <ModuleChosen
              key={`ev-end-${k}`}
              module={e.module}
              suggestions={k === arr.length - 1 && module === e.module && !busy}
              onAsk={ask}
            />
          ))}
          {!module && (
            <>
              <p className="pt-1 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Escolha um módulo para começar
              </p>
              <div className="grid grid-cols-3 gap-2.5">
                {ASSISTANT_MODULES.map((m) => {
                  const Icon = MODULE_ICON[m.id];
                  const last = events[events.length - 1]?.module === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      disabled={busy}
                      onClick={() => chooseModule(m.id)}
                      className={cn(
                        "group flex flex-col items-center gap-2 rounded-2xl border bg-card px-2 py-4 text-sm font-semibold text-foreground transition-all duration-200",
                        "hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-[0_8px_24px_-12px_hsl(var(--primary)/0.45)] active:scale-[0.97] disabled:opacity-50",
                        last ? "border-primary bg-primary/5" : "border-border/70",
                      )}
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="h-5 w-5" />
                      </span>
                      {m.label}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {busy && (status === "submitted" || !parsed[messages.length - 1]?.body) && (
            <div className="flex w-fit items-center gap-2 rounded-2xl border border-border/60 bg-card px-3.5 py-2.5 shadow-sm animate-in fade-in-0">
              <span className="flex gap-1">{[0, 150, 300].map((d) => <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary" style={{ animationDelay: `${d}ms` }} />)}</span>
              <Shimmer className="text-sm">Consultando os materiais…</Shimmer>
            </div>
          )}
          {error && !busy && (
            <div role="alert" className="rounded-xl border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
              {friendlyError(error)}
            </div>
          )}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>

      <div ref={formRef} className="border-t border-border/60 bg-card px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-3 sm:px-4">
        <PromptInput
          onSubmit={({ text }) => ask(text)}
          className="rounded-2xl border-border/80 bg-card shadow-sm transition-shadow focus-within:border-primary/50 focus-within:ring-4 focus-within:ring-primary/10"
        >
          <PromptInputTextarea
            disabled={!module}
            maxLength={2000}
            placeholder={module ? "Digite sua dúvida aqui..." : "Escolha um módulo para começar..."}
            className="min-h-12 text-base sm:text-sm"
          />
          <PromptInputFooter className="justify-end pt-0">
            <PromptInputSubmit status={status} onStop={stop} disabled={!module} aria-label="Enviar dúvida" className="rounded-full transition-transform hover:scale-105 active:scale-95">
              {busy ? undefined : <ArrowUp className="h-4 w-4" />}
            </PromptInputSubmit>
          </PromptInputFooter>
        </PromptInput>
        <p className="mt-2 px-2 text-center text-[10.5px] leading-snug text-muted-foreground/80">
          Respostas geradas por IA com base nos manuais oficiais. Confira sempre o manual indicado e evite compartilhar dados pessoais.
        </p>
      </div>
    </section>
  );
}

function ModuleChosen({ module, suggestions, onAsk }: { module: AssistantModule; suggestions: boolean; onAsk: (q: string) => void }) {
  const label = moduleLabelOf(module);
  const list = MODULE_SUGGESTIONS[module];
  return (
    <>
      <Message from="user">
        <MessageContent className="flex items-center gap-1.5 rounded-2xl rounded-br-md bg-primary font-semibold text-primary-foreground shadow-sm">{(() => { const I = MODULE_ICON[module]; return <I className="h-4 w-4" />; })()}{label}</MessageContent>
      </Message>
      <div className="max-w-[88%] animate-in fade-in-0 rounded-2xl rounded-bl-md border border-border/60 bg-card px-4 py-3 text-sm leading-relaxed shadow-sm">
        Certo! Pode perguntar sobre o <strong>{label}</strong>.
      </div>
      {suggestions && list.length > 0 && (
        <div className="flex flex-col items-start gap-2">
          {list.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => onAsk(q)}
              className="rounded-full border border-border/70 bg-card px-3.5 py-1.5 text-left text-xs text-muted-foreground transition-all hover:border-primary/50 hover:bg-primary/5 hover:text-foreground"
            >
              {q}
            </button>
          ))}
        </div>
      )}
    </>
  );
}

function SourcesBlock({ pages, onOpenManual, label = "Veja no manual" }: { pages: CitedPage[]; onOpenManual?: (m: OpenedManual) => void; label?: string }) {
  if (!pages.length) return null;
  const guides = pages.flatMap((p) => p.orientations).filter((o, i, arr) => arr.findIndex((x) => x.path === o.path) === i);
  const chip = "inline-flex max-w-full items-center gap-1 rounded-md bg-primary/10 px-2 py-1 text-xs font-medium text-primary hover:bg-primary/15";
  return (
    <div className="mt-3 border-t pt-2">
      <p className="text-xs text-muted-foreground">{label}</p>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {guides.map((o) => (
          <Link key={o.path} to={`/nexti-na-pratica/${o.path}`} className={chip} title="Abrir no Nexti na Prática">
            <BookOpen className="h-3 w-3 shrink-0" /> <span className="truncate">{o.title}</span>
          </Link>
        ))}
        {pages.filter((p) => p.viewer_url && onOpenManual).map((p) => (
          <button
            key={p.page_id}
            type="button"
            onClick={() => onOpenManual!({ title: p.title, provider: p.provider, viewer_url: p.viewer_url!, url: p.url })}
            className={cn(chip, "text-left")}
            title="Abrir o manual aqui"
          >
            <FileText className="h-3 w-3 shrink-0" />
            <span className="truncate">{p.title}</span>
            {p.provider && <span className="shrink-0 font-normal opacity-70">· {PROVIDER_LABEL[p.provider] ?? p.provider}</span>}
          </button>
        ))}
        {pages.filter((p) => p.url && !(p.viewer_url && onOpenManual)).map((p) => (
          <a key={p.page_id} href={p.url!} target="_blank" rel="noreferrer" className={chip} title="Abrir em nova aba">
            <FileText className="h-3 w-3 shrink-0" />
            <span className="truncate">{p.title}</span>
            {p.provider && <span className="shrink-0 font-normal opacity-70">· {PROVIDER_LABEL[p.provider] ?? p.provider}</span>}
            <ExternalLink className="h-3 w-3 shrink-0 opacity-70" />
          </a>
        ))}
      </div>
    </div>
  );
}

function Feedback({ message, pages }: { message: UIMessage; pages: CitedPage[] }) {
  const [vote, setVote] = useState<boolean | null>(null);
  const [failed, setFailed] = useState(false);
  const send = async (helpful: boolean) => {
    setVote(helpful);
    setFailed(false);
    const { data } = await supabase.auth.getUser();
    const { error } = await supabase.from("ai_assistant_feedback").insert({
      helpful, user_id: data.user!.id, source_page_ids: pages.map((p) => p.page_id).slice(0, 10),
    });
    if (error) { setVote(null); setFailed(true); }
  };
  return (
    <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground" data-message={message.id}>
      {vote === null ? (
        <>
          <span>Esta resposta ajudou?</span>
          <Button variant="outline" size="xs" onClick={() => send(true)}><ThumbsUp className="h-3 w-3" /> Sim</Button>
          <Button variant="outline" size="xs" onClick={() => send(false)}><ThumbsDown className="h-3 w-3" /> Não</Button>
          {failed && <span className="text-destructive">Não foi possível registrar.</span>}
        </>
      ) : (
        <span>Obrigado pela avaliação!</span>
      )}
    </div>
  );
}
