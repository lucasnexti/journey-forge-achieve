# Roadmap — Assistente: linguagem do dia a dia
- [x] Busca montada com palavras-chave, nomes do sistema, sinônimos e correção de erros simples; segunda busca quando a primeira é fraca
- [x] Instruções do assistente: detalhes preservados, contexto da conversa e pergunta curta quando ambíguo
- [x] Quatro exemplos de aceite validados no assistente publicado; 14 testes aprovados

# Roadmap — Master no Modo Aluno
- [x] Gustavo Padilha: convite criado e perfis admin + master concedidos por Master autenticado com MFA; auditoria registrada e sessão inválida bloqueada
- [x] Preservar acesso do Master autenticado com MFA aos cursos, trilhas e aulas
- [x] Mostrar somente matrículas pessoais, com consulta e cache consistentes
- [x] Testes de consulta pessoal e preservação das restrições públicas
- [ ] Conferir alternância e abertura de curso na tela — bloqueado: sessão da Aline exige código MFA; proteção preservada

# Roadmap — Relatórios de T&D
- [x] Menu e página “Relatórios”; T&D como primeiro tipo, progresso existente preservado, filtros por tipo, troca e links anteriores verificados; 20 testes aprovados
- [x] Página única, filtros e consulta administrativa protegida por empresa
- [x] Conclusão real, NPS/conteúdo preparados e demais indicadores com motivos de pendência
- [x] 39 testes aprovados; sessão administrativa, filtros, importadores, celular e bloqueio anônimo verificados
- [ ] Resultados de execução, presença e qualidade — aguardam planejamento, inscrições por sessão e notas vinculadas
- [ ] Resultados de adesão, horas, cobertura e obrigatórios — aguardam base de ativos, vínculo obrigatório e validações de Daniela

# Roadmap — Página pública: cabeçalho e bloco inicial
- [x] Aplicar logotipo oficial, textos e único acesso inicial; remover indicadores estáticos
- [x] Criar ilustração 3D e verificar computador, celular e fluxo de login; preservar seções inferiores

# Roadmap — Trilhas de aprendizagem
- [x] Painel lateral: filtrar vídeos, materiais e prova pelo módulo atual; troca verificada no Preview autenticado do Nexti Talent no computador e celular; 10 testes aprovados
- [x] Gestão administrativa, conteúdo ordenado, capa e validações
- [x] Acessos por empresa validada e usuários, revogação sem perda de histórico
- [x] Permissões de conteúdo e progressão sequencial no servidor (verificadas com diagnóstico admin-only)
- [x] Minhas trilhas, detalhe e reaproveitamento de progresso
- [x] Relatórios reais, filtros e exportação CSV
- [x] Testes das regras, fluxo administrativo autenticado, empresa, CSV e celular
- [ ] Fluxo de reprodução completo como aluno comum — bloqueado: não foi permitido criar sessão de outra conta; precisa de sessão do aluno

# Roadmap — Aulas sem duração
- [x] Confirmar bloqueio nas regras de conclusão e nos players atuais
- [ ] Recuperar disponibilidade do Lovable Cloud para verificar regras implantadas e aulas afetadas
- [ ] Resolver duração no servidor e impedir publicação de vídeos sem duração válida, após aprovação do plano
- [ ] Testar conclusão, prova e certificado sem reduzir as proteções contra fraude

# Roadmap — Cursos com módulos
- [x] Etapa 1: área do administrador (módulos, vídeos, materiais, capa, rascunho/publicado)
- [ ] Etapa 2: área do aluno (módulos na página do curso, materiais por aula, esconder aulas em rascunho)
- [ ] Testes de ponta a ponta com conta de administrador e de aluno

# Roadmap — Certificado oficial
- [x] Gerar PDF no layout oficial (fontes da marca, logo, assinatura do CEO)
- [x] QR Code exclusivo apontando para /validar-certificado/<código>
- [x] Página pública: válido / não encontrado / revogado, com curso, carga horária, datas
- [x] Revogação pelo admin com motivo e auditoria
- [ ] Teste completo com aluno real (concluir curso, baixar PDF, escanear no celular, revogar)

