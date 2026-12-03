import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
export function useAccessRequestManager() {
  const { user } = useAuth();
  const query = useQuery({ queryKey: ['access-request-manager',user?.id], staleTime:0, enabled: !!user, queryFn: async () => {
    const { data,error } = await supabase.rpc('access_request_manager');
    if(error) throw error;
    return data === true;
  }});
  return { allowed:query.data === true, loading: !!user && query.isLoading };
}
