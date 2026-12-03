import { isStrongPassword, PASSWORD_POLICY_MESSAGE } from "@/lib/passwordPolicy";
import PasswordChecklist from "@/components/auth/PasswordChecklist";
import { useState } from "react";
import { isCorporateEmail, CORPORATE_EMAIL_MESSAGE } from "@/lib/corporateEmail";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import LoginIllustration from "@/components/auth/LoginIllustration";
import nextiXSymbol from "@/assets/nexti-x-symbol.png.asset.json";
import nextiLogo from "@/assets/nexti-logo-white.png.asset.json";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { z } from "zod";

const AuthPage = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [recoveryNotice, setRecoveryNotice] = useState(false);
  const [recovering, setRecovering] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [cargo, setCargo] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      toast.error(error.message === "Invalid login credentials" ? "E-mail ou senha incorretos." : error.message);
    } else {
      toast.success("Login realizado com sucesso!");
      navigate("/dashboard");
    }
    setLoading(false);
  };

  const formatCpf = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 11);
    return digits
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  };

  const isValidCpf = (cpf: string) => {
    const digits = cpf.replace(/\D/g, "");
    if (digits.length !== 11 || /^(\d)\1{10}$/.test(digits)) return false;
    let sum = 0;
    for (let i = 0; i < 9; i++) sum += parseInt(digits[i]) * (10 - i);
    let rest = (sum * 10) % 11;
    if (rest === 10) rest = 0;
    if (rest !== parseInt(digits[9])) return false;
    sum = 0;
    for (let i = 0; i < 10; i++) sum += parseInt(digits[i]) * (11 - i);
    rest = (sum * 10) % 11;
    if (rest === 10) rest = 0;
    return rest === parseInt(digits[10]);
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome.trim()) { toast.error("Informe seu nome."); return; }
    if (!isCorporateEmail(email)) { toast.error(CORPORATE_EMAIL_MESSAGE); return; }
    const cpfDigits = cpf.replace(/\D/g, "");
    if (!cpfDigits || !isValidCpf(cpfDigits)) { toast.error("Informe um CPF válido."); return; }
    if (!isStrongPassword(password)) { toast.error(PASSWORD_POLICY_MESSAGE); return; }
    setLoading(true);

    // Check CPF uniqueness
    const { data: existing } = await supabase
      .from("profiles")
      .select("id")
      .eq("cpf", cpfDigits)
      .maybeSingle();
    if (existing) {
      toast.error("Este CPF já está cadastrado.");
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signUp({
      email, password,
      options: { data: { nome, cpf: cpfDigits, empresa, cargo }, emailRedirectTo: window.location.origin },
    });
    if (error) toast.error(/corporativo|database error saving/i.test(error.message) ? CORPORATE_EMAIL_MESSAGE : error.message);
    else toast.success("Conta criada! Verifique seu e-mail para confirmar.");
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel — branding */}
      <div className="hidden lg:flex lg:w-[45%] xl:w-[50%] bg-gradient-nexti relative flex-col justify-between p-10 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNCAxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNCAxNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30" />
        <img src={nextiXSymbol.url} alt="" aria-hidden="true" className="pointer-events-none absolute left-[8%] top-[24%] w-[85%] max-w-[680px] select-none opacity-[0.14] brightness-0 invert" />
        
        <div className="pointer-events-none absolute right-[18%] top-[11%] grid grid-cols-6 gap-4" aria-hidden="true">{Array.from({ length: 30 }).map((_, i) => <span key={i} className="h-0.5 w-0.5 rounded-full bg-primary-foreground/60" />)}</div>
        <div className="relative z-10">
          <Link to="/" className="inline-flex items-center gap-2 text-primary-foreground/90 hover:text-primary-foreground hover:underline transition-colors text-base">
            <ArrowLeft className="h-4 w-4" />
            Voltar ao site
          </Link>
          <div className="mt-8">
            <div className="flex items-end gap-3">
              <img src={nextiLogo.url} alt="Nexti — Simples. Eficiente. Justo." width={1889} height={725} className="h-auto w-40" />
              <span className="pb-2 font-display text-2xl font-bold text-primary-foreground">Academy</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex flex-1 flex-col justify-center gap-8 py-8">
          <LoginIllustration className="w-full max-w-[620px] text-primary-foreground" />
        <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="whitespace-nowrap font-display text-[clamp(1.25rem,2.1vw,2.1rem)] font-bold leading-tight text-primary-foreground">
          Conhecimento para aplicar na sua rotina.
        </motion.h2>
        </div>

        <p className="relative z-10 text-sm text-primary-foreground/80">
          © {new Date().getFullYear()} Nexti. Todos os direitos reservados.
        </p>
      </div>

      {/* Right panel — form */}
      <div className="flex flex-1 flex-col bg-muted/30">
        <div className="flex items-center justify-between p-4 lg:p-6">
          <Link to="/" className="flex items-center gap-2 lg:hidden">
            <img src={nextiLogo.url} alt="Nexti — Simples. Eficiente. Justo." width={1889} height={725} className="h-auto w-32 rounded bg-primary px-2 py-2" />
            <span className="font-display text-xl font-bold text-foreground">Academy</span>
          </Link>
          <div className="hidden lg:block" />
          {!isLogin && (
            <button
              onClick={() => setIsLogin(true)}
              className="text-sm text-foreground/80 hover:text-foreground transition-colors"
            >
              Já tem conta? <span className="font-semibold text-primary underline-offset-2 hover:underline">Entre</span>
            </button>
          )}
        </div>

        <div className="flex flex-1 items-center justify-center px-6 py-8">
          <motion.div
            key={isLogin ? "login" : "signup"}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-md"
          >
            <div className="mb-8 text-center">
              <h1 className="font-display text-3xl xl:text-4xl font-bold text-foreground">
                {isLogin ? "Acesse a Nexti Academy" : "Crie sua conta"}
              </h1>
              <p className="mt-3 text-lg font-medium text-foreground/70">
                {isLogin
                  ? "Entre com seu e-mail e sua senha."
                  : "Preencha seus dados para começar sua jornada."}
              </p>
            </div>

            <form onSubmit={isLogin ? handleLogin : handleSignup} className="space-y-5">
              {!isLogin && (
                <>
                  <div className="space-y-1.5">
                    <Label htmlFor="nome" className="text-sm font-medium">Nome completo *</Label>
                    <Input id="nome" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Seu nome completo" required />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="cpf" className="text-sm font-medium">CPF *</Label>
                    <Input id="cpf" value={cpf} onChange={(e) => setCpf(formatCpf(e.target.value))} placeholder="000.000.000-00" required maxLength={14} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="empresa" className="text-sm font-medium">Empresa</Label>
                      <Input id="empresa" value={empresa} onChange={(e) => setEmpresa(e.target.value)} placeholder="Nome da empresa" />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="cargo" className="text-sm font-medium">Cargo</Label>
                      <Input id="cargo" value={cargo} onChange={(e) => setCargo(e.target.value)} placeholder="Seu cargo" />
                    </div>
                  </div>
                </>
              )}

              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-base font-semibold">E-mail *</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={isLogin ? "Digite seu e-mail" : "seu@email.com"} required className="h-12 bg-background text-base md:text-base" />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="password" className="text-base font-semibold">Senha *</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={isLogin ? "Digite sua senha" : "Mínimo 8 caracteres"}
                    required
                    minLength={isLogin ? undefined : 8}
                    className="h-12 bg-background pr-11 text-base md:text-base"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
{!isLogin && <PasswordChecklist password={password} />}
              </div>

              {isLogin && (
                <button
                  type="button"
                  onClick={async () => {
                    const parsed = z.string().trim().email().max(255).safeParse(email);
                    if (!parsed.success) { toast.error("Informe um e-mail válido primeiro."); return; }
                    if (recovering) return;
                    setRecovering(true);
                    const { error } = await supabase.auth.resetPasswordForEmail(parsed.data, {
                      redirectTo: `${window.location.origin}/reset-password`,
                    });
                    if (error) toast.error(error.message);
                    else setRecoveryNotice(true);
                    setRecovering(false);
                  }}
                  disabled={recovering}
                  className="w-full text-right text-base font-semibold text-primary underline-offset-2 hover:underline"
                >
                  Esqueci minha senha
                </button>
              )}

              <Button type="submit" disabled={loading} className="w-full h-12 bg-primary text-lg text-primary-foreground hover:bg-primary/90 font-semibold">
                {loading ? "Aguarde..." : isLogin ? "Entrar" : "Criar Conta"}
              </Button>
            </form>

            {isLogin && (
              <div className="mx-auto mt-6 max-w-xs text-center text-base text-foreground/75"><p>
                Primeiro acesso? Confira o convite enviado ao seu e-mail.
              </p><Button variant="link" asChild className="mt-2"><Link to="/solicitar-acesso">Solicitar acesso</Link></Button></div>
            )}

            <p className="mt-10 flex items-center justify-center gap-5 text-base text-foreground/70">
              <span className="underline underline-offset-4">Termos de uso</span>
              <span aria-hidden="true">|</span>
              <span className="underline underline-offset-4">Política de privacidade</span>
            </p>
          </motion.div>
        </div>
      </div>
      <Dialog open={recoveryNotice} onOpenChange={setRecoveryNotice}><DialogContent><DialogHeader><DialogTitle>Recuperação de senha</DialogTitle><DialogDescription>Se este e-mail possui cadastro, você receberá um link para recuperar sua senha. Caso ainda não tenha acesso à Nexti Academy, solicite a aprovação da equipe responsável.</DialogDescription></DialogHeader><Button asChild><Link to={`/solicitar-acesso?email=${encodeURIComponent(email.trim().slice(0,255))}`}>Solicitar acesso</Link></Button><Button variant="outline" onClick={()=>setRecoveryNotice(false)}>Voltar ao login</Button></DialogContent></Dialog>
    </div>
  );
};

export default AuthPage;
