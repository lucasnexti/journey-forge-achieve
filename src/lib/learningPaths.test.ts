import { describe, it, expect } from 'vitest';
import { validatePath } from './learningPaths';
describe('validatePath', () => {
  it('permite salvar trilha sem cursos', () => {
    for (const status of ['draft','published']) expect(validatePath({ name:'T', description:'D', status, categories:['Cursos'], courses:[] })).toEqual({});
  });
  it('continua exigindo nome', () => {
    expect(validatePath({ name:'', description:'D', status:'draft', categories:['Cursos'], courses:[] }).name).toBeTruthy();
  });
});
