import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useAccessRequestManager } from '@/hooks/useAccessRequestManager';
import MasterMfaGate from '@/components/auth/MasterMfaGate';
function PermissionGate({ children }: { children: React.ReactNode }) {
  const { user,loading } = useAuth();
  const manager=useAccessRequestManager();
  if(loading||manager.loading) return <p role="status" className="p-8">Verificando acesso…</p>;
  if(!user) return <Navigate to="/auth" replace/>;
  if(!manager.allowed) return <Navigate to="/dashboard" replace/>;
  return <>{children}</>;
}
export default function AccessRequestRoute({ children }: { children: React.ReactNode }) {
  return <MasterMfaGate><PermissionGate>{children}</PermissionGate></MasterMfaGate>;
}