- [x] Aba "Nexti na Prática": base do GitLab reproduzida + 8 guias da Mesa de operações
- [ ] Nexti na Prática: guias da Mesa em formato de páginas; reescrita em passos fica para depois, se desejado

# Roadmap — Nexti na Prática: catálogo e página inicial
- [x] Apresentação nova, seção “O que você precisa fazer?” (até 4 atalhos), descrições de 11 páginas, frase em 56 tópicos com guia, termos do dia a dia na busca, vídeo no guia quando vinculado; verificado com usuário comum aprovado e conta pendente
- [ ] Nexti Admissão e Nexti Club: páginas ainda não existem no catálogo — aguardam decisão da Aline para criar
- [ ] Movimentações em lote: descrição cita guias, mas a página segue sem guia próprio (o de troca de horário em lote está em Mesa de operações) — aguarda decisão
- [ ] Publicar o site para o novo layout aparecer no endereço oficial (o conteúdo já vale nos dois)

# Roadmap — Nexti na Prática × Octadesk (registro em docs/nexti-na-pratica-octadesk.md)
- [x] Etapa 1: Cadastros conferidos + Quiosque Facial; RH Digital, Nexti Direct, Nexti Docs, Nexti Control e Control 2.0 importados
- [ ] Etapa 2: Nexti Time e Nexti Plus (com guias de benefícios)
- [x] Decisão: terminais em Cadastros, aplicativo do colaborador em RH Digital; Perfil de apuração depois
- [x] Etapa 3: manuais de terminais (Cadastros) e aplicativo do colaborador (RH Digital)
- [x] Criar o módulo "Talent" no Nexti na Prática (pedido da Aline em 16/11)
- [x] Trazer o Guia de uso - Nexti Talent (157 páginas) para o módulo Talent, com dados pessoais ocultados
- [ ] Publicar o site para as novas telas e PDFs aparecerem no endereço oficial

# Roadmap — Assistente de dúvidas com IA (Nexti na Prática + Notion)
- [x] Base no servidor: páginas do Notion, aprovação, trechos, sincronizações e avaliações
- [x] Sincronização com o Notion (inventário, leitura das aprovadas, remoções, falhas)
- [x] Assistente que responde só com fontes aprovadas e mostra "Fonte consultada"
- [x] Canal de atendimento no formato do print (janela "Assistente dos manuais", escolha de módulo Nexti/Talent/Admissão)
- [x] Mensagem final de suporte da Aline (e-mail, WhatsApp, chat) após duas respostas sem orientação
- [x] Tela de administração das fontes + "Sincronizar com Notion"
- [x] Notion substituído pelo Wiki (ver seção abaixo)
- [x] Assistente: usar a Base de Conhecimento Octadesk como fonte e seguir o vídeo de referência (tom, passos, "Veja no manual", Trocar, sugestões)

# Roadmap — Pesquisas e Indicadores
- [x] Construtor pós-treinamento: comentários por pergunta, escalas visuais, personalização, rascunho/publicação, versões, anonimato e resultados Excel/PDF; 30 testes e fluxo identificado/anônimo no computador e celular verificados; dados de teste removidos e nenhum envio real habilitado
- [x] Banco, permissões por pessoa, regras no servidor (envio, resposta única, lembretes, prorrogação, versões)
- [x] Telas: Dashboard, Pesquisas, Listas de presença, Base de colaboradores, Configurações; resposta sem login
- [x] Testes: cálculos e importação (21), fluxo completo na prévia, acesso restrito, dados de teste removidos
- [ ] Disparo real de e-mails — bloqueado: configurar domínio de envio nexti.com e o modelo de convite; depois ligar "Envios reais liberados"

