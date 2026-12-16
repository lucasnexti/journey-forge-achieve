import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import PasswordChecklist from "@/components/auth/PasswordChecklist";
import LoginIllustration from "@/components/auth/LoginIllustration";
import nextiXSymbol from "@/assets/nexti-x-symbol.png.asset.json";
import nextiLogo from "@/assets/nexti-logo-white.png.asset.json";
import { CORPORATE_EMAIL_MESSAGE, isCorporateEmail } from "@/lib/corporateEmail";
import { isStrongPassword, PASSWORD_POLICY_MESSAGE } from "@/lib/passwordPolicy";
import { maskPhone, phoneDigits } from "@/lib/personalData";
import { cpfDigits, formatCpf, isValidCpf } from "@/lib/cpf";

async function readInvokeError(error: unknown, fallback: string): Promise<string> {
  const ctx = (error as { context?: Response })?.context;
  if (ctx) {
    try {
      const body = await ctx.json();
      if (typeof body?.error === "string" && body.error) return body.error;
    } catch { /* ignore */ }
  }
  return fallback;
}

const FirstAccessPage = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const invitationToken = params.get("token") ?? "";
  const initialEmail = (params.get("email") ?? "").trim().toLowerCase();

  const [step, setStep] = useState<"lookup" | "complete">("lookup");
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState(initialEmail);
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [telefone, setTelefone] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [cargo, setCargo] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const lookupEmail = useCallback(async (target: string) => {
    const clean = target.trim().toLowerCase();
    if (!clean || !clean.includes("@")) { toast.error("Informe um e-mail válido."); return; }
    if (!isCorporateEmail(clean)) { toast.error(CORPORATE_EMAIL_MESSAGE); return; }
    if (!/^[a-f0-9]{64}$/.test(invitationToken)) {
      setNotice("Abra o link individual enviado ao seu e-mail para concluir o cadastro. Apenas informar o e-mail não permite criar uma conta.");
      return;
    }
    setLoading(true);
    setNotice(null);
    const { data, error } = await supabase.functions.invoke("complete-preregistration", {
      body: { action: "lookup", email: clean, token: invitationToken },
    });
    setLoading(false);
    if (error) {
      toast.error(await readInvokeError(error, "Não foi possível consultar seu pré-cadastro agora."));
      return;
    }
    if (!data?.found) {
      setNotice(data?.message ?? "Não encontramos um pré-cadastro pendente para este e-mail.");
      return;
    }
    setEmail(clean);
    setNome(data.nome ?? "");
    setEmpresa(data.empresa ?? "");
    setCargo(data.cargo ?? "");
    setStep("complete");
  }, [invitationToken]);

  useEffect(() => {
    if (initialEmail && isCorporateEmail(initialEmail)) void lookupEmail(initialEmail);
  }, [initialEmail, lookupEmail]);

  const handleComplete = async (e: React.FormEvent) => {
    e.preventDefault();
    if (nome.trim().length < 2) { toast.error("Informe seu nome completo."); return; }
    if (!isValidCpf(cpf)) { toast.error("Informe um CPF válido."); return; }
    const digits = phoneDigits(telefone);
    if (!/^[1-9][0-9]([2-5][0-9]{7}|9[0-9]{8})$/.test(digits)) {
      toast.error("Informe um telefone fixo ou celular válido com DDD.");
      return;
    }
    if (empresa.trim().length < 2) { toast.error("Informe a empresa em que trabalha."); return; }
    if (!isStrongPassword(password)) { toast.error(PASSWORD_POLICY_MESSAGE); return; }
    if (password !== confirmPassword) { toast.error("As senhas não conferem."); return; }

    setLoading(true);
    const { error } = await supabase.functions.invoke("complete-preregistration", {
      body: {
        action: "complete",
        token: invitationToken,
        email,
        nome: nome.trim(),
        cpf: cpfDigits(cpf),
        telefone: digits,
        workplace_empresa: empresa.trim(),
        cargo: cargo.trim(),
        password,
      },
    });
    if (error) {
      toast.error(await readInvokeError(error, "Não foi possível concluir seu cadastro."));
      setLoading(false);
      return;
    }

    const { error: signInErr } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (signInErr) {
      toast.success("Cadastro concluído! Agora entre com seu e-mail e sua senha.");
      navigate("/auth");
      return;
    }
    toast.success("Cadastro concluído! Bem-vindo(a) à Nexti Academy.");
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-[45%] xl:w-[50%] bg-gradient-nexti relative flex-col justify-between p-10 overflow-hidden">
        <img src={nextiXSymbol.url} alt="" aria-hidden="true" className="pointer-events-none absolute left-[8%] top-[24%] w-[85%] max-w-[680px] select-none opacity-[0.14] brightness-0 invert" />
        <div className="relative z-10">
          <Link to="/auth" className="inline-flex items-center gap-2 text-primary-foreground/90 hover:text-primary-foreground hover:underline transition-colors text-base">
            <ArrowLeft className="h-4 w-4" /> Voltar ao login
          </Link>
          <div className="mt-8 flex items-end gap-3">
            <img src={nextiLogo.url} alt="Nexti — Simples. Eficiente. Justo." width={1889} height={725} className="h-auto w-40" />
            <span className="pb-2 font-display text-2xl font-bold text-primary-foreground">Academy</span>
          </div>
        </div>
        <div className="relative z-10 flex flex-1 flex-col justify-center gap-8 py-8">
          <LoginIllustration className="w-full max-w-[620px] text-primary-foreground" />
          <h2 className="whitespace-nowrap font-display text-[clamp(1.25rem,2.1vw,2.1rem)] font-bold leading-tight text-primary-foreground">
            Conhecimento para aplicar na sua rotina.
          </h2>
        </div>
        <p className="relative z-10 text-sm text-primary-foreground/80">
          © {new Date().getFullYear()} Nexti. Todos os direitos reservados.
        </p>
      </div>

      <div className="flex flex-1 flex-col bg-muted/30">
        <div className="flex items-center justify-between gap-3 p-4 lg:p-6">
          <Link to="/" className="flex items-center gap-2 lg:hidden">
            <img src={nextiLogo.url} alt="Nexti" width={1889} height={725} className="h-auto w-24 rounded bg-primary px-2 py-1.5" />
            <span className="font-display text-lg font-bold text-foreground">Academy</span>
          </Link>
          <div className="hidden lg:block" />
          <Link to="/auth" className="shrink-0 text-right text-sm text-foreground/80 hover:text-foreground">
            Já tem conta? <span className="font-semibold text-primary hover:underline">Entrar</span>
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center px-6 py-8">
          <div className="w-full max-w-md">
            <div className="mb-6 text-center">
              <h1 className="font-display text-3xl font-bold text-foreground">Primeiro acesso</h1>
              <p className="mt-2 text-base text-foreground/70">
                {step === "lookup"
                  ? "Informe seu e-mail corporativo para localizar seu pré-cadastro."
                  : "Complete seus dados e crie sua senha para acessar a Nexti Academy."}
              </p>
            </div>

            {step === "lookup" ? (
              <form onSubmit={(e) => { e.preventDefault(); void lookupEmail(email); }} className="space-y-5">
                <div className="space-y-1.5">
                  <Label htmlFor="first-access-email" className="text-base font-semibold">E-mail corporativo *</Label>
                  <Input id="first-access-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nome@suaempresa.com.br" required className="h-12 bg-background text-base" />
                </div>
                {notice && (
                  <div className="rounded-lg border border-border bg-background p-4 text-sm text-foreground/80 space-y-3">
                    <p>{notice}</p>
                    <div className="flex flex-wrap gap-3">
                      <Button type="button" variant="outline" size="sm" asChild><Link to="/auth">Ir para o login</Link></Button>
                      <Button type="button" variant="link" size="sm" asChild className="px-0"><Link to="/solicitar-acesso">Solicitar acesso</Link></Button>
                    </div>
                  </div>
                )}
                <Button type="submit" disabled={loading} className="w-full h-12 text-base font-semibold">
                  {loading ? "Consultando..." : "Continuar"}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleComplete} className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="fa-email">E-mail corporativo</Label>
                    <button type="button" onClick={() => { setStep("lookup"); setNotice(null); }} className="text-xs font-semibold text-primary hover:underline">Trocar e-mail</button>
                  </div>
                  <Input id="fa-email" value={email} disabled className="bg-muted/60" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="fa-nome">Nome completo *</Label>
                  <Input id="fa-nome" value={nome} onChange={(e) => setNome(e.target.value)} required maxLength={100} className="bg-background" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="fa-cpf">CPF *</Label>
                    <Input id="fa-cpf" inputMode="numeric" value={cpf} onChange={(e) => setCpf(formatCpf(e.target.value))} placeholder="000.000.000-00" required maxLength={14} className="bg-background" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="fa-phone">Telefone *</Label>
                    <Input id="fa-phone" type="tel" inputMode="tel" value={telefone} onChange={(e) => setTelefone(maskPhone(e.target.value))} placeholder="(11) 99999-9999" required maxLength={15} className="bg-background" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="fa-empresa">Empresa *</Label>
                    <Input id="fa-empresa" value={empresa} onChange={(e) => setEmpresa(e.target.value)} placeholder="Empresa em que trabalha" required maxLength={150} className="bg-background" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="fa-cargo">Cargo</Label>
                    <Input id="fa-cargo" value={cargo} onChange={(e) => setCargo(e.target.value)} placeholder="Seu cargo" maxLength={100} className="bg-background" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="fa-password">Crie sua senha *</Label>
                  <div className="relative">
                    <Input id="fa-password" type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Mínimo 8 caracteres" required minLength={8} className="bg-background pr-11" />
                    <button type="button" onClick={() => setShowPassword((v) => !v)} aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  <PasswordChecklist password={password} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="fa-confirm">Confirmar senha *</Label>
                  <Input id="fa-confirm" type={showPassword ? "text" : "password"} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Repita a senha" required className="bg-background" />
                </div>
                <Button type="submit" disabled={loading} className="w-full h-12 text-base font-semibold">
                  {loading ? "Concluindo cadastro..." : "Concluir cadastro e acessar"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FirstAccessPage;