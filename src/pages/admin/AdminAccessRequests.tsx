import { useState } from 'react';
import { useQuery,useQueryClient } from '@tanstack/react-query';
import { Check, X, RefreshCw, UserCheck } from 'lucide-react';
import { toast } from 'sonner';
import AdminLayout from '@/components/admin/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Dialog,DialogContent,DialogHeader,DialogTitle,DialogDescription } from '@/components/ui/dialog';
import { Tabs,TabsList,TabsTrigger,TabsContent } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { supabase } from '@/integrations/supabase/client';
import type { Tables } from '@/integrations/supabase/types';
import { accessRequestCall,requestStatuses } from '@/lib/accessRequests';
type Request=Tables<'access_requests'>;
type Options={users:{id:string;name:string;email:string}[];courses:{id:string;title:string;restricted:boolean}[];named_approver:boolean};
export default function AdminAccessRequests() {
  const client=useQueryClient();
  const [search,setSearch]=useState('');const [status,setStatus]=useState('pending');
  const [review,setReview]=useState<Request|null>(null);const [selected,setSelected]=useState<string[]>([]);const [note,setNote]=useState('');const [busy,setBusy]=useState(false);
  const [learner,setLearner]=useState('');const [release,setRelease]=useState<string[]>([]);const [courseSearch,setCourseSearch]=useState('');
  const query=useQuery({queryKey:['access-requests'],queryFn:async()=>{
    const [requests,catalog,jobs]=await Promise.all([supabase.from('access_requests').select('*').order('created_at',{ascending:false}),supabase.from('access_request_catalog').select('*').order('position'),supabase.from('access_request_email_jobs').select('request_id,status')]);
    if(requests.error)throw requests.error;if(catalog.error)throw catalog.error;if(jobs.error)throw jobs.error;
    return {requests:requests.data,catalog:catalog.data,jobs:jobs.data};
  }});
  const options=useQuery({queryKey:['access-release-options'],queryFn:async()=>{const {data,error}=await supabase.rpc('access_release_options');if(error)throw error;return data as unknown as Options;}});
  const rows=query.data?.requests.filter(r=>(status==='all'||r.status===status)&&(r.full_name+' '+r.email+' '+r.workplace).toLowerCase().includes(search.toLowerCase()))||[];
  const title=(id:string)=>query.data?.catalog.find(c=>c.track_id===id)?.title||'Curso indisponível';
  async function decide(decision:'approve'|'reject') {
    if(!review)return;setBusy(true);
    try {await accessRequestCall({action:'review',id:review.id,decision,courses:selected,note});toast.success(decision==='approve'?'Acesso aprovado e cursos liberados.':'Solicitação recusada.');setReview(null);}
    catch(e){toast.error(e instanceof Error?e.message:'Não foi possível analisar.');}
    finally{setBusy(false);await client.invalidateQueries({queryKey:['access-requests']});await client.invalidateQueries({queryKey:['access-release-options']});}
  }
  async function grant() {
    setBusy(true);try {const {error}=await supabase.rpc('release_access_courses',{_user:learner,_courses:release});if(error)throw error;toast.success('Cursos liberados.');setRelease([]);}catch(e){toast.error(e instanceof Error?e.message:'Não foi possível liberar cursos.');}finally{setBusy(false);}
  }
  return <AdminLayout><section className="space-y-6"><header className="flex flex-wrap justify-between gap-3"><h1 className="font-display text-2xl font-bold">Solicitações de acesso</h1><Button variant="outline" size="icon" title="Atualizar solicitações" onClick={()=>query.refetch()}><RefreshCw className="h-4 w-4"/></Button></header>
    {query.data?.jobs.some(j=>j.status==='blocked_config')&&<p role="status" className="border-l-4 border-primary bg-primary/5 p-4 text-sm">Lembretes por e-mail aguardam a configuração do domínio de envio. Nenhum lembrete foi enviado.</p>}
    <Tabs defaultValue="requests"><TabsList className="max-w-full"><TabsTrigger value="requests">Solicitações</TabsTrigger><TabsTrigger value="release">Liberar cursos</TabsTrigger></TabsList>
      <TabsContent value="requests" className="space-y-5 pt-4"><div className="flex flex-wrap gap-3"><Input aria-label="Buscar solicitações" placeholder="Nome, e-mail ou empresa" value={search} onChange={e=>setSearch(e.target.value)} className="flex-1 min-w-40"/><select aria-label="Status da solicitação" className="rounded-md border border-input bg-background p-2" value={status} onChange={e=>setStatus(e.target.value)}><option value="all">Todos os status</option>{Object.entries(requestStatuses).map(([key,label])=><option value={key} key={key}>{label}</option>)}</select></div>
        {query.isLoading?<p role="status">Carregando solicitações…</p>:query.isError?<p role="alert">Não foi possível carregar as solicitações.</p>:!rows.length?<p className="py-8 text-muted-foreground">Nenhuma solicitação encontrada.</p>:rows.map(r=><article className="border border-border rounded-lg p-5 space-y-3 bg-card" key={r.id}><div className="flex flex-wrap justify-between gap-3"><div className="min-w-0"><h2 className="font-semibold break-words">{r.full_name}</h2><p className="text-sm text-muted-foreground break-all">{r.email}</p></div><Badge variant="secondary">{requestStatuses[r.status]||r.status}</Badge></div><p className="text-sm break-words">{r.workplace} · {r.phone}</p><p className="text-sm text-muted-foreground">{r.requested_courses.length} cursos solicitados · {new Date(r.created_at).toLocaleDateString('pt-BR')}</p>{r.last_error&&<p role="alert" className="text-sm text-destructive">{r.last_error}</p>}<Button variant="outline" onClick={()=>{setReview(r);setSelected(r.requested_courses);setNote(r.review_note||'');}}>{r.status==='approved'||r.status==='rejected'?'Ver detalhes':'Analisar solicitação'}</Button></article>)}
      </TabsContent>
      <TabsContent value="release" className="space-y-5 pt-4">
        {options.isLoading?<p>Carregando usuários e cursos…</p>:options.isError?<p role="alert">Não foi possível consultar os cursos para liberação.</p>:<><div className="space-y-2"><Label htmlFor="release-user">Usuário cadastrado</Label><select id="release-user" className="w-full rounded-md border border-input bg-background p-3" value={learner} onChange={e=>setLearner(e.target.value)}><option value="">Selecione o usuário</option>{options.data?.users.map(u=><option value={u.id} key={u.id}>{u.name} — {u.email}</option>)}</select></div><Input placeholder="Buscar curso" aria-label="Buscar curso para liberar" value={courseSearch} onChange={e=>setCourseSearch(e.target.value)}/><div className="grid md:grid-cols-2 gap-4">{options.data?.courses.filter(c=>c.title.toLowerCase().includes(courseSearch.toLowerCase())).map(c=><label key={c.id} className="flex gap-3 items-start"><Checkbox checked={release.includes(c.id)} onCheckedChange={checked=>setRelease(prev=>checked?[...prev,c.id]:prev.filter(id=>id!==c.id))}/><span className="text-sm">{c.title}{c.restricted&&<span className="block text-xs text-muted-foreground">Liberação restrita aos responsáveis</span>}</span></label>)}</div><Button disabled={busy||!learner||!release.length} onClick={grant}><UserCheck className="h-4 w-4"/>Liberar cursos selecionados</Button></>}
      </TabsContent>
    </Tabs>
    {review&&<Dialog open onOpenChange={v=>!v&&!busy&&setReview(null)}><DialogContent className="max-w-2xl max-h-[90dvh] overflow-y-auto"><DialogHeader><DialogTitle>{review.full_name}</DialogTitle><DialogDescription className="break-all">{review.email} · {review.workplace}</DialogDescription></DialogHeader><fieldset className="space-y-3"><legend className="font-semibold mb-3">Cursos solicitados</legend>{review.requested_courses.map(id=><label key={id} className="flex gap-3 items-start"><Checkbox disabled={busy||!['pending','processing'].includes(review.status)} checked={selected.includes(id)} onCheckedChange={checked=>setSelected(prev=>checked?[...prev,id]:prev.filter(x=>x!==id))}/><span className="text-sm">{title(id)}</span></label>)}</fieldset><Label htmlFor="review-note">Observação</Label><Textarea id="review-note" maxLength={1000} value={note} disabled={busy||!['pending','processing'].includes(review.status)} onChange={e=>setNote(e.target.value)}/>{['pending','processing'].includes(review.status)&&<div className="flex flex-wrap gap-3"><Button disabled={busy||!selected.length} onClick={()=>decide('approve')}><Check className="h-4 w-4"/>{busy?'Aguarde…':'Aprovar selecionados'}</Button><Button variant="outline" disabled={busy} onClick={()=>decide('reject')}><X className="h-4 w-4"/>Recusar</Button></div>}</DialogContent></Dialog>}
  </section></AdminLayout>;
}