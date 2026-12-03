import { z } from 'zod';
import { isCorporateEmail, CORPORATE_EMAIL_MESSAGE } from './corporateEmail';
import { supabase } from '@/integrations/supabase/client';

export const accessRequestSchema = z.object({
  full_name: z.string().trim().min(2, 'Informe o nome completo.').max(100),
  email: z.string().trim().toLowerCase().email('Informe um e-mail válido.').max(255).refine(isCorporateEmail, CORPORATE_EMAIL_MESSAGE),
  workplace: z.string().trim().min(2, 'Informe a empresa.').max(150),
  phone: z.string().transform(v => v.replace(/\D/g, '')).pipe(z.string().regex(/^\d{10,11}$/, 'Informe o telefone com DDD.')),
  courses: z.array(z.string().uuid()).min(1, 'Selecione pelo menos um curso.').max(18).refine(v => new Set(v).size === v.length, 'Não repita cursos.'),
});
export const requestStatuses: Record<string,string> = { pending: 'Pendente', processing: 'Em aprovação', approved: 'Aprovada', rejected: 'Recusada' };
export async function accessRequestCall(body: Record<string,unknown>) {
  const { data,error } = await supabase.functions.invoke('access-request', { body });
  if (error) {
    let message = 'Não foi possível concluir. Tente novamente.';
    if (error.context instanceof Response) { const detail = await error.context.json().catch(() => null); if (detail?.error) message = detail.error; }
    throw new Error(message);
  }
  if (data?.error) throw new Error(data.error);
  return data;
}
export function phoneMask(value: string) {
  return value.replace(/\D/g,'').slice(0,11).replace(/^(\d{2})(\d)/,'($1) $2').replace(/(\d{4,5})(\d{4})$/,'$1-$2');
}
