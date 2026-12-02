import { isStrongPassword, PASSWORD_POLICY_MESSAGE } from "@/lib/passwordPolicy";
import PasswordChecklist from "@/components/auth/PasswordChecklist";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Eye, EyeOff, KeyRound, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [status, setStatus] = useState<"checking" | "ready" | "invalid">("checking");
  const [linkError, setLinkError] = useState<string | null>(null);
  const [isInvite, setIsInvite] = useState(false);

  useEffect(() => {
    const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const searchParams = new URLSearchParams(window.location.search);
    const storedType = sessionStorage.getItem("nexti_auth_link_type");
    const storedError = sessionStorage.getItem("nexti_auth_link_error");
    const type = hashParams.get("type") || searchParams.get("type") || storedType;
    const errCode = hashParams.get("error_code") || searchParams.get("error_code") || storedError;
    const invite = type === "invite";
    setIsInvite(invite);

    if (errCode) {
      sessionStorage.removeItem("nexti_auth_link_error");
      setLinkError(
        invite
          ? "Este link de ativação expirou ou já foi utilizado. Peça ao administrador da plataforma um novo convite."
          : errCode === "otp_expired"
            ? "Este link de recuperação de senha expirou ou já foi utilizado. Solicite um novo link pela opção “Esqueci minha senha”."
            : "Não foi possível validar este link de recuperação de senha. Solicite um novo link pela opção “Esqueci minha senha”."
      );
      setStatus("invalid");
      return;
    }

    let settled = false;
    const markReady = () => { if (!settled) { settled = true; setStatus("ready"); } };
    const markInvalid = () => {
      if (settled) return;
      settled = true;
      setLinkError(invite
        ? "Não foi possível validar este link de ativação. Peça ao administrador da plataforma um novo convite."
        : "Não foi possível validar este link de recuperação de senha. Ele pode ter expirado ou já ter sido utilizado. Solicite um novo link pela opção “Esqueci minha senha”.");
      setStatus("invalid");
    };

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY" && session) markReady();
      else if (event === "SIGNED_IN" && session && (type === "recovery" || type === "invite")) markReady();
    });

    // Wait for the auth client to finish processing the link before deciding.
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session && (type === "recovery" || type === "invite")) markReady();
      else if (!type) markInvalid();
    });
    const timer = window.setTimeout(markInvalid, 8000);

    return () => { subscription.unsubscribe(); window.clearTimeout(timer); };
  }, []);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isStrongPassword(password)) {
      toast.error(PASSWORD_POLICY_MESSAGE);
      return;
    }
    if (password !== confirmPassword) {
      toast.error("As senhas não coincidem.");
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      toast.error(error.message);
    } else {
      sessionStorage.removeItem("nexti_auth_link_type");
      setSuccess(true);
      if (isInvite) {
        toast.success("Senha criada com sucesso!");
        setTimeout(() => navigate("/dashboard"), 2000);
      } else {
        toast.success("Senha alterada com sucesso! Entre com sua nova senha.");
        await supabase.auth.signOut();
        setTimeout(() => navigate("/auth"), 2500);
      }
    }
    setLoading(false);
  };

  if (status === "checking") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="text-center space-y-3">
          <KeyRound className="h-12 w-12 text-primary mx-auto animate-pulse" />
          <p className="text-sm text-muted-foreground">Validando seu link...</p>
        </div>
      </div>
    );
  }

  if (status === "invalid") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="text-center space-y-4">
          <KeyRound className="h-12 w-12 text-muted-foreground mx-auto" />
          <h1 className="font-display text-xl font-bold text-foreground">{isInvite ? "Link de ativação inválido" : "Link de recuperação inválido ou expirado"}</h1>
          <p className="text-sm text-muted-foreground max-w-sm mx-auto">{linkError}</p>
          <div className="flex flex-col sm:flex-row gap-2 justify-center">
            {!isInvite && <Button onClick={() => navigate("/auth")}>Solicitar novo link</Button>}
            <Button onClick={() => navigate("/auth")} variant="outline">Voltar ao login</Button>
          </div>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center space-y-4">
          <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto" />
          <h1 className="font-display text-xl font-bold text-foreground">{isInvite ? "Senha criada!" : "Senha alterada com sucesso!"}</h1>
          <p className="text-sm text-muted-foreground">{isInvite ? "Redirecionando..." : "Entre com sua nova senha."}</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm"
      >
        <div className="card-surface p-6 sm:p-8">
          <div className="text-center mb-6">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-3">
              <KeyRound className="h-6 w-6 text-primary" />
            </div>
            <h1 className="font-display text-xl font-bold text-foreground">{isInvite ? "Crie sua senha" : "Crie sua nova senha"}</h1>
            <p className="mt-1 text-sm text-muted-foreground">Siga as regras abaixo para criar uma senha segura.</p>
          </div>

          <form onSubmit={handleReset} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="new-password" className="text-sm font-medium">Nova senha *</Label>
              <div className="relative">
                <Input
                  id="new-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mínimo 8 caracteres"
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
<PasswordChecklist password={password} />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="confirm-password" className="text-sm font-medium">Confirme sua nova senha *</Label>
              <Input
                id="confirm-password"
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repita a nova senha"
                required
                minLength={8}
              />
            </div>

            <Button type="submit" disabled={loading} className="w-full h-11 bg-gradient-nexti text-primary-foreground hover:opacity-90 font-semibold">
              {loading ? "Salvando..." : isInvite ? "Criar senha e acessar" : "Salvar nova senha"}
            </Button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default ResetPasswordPage;
