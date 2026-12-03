import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, CheckCircle2, Send } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { accessRequestSchema, accessRequestCall, phoneMask } from '@/lib/accessRequests';
import logo from '@/assets/logo-nexti-laranja-original.png.asset.json';

export default function AccessRequestPage() {
  const [params]=useSearchParams();
  const [form,setForm]=useState({full_name:'',email:params.get('email')?.slice(0,255)||'',workplace:'',phone:''});
  const [courses,setCourses]=useState<string[]>([]);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const [done,setDone]=useState(false);
  const catalog=useQuery({queryKey:['access-request-catalog'],queryFn:async()=>{
    const {data,error}=await supabase.from('access_request_catalog').select('*').order('position');
    if(error) throw error;
    return data;
  }});
  async function submit(e:React.FormEvent) {
    e.preventDefault();setError('');
    const parsed=accessRequestSchema.safeParse({...form,courses});
    if(!parsed.success){setError(parsed.error.issues[0]?.message||'Confira os campos.');return;}
    setBusy(true);
    try {await accessRequestCall({action:'submit',data:parsed.data});setDone(true);}
    catch(e){setError(e instanceof Error?e.message:'Não foi possível enviar.');}
    finally{setBusy(false);}
  }
  return <div className="min-h-screen bg-background text-foreground">
    <header className="border-b border-border"><div className="mx-auto max-w-4xl px-6 py-5 flex flex-wrap items-center justify-between gap-4"><Link to="/"><img src={logo.url} alt="Nexti Academy" className="w-36 h-auto"/></Link><Button variant="ghost" asChild><Link to="/auth"><ArrowLeft className="h-4 w-4"/>Voltar ao login</Link></Button></div></header>
    <main className="mx-auto max-w-4xl px-6 py-10">
      {done?<section className="space-y-5 py-12 max-w-xl"><CheckCircle2 className="h-12 w-12 text-primary"/><h1 className="text-3xl font-display font-bold">Solicitação recebida</h1><p>O acesso à Nexti Academy e aos cursos depende da aprovação da equipe responsável.</p><p className="text-muted-foreground">Se você já possui cadastro, entre com seu e-mail ou recupere sua senha. Se já enviou uma solicitação, aguarde a análise existente.</p><Button asChild><Link to="/auth">Voltar ao login</Link></Button></section>:<>
      <h1 className="text-3xl font-display font-bold">Solicitar acesso</h1><p className="mt-3 text-muted-foreground">Jornada de Aprendizagem</p>
      <form onSubmit={submit} className="mt-8 space-y-8">
        <div className="grid md:grid-cols-2 gap-5">{([{key:'full_name',label:'Nome completo',max:100,type:'text'},{key:'email',label:'E-mail corporativo',max:255,type:'email'},{key:'workplace',label:'Empresa em que trabalha',max:150,type:'text'},{key:'phone',label:'Telefone com DDD',max:16,type:'tel'}] as const).map(field=><div key={field.key} className="space-y-2"><Label htmlFor={field.key}>{field.label} *</Label><Input id={field.key} type={field.type} required maxLength={field.max} value={form[field.key]} onChange={e=>setForm({...form,[field.key]:field.key==='phone'?phoneMask(e.target.value):e.target.value})}/></div>)}</div>
        <fieldset><legend className="font-semibold text-lg mb-4">Cursos de interesse *</legend>
          {catalog.isLoading?<p role="status">Carregando cursos…</p>:catalog.isError?<div role="alert">Não foi possível carregar os cursos. <Button variant="outline" type="button" onClick={()=>catalog.refetch()}>Tentar novamente</Button></div>:<div className="grid md:grid-cols-2 gap-x-8 gap-y-4">{catalog.data?.map(course=><label key={course.track_id} className="flex items-start gap-3 cursor-pointer"><Checkbox className="mt-0.5 shrink-0" checked={courses.includes(course.track_id)} onCheckedChange={checked=>setCourses(prev=>checked?[...prev,course.track_id]:prev.filter(id=>id!==course.track_id))}/><span className="text-sm leading-6">{course.title}</span></label>)}</div>}
        </fieldset>
        {error&&<p role="alert" className="text-destructive">{error}</p>}
        <p className="text-sm text-muted-foreground">Enviar a solicitação não libera automaticamente seu acesso.</p>
        <Button type="submit" disabled={busy||!catalog.data?.length}><Send className="h-4 w-4"/>{busy?'Enviando…':'Enviar solicitação'}</Button>
      </form></>}
    </main>
  </div>;
}