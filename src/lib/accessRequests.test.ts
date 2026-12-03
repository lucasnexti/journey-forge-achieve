import { describe,it,expect } from 'vitest';
import { accessRequestSchema } from './accessRequests';
const valid={full_name:'Pessoa de teste',email:'pessoa@nexti.com',workplace:'Nexti',phone:'(11) 99999-9999',courses:['9270dc5e-6997-491a-ba01-8c6c5fd85866']};
describe('Solicitação de acesso',()=>{
 it('exige nome completo',()=>expect(accessRequestSchema.safeParse({...valid,full_name:''}).success).toBe(false));
 it('exige e-mail corporativo',()=>expect(accessRequestSchema.safeParse({...valid,email:'pessoa@gmail.com'}).success).toBe(false));
 it('exige empresa',()=>expect(accessRequestSchema.safeParse({...valid,workplace:''}).success).toBe(false));
 it('exige telefone com DDD',()=>expect(accessRequestSchema.safeParse({...valid,phone:'999999999'}).success).toBe(false));
 it('exige pelo menos um curso',()=>expect(accessRequestSchema.safeParse({...valid,courses:[]}).success).toBe(false));
 it('permite escolher vários cursos',()=>expect(accessRequestSchema.parse({...valid,courses:[...valid.courses,'58079e1d-59ae-46d0-ad0b-13d4861b6e44']}).courses).toHaveLength(2));
 it('não aceita cursos duplicados',()=>expect(accessRequestSchema.safeParse({...valid,courses:[...valid.courses,...valid.courses]}).success).toBe(false));
 it('não aceita mais que os 18 cursos',()=>expect(accessRequestSchema.safeParse({...valid,courses:Array.from({length:19},(_,i)=>`00000000-0000-4000-8000-${String(i).padStart(12,'0')}`)}).success).toBe(false));
});