# Roadmap — Wiki no lugar do Notion (Assistente dos manuais)
- [x] Analisar a integração atual do Notion e identificar o Wiki (Outline em wiki.shared.nexti.com)
- [x] Desvincular o Notion (função, telas, textos, regras)
- [x] Sincronização do Wiki: coleções e documentos, hierarquia, incremental, remoções, registro e falhas, automática de hora em hora
- [x] Assistente usa o Wiki só como apoio (nunca citado nem indicado como manual)
- [x] Conexão real com a Wiki confirmada; inventário em lotes corrigido e primeira importação com 49 documentos e 251 trechos, sem falhas
- [ ] Importação integral da Wiki — 14.564 documentos aguardam próximas sincronizações incrementais; avaliar restringir a conta da integração às coleções oficiais necessárias

# Roadmap — Certificado no LinkedIn
- [x] Convite "Parabéns por mais essa conquista!" com texto editável na conclusão do curso e em "Meus Certificados"
- [x] Botão abre o LinkedIn para revisão (sem publicar sozinho), copia o texto e inclui o link de validação do certificado

# Roadmap — Solicitações de acesso
- [x] Formulário público limitado aos 18 cursos da Jornada; envio real de teste ficou Pendente com zero contas e dois lembretes bloqueados
- [x] Solicitações pendentes, análise e cursos aprovados no servidor, sem duplicatas
- [x] Painel de solicitações e proteção das liberações das três trilhas restritas
- [x] 17 testes aprovados; campos obrigatórios, lista exata, dados privados, envio, duplicata, recusa no servidor, curso fora da Jornada e sessão inválida; recuperação oferece solicitação sem revelar cadastros
- [ ] Aprovação completa pelo painel — bloqueado: sessão Master exige código MFA; não contornar
- [ ] Lembretes para universidade@nexti.com e aline.rodriguez@nexti.com — bloqueado: domínio de envio não configurado

# Roadmap — Evolução do assistente inteligente
- [x] Recuperação complementar da Wiki e dos conteúdos publicados do Nexti na Prática, com prioridade por intenção; busca textual existente reaproveitada, sem nova busca vetorial
- [x] Respostas didáticas, recomendações verificadas e tratamento de divergências, preservando permissões e experiência
- [x] 38 testes aprovados; perguntas reais com resposta e recomendação verificadas no serviço; sessão inválida bloqueada; funções implantadas
- [ ] Abrir recomendação na interface autenticada — bloqueado: sessão Master exige código MFA; proteção preservada
- [x] Referências da Wiki — decisão: usar Wiki e Nexti na Prática juntos nas respostas; links mostrados só dos conteúdos do Nexti na Prática e manuais

# Roadmap — Emissão e validação de certificados
- [x] Dados da emissão congelados, código aleatório, sem escrita pelo navegador, curso com certificados não pode ser excluído
- [x] Validação pública com mensagens de válido, não encontrado, revogado e falha de consulta; testada sem login
- [x] Painel: filtros por aluno, curso, empresa e período; baixar, copiar link, corrigir e reemitir, revogar com motivo
- [ ] Testes com sessão (emissão de aluno elegível, bloqueio, duplicidade, QR lido pelo celular, reemissão) — aguardam conta de aluno de teste e sessão Master com MFA, no site publicado

## Site publicado
- [x] Site aberto: validação de certificados pública; áreas internas exigem login (testado sem login)

# Roadmap — Pré-cadastro externo e /primeiroacesso
- [x] Tabela service-only `collaborator_preregistrations`, finalização transacional e concessão explícita dos cursos da Jornada de Aprendizagem
- [x] Endpoint `pre-register-collaborator` (autenticação por `x-api-key`) e função `complete-preregistration` (`lookup` e `complete`)
- [x] Página pública `/primeiroacesso` (com suporte a `?email=`) e testes automatizados
- [x] Configurar `PREREGISTER_API_KEY` na Academy e proteger consulta/conclusão com link individual
- [ ] Replicar a mesma chave no outro projeto e testar um cadastro real de ponta a ponta — aguardando configuração do projeto remetente
