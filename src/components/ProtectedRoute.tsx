import { Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import MasterMfaGate from "@/components/auth/MasterMfaGate";
import { usePresenceHeartbeat } from "@/hooks/usePresenceHeartbeat";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading, signOut } = useAuth();
  const approval = useQuery({queryKey:["application-approval",user?.id],enabled:!!user,queryFn:async()=>{
    if(!user)return null;
    const {data,error}=await supabase.from("profiles").select("application_access_status").eq("user_id",user.id).single();
    if(error)throw error;
    return data.application_access_status;
  }});
  usePresenceHeartbeat();

  if (loading || (user && approval.isLoading)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  if(approval.isError) return <div className="p-8 space-y-4"><p role="alert">Não foi possível verificar seu acesso.</p><Button onClick={()=>approval.refetch()}>Tentar novamente</Button></div>;
  if(approval.data !== 'approved') return <div className="min-h-screen flex flex-col items-center justify-center gap-5 px-6 text-center bg-background"><h1 className="text-2xl font-bold">Acesso pendente de aprovação</h1><p>Seu acesso depende da aprovação da equipe responsável.</p><Button variant="outline" onClick={()=>signOut()}>Voltar ao login</Button></div>;
  return <MasterMfaGate>{children}</MasterMfaGate>;
};

export default ProtectedRoute;
