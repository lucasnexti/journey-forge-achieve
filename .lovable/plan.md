# Integração de Pré-Cadastro e Tela `/primeiroacesso`

## Visão geral

Permitir que outro projeto Lovable envie o pré-cadastro inicial de um colaborador (nome e e-mail corporativo, com empresa e cargo opcionais) para a Nexti Academy e que o colaborador conclua seu cadastro em um link dedicado (`/primeiroacesso`), entrando automaticamente com acesso aos cursos padrão da **Jornada de Aprendizagem**.

```text
[Outro Projeto Lovable]
        |
        v  POST com chave de integracao (x-api-key)
[Endpoint: pre-register-collaborator]
        |
        v  Valida e-mail corporativo e grava pre-cadastro pendente
[Banco de dados: pre-cadastros]
        |
        v  Colaborador recebe link /primeiroacesso (ou /primeiroacesso?email=...)
[Pagina publica: /primeiroacesso]
        |
        |-- 1. Informa e-mail -> localiza pre-cadastro e traz nome
        |-- 2. Preenche CPF, telefone, empresa, cargo e senha forte
        v
[Conta criada e aprovada -> Jornada de Aprendizagem liberada -> entra no /dashboard]
```

## O que será entregue

### 1. Endpoint de pré-cadastro para o outro projeto
- Nova função de backend `pre-register-collaborator` protegida por chave secreta compartilhada (`PREREGISTER_API_KEY`, enviada no cabeçalho `x-api-key`).
- Aceita `nome` e `email` obrigatórios, além de `empresa` e `cargo` opcionais.
- Valida e-mail corporativo (bloqueia provedores pessoais como Gmail, Hotmail, Outlook e Yahoo, seguindo a mesma regra atual da plataforma).
- Se o colaborador já possuir conta ativa na Nexti Academy, retorna resposta clara informando que o cadastro já existe (sem duplicar ou alterar a conta atual).
- Se já houver um pré-cadastro pendente para o mesmo e-mail, atualiza os dados enviados de forma idempotente.
- Retorna na resposta o status do pré-cadastro e o link direto de conclusão (`/primeiroacesso?email=...`) para facilitar o envio por e-mail pelo outro sistema.

### 2. Página dedicada `/primeiroacesso`
- Rota pública `/primeiroacesso` no visual oficial da Nexti Academy (mesma identidade da tela de login), mantendo todas as rotas internas protegidas por autenticação.
- Suporta pré-preenchimento opcional via endereço `/primeiroacesso?email=colaborador@empresa.com.br`.
- **Etapa 1 — Identificação por e-mail**: o colaborador informa (ou confirma) seu e-mail corporativo para localizar o pré-cadastro pendente.
  - Se o e-mail já tiver conta concluída ou não tiver pré-cadastro pendente, orienta a usar a tela de login ou a solicitação de acesso, sem expor dados de contas existentes.
- **Etapa 2 — Conclusão do cadastro**: exibe e-mail travado e nome pré-preenchido, solicitando os demais dados obrigatórios da Nexti Academy:
  - **CPF** (máscara `000.000.000-00`, validação de dígitos verificadores e verificação de unicidade);
  - **Telefone** (máscara brasileira com DDD, fixo ou celular);
  - **Empresa em que trabalha** (obrigatória, pré-preenchida se recebida na integração);
  - **Cargo** (opcional, pré-preenchido se recebido na integração);
  - **Senha forte** e confirmação (mínimo 8 caracteres, maiúscula, minúscula, número e caractere especial).
- Ao concluir, o sistema cria a conta, libera o acesso automaticamente, autentica o colaborador e redireciona direto para `/dashboard`.

### 3. Regras de acesso e cursos iniciais
- A conta criada via `/primeiroacesso` já nasce **aprovada** (`approved`), sem passar pela fila manual de aprovação.
- Libera automaticamente apenas os cursos padrão ativos e **não restritos** da **Jornada de Aprendizagem** (os mesmos elegíveis do catálogo público de solicitação de acesso).
- Cursos restritos (LMA, Integração e Desenvolvimento e T&D) continuam protegidos no servidor e nunca são liberados automaticamente por esse fluxo.
- Contas existentes, solicitações de acesso anteriores e permissões de administradores/Master permanecem inalteradas.

## Detalhes técnicos

### Banco de dados (nova migração)
- Nova tabela `public.collaborator_preregistrations`:
  - Campos: `id`, `email` (único em minúsculas), `nome`, `empresa`, `cargo`, `status` (`pending` | `completed`), `source_system`, `completed_user_id`, `created_at`, `updated_at`, `completed_at`.
  - RLS ativada, `GRANT` restrito a `service_role` (nenhum acesso direto anônimo ou autenticado pelo navegador).
- Função `SECURITY DEFINER` `public.finalize_collaborator_preregistration(...)` (executável apenas por `service_role`):
  - Valida que o pré-cadastro está pendente e que o CPF ainda não está em uso em `public.profiles`;
  - Atualiza o perfil (`nome`, `cpf`, `telefone`, `workplace_empresa`, `cargo`, `application_access_status = 'approved'`, `is_active = true`);
  - Garante papel `user` em `public.user_roles` e vínculo como `member` no ambiente padrão (`public.default_company_id()`);
  - Concede explicitamente os cursos ativos e não restritos de `public.access_request_catalog` (filtrados por `public.access_request_course_available(track_id)`) em `public.access_course_grants` e `public.enrollments`;
  - Marca o pré-cadastro como `completed` com `completed_user_id` e `completed_at`.
- Atualização pontual em `public.learning_course_access(_track, _user)` para que contas originadas em `collaborator_preregistrations` sigam o mesmo modelo de concessão explícita (`access_course_grants`) das contas de solicitação de acesso, evitando exposição de cursos fora da Jornada de Aprendizagem.

### Funções de backend
- `supabase/functions/pre-register-collaborator/index.ts`:
  - Validação por Zod, autenticação por `x-api-key` comparada em tempo constante com `PREREGISTER_API_KEY`, checagem de `is_corporate_email`, verificação de conta já existente e gravação idempotente.
- `supabase/functions/complete-preregistration/index.ts`:
  - `action: "lookup"`: rate limit por IP + consulta segura de pré-cadastro pendente (retorna apenas dados mínimos necessários para a tela).
  - `action: "complete"`: rate limit por IP + validação completa (e-mail corporativo, CPF com dígitos verificadores, telefone brasileiro, senha forte) + criação do usuário via `admin.auth.admin.createUser({ email_confirm: true })` + chamada a `finalize_collaborator_preregistration` (com rollback do usuário criado se a finalização falhar).

### Front-end e testes
- Nova página `src/pages/FirstAccessPage.tsx` e rota pública `/primeiroacesso` em `src/App.tsx`.
- Reutilização das validações existentes (`src/lib/corporateEmail.ts`, `src/lib/passwordPolicy.ts`, `src/lib/personalData.ts`) e extração de helper compartilhado de CPF (`src/lib/cpf.ts`).
- Testes automatizados cobrindo validação do fluxo, regras de e-mail corporativo/CPF/senha e isolamento de permissões.
- Configuração segura do segredo compartilhado `PREREGISTER_API_KEY` (com opção de gerar e copiar para configurar o mesmo valor no outro projeto Lovable).