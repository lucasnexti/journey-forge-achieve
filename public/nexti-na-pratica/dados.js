/* Conteúdo publicado do Nexti na Prática. Gerado pelo build a partir de data/dados.js; rascunhos ficam de fora. */
window.DADOS = {
  "versao": 2,
  "gerado": "2026-12-17",
  "modulos": [
    {
      "id": "cadastros",
      "nome": "Cadastros",
      "descricao": "Organiza informações usadas nas rotinas do sistema. Consulte este espaço para cadastrar horários, escalas e feriados ou configurar biometria e senha para o registro de ponto.",
      "submodulos": [
        {
          "id": "area",
          "nome": "Área",
          "descricao": ""
        },
        {
          "id": "bairro",
          "nome": "Bairro",
          "descricao": ""
        },
        {
          "id": "biometria-senha",
          "nome": "Biometria/Senha",
          "descricao": "Cadastro do terminal no posto, liberação do colaborador e cadastro da biometria e da senha para registro de ponto.",
          "aprender": "Cadastre o terminal no posto, libere o colaborador e registre a biometria e a senha para o ponto."
        },
        {
          "id": "bloqueio-de-posto",
          "nome": "Bloqueio de posto",
          "descricao": ""
        },
        {
          "id": "cargo",
          "nome": "Cargo",
          "descricao": ""
        },
        {
          "id": "categoria-de-particularidade",
          "nome": "Categoria de Particularidade",
          "descricao": ""
        },
        {
          "id": "cid",
          "nome": "CID",
          "descricao": ""
        },
        {
          "id": "cidade",
          "nome": "Cidade",
          "descricao": ""
        },
        {
          "id": "cliente",
          "nome": "Cliente",
          "descricao": ""
        },
        {
          "id": "colaborador",
          "nome": "Colaborador",
          "descricao": ""
        },
        {
          "id": "dispositivos",
          "nome": "Dispositivos",
          "descricao": "Cadastro de celulares e tablets usados no modo Quiosque Facial para registrar o ponto.",
          "aprender": "Ative o Quiosque Facial, vincule o celular ou tablet ao posto e cadastre a face dos colaboradores."
        },
        {
          "id": "empresa",
          "nome": "Empresa",
          "descricao": ""
        },
        {
          "id": "escala",
          "nome": "Escala",
          "descricao": "A escala organiza a jornada ao longo dos dias: define o tipo (por exemplo, Semanal ou 12/36), a quantidade de times e qual horário vale em cada dia da semana, incluindo folgas e DSR.",
          "aprender": "Cadastre uma escala e defina o horário de cada dia."
        },
        {
          "id": "estado-civil",
          "nome": "Estado civil",
          "descricao": ""
        },
        {
          "id": "evento",
          "nome": "Evento",
          "descricao": ""
        },
        {
          "id": "feriado",
          "nome": "Feriado",
          "descricao": "Cadastro dos feriados do tipo Fixo, Variável, Posto e Municipal.",
          "aprender": "Cadastre feriados fixos, variáveis, de posto e municipais."
        },
        {
          "id": "filtro",
          "nome": "Filtro",
          "descricao": ""
        },
        {
          "id": "grupo-de-cargo",
          "nome": "Grupo de Cargo",
          "descricao": ""
        },
        {
          "id": "grupo-de-escala",
          "nome": "Grupo de Escala",
          "descricao": ""
        },
        {
          "id": "horario",
          "nome": "Horário",
          "descricao": "O horário descreve a jornada de um dia: o tipo (Rígido, Móvel, Flexível etc.) e as marcações de entrada, refeição e saída, com tolerâncias quando necessário.",
          "aprender": "Cadastre um horário e associe-o aos dias da escala."
        },
        {
          "id": "justificativa-de-requisicao",
          "nome": "Justificativa de requisição",
          "descricao": ""
        },
        {
          "id": "layout-afdn",
          "nome": "Layout AFDN",
          "descricao": ""
        },
        {
          "id": "motivo-sancao-disciplinar",
          "nome": "Motivo Sanção Disciplinar",
          "descricao": "Cadastro dos motivos para a aplicação da sanção disciplinar.",
          "aprender": "Cadastre os motivos usados na aplicação de sanções disciplinares."
        },
        {
          "id": "politica-disciplinar",
          "nome": "Política Disciplinar",
          "descricao": "Cadastro das políticas disciplinares, com vigência, sanções disciplinares e colaboradores sujeitos à política.",
          "aprender": "Cadastre a política disciplinar com vigência, sanções e colaboradores."
        },
        {
          "id": "sancao-disciplinar",
          "nome": "Sanção Disciplinar",
          "descricao": "Cadastro do tipo de sanção disciplinar que será aplicada.",
          "aprender": "Cadastre os tipos de sanção disciplinar que podem ser aplicados."
        },
        {
          "id": "sancao-disciplinar-aplicada",
          "nome": "Sanção Disciplinar Aplicada",
          "descricao": "Lançamento da sanção disciplinar aplicada ao colaborador.",
          "aprender": "Lance a sanção disciplinar aplicada a um colaborador."
        },
        {
          "id": "terminais",
          "nome": "Terminais",
          "descricao": "Conexão do terminal biométrico à internet, sincronização via Bluetooth, fixação e solução de problemas.",
          "aprender": "Conecte o terminal à internet, envie marcações por Bluetooth, fixe o equipamento e resolva problemas."
        },
        {
          "id": "usuario",
          "nome": "Usuário",
          "descricao": "Tipos de usuário e principais flags do cadastro de usuário.",
          "aprender": "Conheça os tipos de usuário e o que cada um pode acessar."
        }
      ]
    },
    {
      "id": "dashboard",
      "nome": "Dashboard",
      "descricao": "Reúne indicadores em um painel personalizável. Use para acompanhar resultados, configurar widgets e compartilhar painéis.",
      "submodulos": [
        {
          "id": "dashboard",
          "nome": "Dashboard",
          "descricao": "Configuração do Dashboard e descrição dos widgets disponíveis, conforme o Guia Rápido.",
          "aprender": "Monte o Dashboard com widgets, salve, compartilhe e aplique filtros."
        }
      ]
    },
    {
      "id": "mesa-de-operacoes",
      "nome": "Mesa de operações",
      "descricao": "Reúne alertas e eventos dos postos. Use para acompanhar o que acontece na operação e tratar as ocorrências do dia a dia.",
      "submodulos": [
        {
          "id": "requisicao-de-operacao",
          "nome": "Requisição de operação",
          "descricao": "Guia Rápido Requisição de operação, com as telas e orientações originais.",
          "aprender": "Faça uma requisição de operação."
        },
        {
          "id": "mesa-de-operacao",
          "nome": "Mesa de operação",
          "descricao": "Guia Rápido Mesa de operação, com as telas e orientações originais.",
          "aprender": "Use a Mesa de operação (Nexti Prime) no dia a dia."
        },
        {
          "id": "ausencia",
          "nome": "Cadastro e lançamento de ausência",
          "descricao": "Guia Rápido Cadastro e lançamento de ausência, com as telas e orientações originais.",
          "aprender": "Cadastre e lance a ausência de um colaborador."
        },
        {
          "id": "trocas-e-coberturas",
          "nome": "Gestão de Trocas e Coberturas",
          "descricao": "Guia Rápido Gestão de Trocas e Coberturas, com as telas e orientações originais.",
          "aprender": "Faça trocas e coberturas de colaboradores."
        },
        {
          "id": "ajuste-de-inconsistencias-em-lote",
          "nome": "Ajuste de inconsistências em lote",
          "descricao": "Guia Rápido Ajuste de inconsistências em lote, com as telas e orientações originais.",
          "aprender": "Ajuste várias inconsistências de uma só vez."
        },
        {
          "id": "inconsistencias",
          "nome": "Inconsistências",
          "descricao": "Guia Rápido Inconsistências, com as telas e orientações originais.",
          "aprender": "Entenda o que é uma inconsistência e trate cada caso."
        },
        {
          "id": "ausencia-em-lote",
          "nome": "Ausência em lote",
          "descricao": "Guia Rápido Ausência em lote, com as telas e orientações originais.",
          "aprender": "Lance ausências para vários colaboradores de uma só vez."
        },
        {
          "id": "troca-de-horario-em-lote",
          "nome": "Troca de Horário em Lote",
          "descricao": "Guia Rápido Troca de Horário em Lote, com as telas e orientações originais.",
          "aprender": "Lance trocas de horário para vários colaboradores de uma só vez."
        }
      ]
    },
    {
      "id": "rh-digital",
      "nome": "RH Digital",
      "descricao": "Reúne Avisos e Convocações, Checklist e Direct. Use para comunicar informações, coletar respostas e atender colaboradores pelo app Nexti.",
      "submodulos": [
        {
          "id": "avisos-e-convocacoes",
          "nome": "Avisos e Convocações",
          "descricao": "Envio de avisos e convocações para o terminal e o aplicativo, com período de exibição e lista de quem recebe.",
          "aprender": "Envie avisos e convocações para o terminal e o aplicativo."
        },
        {
          "id": "checklist",
          "nome": "Checklist",
          "descricao": "Perguntas enviadas a colaboradores ou postos, com aviso de Não Conforme por e-mail.",
          "aprender": "Crie um checklist e envie-o para colaboradores ou postos."
        },
        {
          "id": "aplicativo-do-colaborador",
          "nome": "Aplicativo do colaborador",
          "descricao": "Uso do aplicativo Nexti pelo colaborador e solicitações de ajuste de ponto pelo celular.",
          "aprender": "Use o aplicativo Nexti e peça ou valide ajustes de ponto pelo celular."
        }
      ]
    },
    {
      "id": "movimentacoes-em-lote",
      "nome": "Movimentações em lote",
      "descricao": "Permite executar a mesma movimentação para vários colaboradores. Consulte os guias para rotinas como importar trocas de horário em lote.",
      "submodulos": []
    },
    {
      "id": "modelos-de-importacao",
      "nome": "Modelos de Importação",
      "descricao": "",
      "submodulos": [
        {
          "id": "ausencia-em-lote",
          "nome": "Ausência em lote",
          "descricao": "Modelo de planilha para lançar ausências em lote.",
          "aprender": "Gere o modelo de planilha para lançar ausências em lote."
        }
      ]
    },
    {
      "id": "modelo-de-exportacao",
      "nome": "Modelo de exportação",
      "descricao": "",
      "submodulos": []
    },
    {
      "id": "nexti-control",
      "nome": "Nexti Control",
      "descricao": "Apoia a gestão de roteiros de visitas, com fotos e checklists. Use para organizar e acompanhar as atividades realizadas nas visitas.",
      "submodulos": [
        {
          "id": "checklist-control",
          "nome": "Checklist Control",
          "descricao": "Perguntas aplicadas nas visitas.",
          "aprender": "Crie as perguntas aplicadas nas visitas."
        },
        {
          "id": "roteiro",
          "nome": "Roteiro",
          "descricao": "Roteiros, opções de foto e localização e agendamento das visitas.",
          "aprender": "Crie roteiros e agende as visitas."
        },
        {
          "id": "qr-code",
          "nome": "QR Code",
          "descricao": "QR Code ligado ao posto e ao checklist.",
          "aprender": "Use o QR Code ligado ao posto e ao checklist."
        },
        {
          "id": "painel-operacional",
          "nome": "Painel Operacional",
          "descricao": "Acompanhamento das tarefas e criação de novas visitas.",
          "aprender": "Acompanhe as tarefas e crie novas visitas."
        },
        {
          "id": "nao-conformidade",
          "nome": "Não conformidade",
          "descricao": "Tratamento dos checklists que geraram não conformidade.",
          "aprender": "Trate os checklists que geraram não conformidade."
        }
      ]
    },
    {
      "id": "nexti-control-2-0",
      "nome": "Nexti Control 2.0",
      "descricao": "Visitas de supervisão e rondas operacionais com locais, pontos de atividade, cronogramas, QR Code e geolocalização.",
      "submodulos": [
        {
          "id": "local",
          "nome": "Local",
          "descricao": "Agrupa os postos do mesmo endereço físico.",
          "aprender": "Cadastre os locais que agrupam os postos do mesmo endereço."
        },
        {
          "id": "ponto-de-atividade",
          "nome": "Ponto de atividade",
          "descricao": "Pontos de passagem da ronda, como um bastão de ronda.",
          "aprender": "Cadastre os pontos de passagem da ronda."
        },
        {
          "id": "atividade",
          "nome": "Atividade",
          "descricao": "Programação da ronda e das regras de execução.",
          "aprender": "Crie a atividade da ronda e as regras de execução."
        },
        {
          "id": "checklist",
          "nome": "Checklist",
          "descricao": "Perguntas da visita ou da ronda.",
          "aprender": "Monte as perguntas da visita ou da ronda."
        },
        {
          "id": "cronograma",
          "nome": "Cronograma",
          "descricao": "Programação das visitas e rondas no período e na frequência definidos.",
          "aprender": "Programe visitas e rondas no período e na frequência definidos."
        },
        {
          "id": "qr-code",
          "nome": "QR Code",
          "descricao": "QR Code gerado para cada local.",
          "aprender": "Gere o QR Code de cada local."
        },
        {
          "id": "aplicativo",
          "nome": "Aplicativo",
          "descricao": "Execução das visitas e rondas pelo aplicativo Nexti.",
          "aprender": "Execute visitas e rondas pelo aplicativo Nexti."
        }
      ]
    },
    {
      "id": "livro-de-ocorrencia",
      "nome": "Livro de Ocorrência",
      "descricao": "",
      "submodulos": []
    },
    {
      "id": "nexti-direct",
      "nome": "Nexti Direct",
      "descricao": "Organiza o atendimento aos colaboradores pelo app Nexti. Consulte os guias para configurar grupos e assuntos de atendimento.",
      "submodulos": [
        {
          "id": "direct",
          "nome": "Direct",
          "descricao": "Configuração de grupos, assuntos e atendentes e atendimento das conversas.",
          "aprender": "Configure grupos, assuntos e atendentes e atenda as conversas."
        }
      ]
    },
    {
      "id": "nexti-docs",
      "nome": "Nexti Docs",
      "descricao": "Centraliza o controle de vencimentos de documentos. Use para cadastrar modelos e acompanhar prazos.",
      "submodulos": [
        {
          "id": "modelo-de-documento",
          "nome": "Modelo de documento",
          "descricao": "Modelos com vínculo, tipo, e-mails e regras de aviso de vencimento.",
          "aprender": "Cadastre modelos de documento com prazos e avisos de vencimento."
        },
        {
          "id": "documento",
          "nome": "Documento",
          "descricao": "Vínculo do documento ao colaborador ou posto, com emissão, vencimento e anexo.",
          "aprender": "Vincule o documento ao colaborador ou posto e acompanhe o vencimento."
        }
      ]
    },
    {
      "id": "nexti-time",
      "nome": "Nexti Time",
      "descricao": "Apura horas trabalhadas a partir das marcações de ponto. Consulte os guias para configurar perfis e períodos de apuração, banco de horas e exportação para a folha.",
      "submodulos": [
        {
          "id": "visao-geral",
          "nome": "Visão geral",
          "descricao": "Guia prático completo do Nexti Time: perfil de apuração, dados gerais, horas noturnas, banco de horas, DSR, hora extra, Fopag, ausências e horistas.",
          "aprender": "Percorra o guia completo do Nexti Time, do perfil de apuração à gestão da apuração."
        },
        {
          "id": "perfil-de-apuracao",
          "nome": "Perfil de apuração",
          "descricao": "Configuração completa do perfil de apuração.",
          "aprender": "Configure o perfil de apuração completo."
        },
        {
          "id": "adicional-noturno-banco-de-horas-dsr",
          "nome": "Adicional noturno, banco de horas e DSR",
          "descricao": "Horas noturnas, banco de horas e DSR no perfil de apuração.",
          "aprender": "Configure adicional noturno, banco de horas e DSR."
        },
        {
          "id": "hora-extra-exportacao-fopag",
          "nome": "Hora extra e exportação Fopag",
          "descricao": "Regras de hora extra e exportação para a folha de pagamento.",
          "aprender": "Configure as regras de hora extra e a exportação para a folha."
        },
        {
          "id": "ausencias-e-horistas",
          "nome": "Ausências e horistas",
          "descricao": "Ausência justificada, ausência e regras para horistas.",
          "aprender": "Configure ausências e regras para horistas na apuração."
        },
        {
          "id": "periodo-lancamento-gestao",
          "nome": "Período, lançamento manual e gestão de apuração",
          "descricao": "Período de apuração, lançamento manual e gestão de apuração.",
          "aprender": "Use o período de apuração, o lançamento manual e a gestão de apuração."
        }
      ]
    },
    {
      "id": "nexti-plus",
      "nome": "Nexti Plus",
      "descricao": "Organiza a gestão de benefícios, como vale-transporte e vale-alimentação. Consulte os guias para configurar modelos, perfis e períodos conforme o benefício.",
      "submodulos": [
        {
          "id": "visao-geral",
          "nome": "Visão geral",
          "descricao": "Todos os benefícios: VA/VR/VC, VT, gratificação e combustível.",
          "aprender": "Percorra o guia completo dos benefícios do Nexti Plus."
        },
        {
          "id": "va-vr-vc",
          "nome": "VA, VR e VC",
          "descricao": "Vale alimentação, refeição e cesta: modelos, perfil, período e lançamentos.",
          "aprender": "Configure modelos, perfil, período e lançamentos de VA, VR e VC."
        },
        {
          "id": "vale-transporte",
          "nome": "Vale-transporte",
          "descricao": "Linhas de transporte, itinerário, perfil, período e lançamentos.",
          "aprender": "Configure linhas, itinerário, perfil e período do vale-transporte."
        },
        {
          "id": "gratificacao",
          "nome": "Gratificação",
          "descricao": "Perfil, período e lançamentos de gratificação.",
          "aprender": "Configure perfil, período e lançamentos de gratificação."
        },
        {
          "id": "vale-combustivel",
          "nome": "Vale-combustível",
          "descricao": "Perfil, período e lançamentos de vale-combustível.",
          "aprender": "Configure perfil, período e lançamentos de vale-combustível."
        }
      ]
    },
    {
      "id": "talent",
      "nome": "Talent",
      "descricao": "Organiza o recrutamento e a seleção. Consulte os guias para configurar permissões, organizar funis e etapas, publicar vagas e acompanhar candidatos.",
      "submodulos": [
        {
          "id": "talent-configuracao",
          "nome": "Configuração",
          "descricao": "Dados da empresa, usuários e perfis, funis, cargos, áreas, equipes e tags.",
          "aprender": "Configure a empresa, convide usuários e organize funis, cargos, áreas e tags."
        },
        {
          "id": "talent-vagas",
          "nome": "Vagas",
          "descricao": "Divulgação, gestão, requisição e aprovação de vagas e página de carreiras.",
          "aprender": "Divulgue e gerencie vagas, aprovações e a página de carreiras."
        },
        {
          "id": "talent-candidatos",
          "nome": "Candidatos",
          "descricao": "Processo seletivo, contato, avaliação e banco de candidatos.",
          "aprender": "Conduza o processo seletivo, fale com os candidatos e avalie cada um."
        },
        {
          "id": "talent-avaliacoes",
          "nome": "Avaliações",
          "descricao": "Testes, formulários e pré-questionários.",
          "aprender": "Crie avaliações e pré-questionários."
        },
        {
          "id": "talent-comunicacao",
          "nome": "Mensagens e automações",
          "descricao": "Modelos de mensagem e automações do funil.",
          "aprender": "Crie modelos de mensagem e automações do funil."
        },
        {
          "id": "talent-metricas",
          "nome": "Métricas",
          "descricao": "Métricas das vagas e da empresa.",
          "aprender": "Acompanhe as métricas das vagas e da empresa."
        }
      ]
    },
    {
      "id": "contracheque",
      "nome": "Contracheque",
      "descricao": "",
      "submodulos": []
    },
    {
      "id": "relatorios",
      "nome": "Relatórios",
      "descricao": "",
      "submodulos": []
    }
  ],
  "orientacoes": [
    {
      "id": "ori-0001",
      "slug": "como-cadastrar-uma-escala-e-um-horario",
      "titulo": "Como cadastrar uma escala e um horário?",
      "modulo": "cadastros",
      "submodulos": [
        "escala",
        "horario"
      ],
      "status": "publicado",
      "revisao": "2026-11-12",
      "resumo": "Acompanhe as orientações para cadastrar escalas e horários no sistema Nexti.",
      "palavrasChave": [
        "escala",
        "horário",
        "jornada",
        "12x36",
        "marcação",
        "tolerância",
        "mobilidade",
        "intrajornada",
        "DSR",
        "folga",
        "times",
        "turno"
      ],
      "finalidade": "",
      "preparacao": [
        "Tenha em mãos os horários de entrada, refeição e saída de cada jornada.",
        "Defina o tipo da escala (por exemplo, Semanal ou 12/36) e quantos times ela terá.",
        "Cadastre o horário antes da escala: a escala usa horários já cadastrados.",
        "Se a escala for usar Grupo de Escala ou Turno de Escala, cadastre-os antes.",
        "Você precisa de acesso ao menu Cadastros, nas opções Horário e Escala."
      ],
      "resumoProcedimento": [
        {
          "texto": "Em Cadastros > Horário, clique em Novo e informe a descrição completa, por exemplo 07:00-12:00/13:00-16:48.",
          "titulo": "Crie o horário"
        },
        {
          "texto": "Escolha o tipo (Rígido, Móvel, Flexível…). Nos tipos móveis, informe a mobilidade antes e após.",
          "titulo": "Defina o tipo do horário"
        },
        {
          "texto": "Em Marcações, adicione entrada, refeição e saída com o uso correto de cada uma e salve.",
          "titulo": "Cadastre as marcações"
        },
        {
          "texto": "Em Cadastros > Escala, clique em Novo, escolha o tipo e informe a quantidade de times e o nome da escala.",
          "titulo": "Crie a escala"
        },
        {
          "texto": "Preencha os campos opcionais que a operação usa e ligue apenas as opções necessárias.",
          "titulo": "Ajuste as parametrizações"
        },
        {
          "texto": "Na aba Configuração de times, confira a data de início de cada time.",
          "titulo": "Configure os times"
        },
        {
          "texto": "Na aba Configuração de horários, busque o horário de cada dia, use Folga ou DSR nos dias de descanso e salve.",
          "titulo": "Associe os horários aos dias"
        }
      ],
      "atencao": [],
      "passos": [],
      "telas": [
        {
          "aba": "Horário",
          "imagens": [
            {
              "src": "assets/telas/horario-01.jpg",
              "legenda": "Acesse Cadastros > Horário e clique em Novo.",
              "alt": "Lista de horários com o menu Cadastros, a opção Horário e o botão Novo destacados."
            },
            {
              "src": "assets/telas/horario-02.jpg",
              "legenda": "No campo Horário, informe a descrição completa da jornada.",
              "alt": "Tela Novo horário com o campo Horário destacado."
            },
            {
              "src": "assets/telas/horario-03.jpg",
              "legenda": "Escolha o Tipo: Rígido, Móvel, Flexível, Entrada/Saída Móvel ou Refeição Móvel, entre outros.",
              "alt": "Lista de tipos de horário com a explicação de cada tipo."
            },
            {
              "src": "assets/telas/horario-04.jpg",
              "legenda": "Nos tipos móveis, preencha Mobilidade Antes e Mobilidade Após.",
              "alt": "Campos Mobilidade Antes e Mobilidade Após destacados."
            },
            {
              "src": "assets/telas/horario-05.jpg",
              "legenda": "Intrajornada: preencha se a jornada tiver. Não é obrigatório.",
              "alt": "Campo Intrajornada destacado."
            },
            {
              "src": "assets/telas/horario-06.jpg",
              "legenda": "Em Marcações, escolha o uso, informe o horário e clique em +.",
              "alt": "Campos Uso Marcação e Horário, com as opções de uso e o botão de adicionar."
            },
            {
              "src": "assets/telas/horario-07.jpg",
              "legenda": "Se precisar, diferencie a tolerância por marcação. Ela substitui a tolerância global.",
              "alt": "Opção Diferenciar tolerância por marcação ligada, com campos Antes e Depois."
            },
            {
              "src": "assets/telas/horario-08.jpg",
              "legenda": "Resultado: entrada, refeição e saída cadastradas. Depois, clique em Salvar.",
              "alt": "Tabela de marcações preenchida com 07:00, 12:00, 13:00 e 17:00."
            }
          ]
        },
        {
          "aba": "Escala",
          "imagens": [
            {
              "src": "assets/telas/escala-01.jpg",
              "legenda": "Acesse Cadastros > Escala e clique em Novo.",
              "alt": "Lista de escala com o menu Cadastros, a opção Escala e o botão Novo destacados."
            },
            {
              "src": "assets/telas/escala-02.jpg",
              "legenda": "Escolha o Tipo da escala. Alguns tipos já vêm com os dias da semana parametrizados.",
              "alt": "Lista de tipos de escala: Semanal, 12/36, 24/72, 4/1, 5/1, 6/2, Intermitente, Outro e Horista."
            },
            {
              "src": "assets/telas/escala-03.jpg",
              "legenda": "Informe Qtd. Times, Nome da escala e, se quiser, a Descrição completa.",
              "alt": "Campos Qtd. Times, Nome da escala e Descrição completa destacados."
            },
            {
              "src": "assets/telas/escala-04.jpg",
              "legenda": "Grupo e Turno de Escala ajudam nos filtros. Cargas horárias e intrajornada são opcionais.",
              "alt": "Campos Grupo de Escala, Turno de Escala, cargas horárias e Intrajornada destacados."
            },
            {
              "src": "assets/telas/escala-05.jpg",
              "legenda": "Opções: Ignorar feriado, Ignorar intervalo, Ignorar validação e Intervalo pré-assinado.",
              "alt": "Quatro opções da escala destacadas com suas explicações."
            },
            {
              "src": "assets/telas/escala-06.jpg",
              "legenda": "Opções: Desconto de DSR por dia e Folga trabalhada em dupla jornada.",
              "alt": "Opções de DSR e folga trabalhada, com um exemplo de escala 12x36."
            },
            {
              "src": "assets/telas/escala-07.jpg",
              "legenda": "Diferenciar tolerância nas marcações abre os campos Tolerância antes e após.",
              "alt": "Opção de tolerância diferenciada e campos de tolerância destacados."
            },
            {
              "src": "assets/telas/escala-08.jpg",
              "legenda": "Em Configuração de times, confira a data de início de cada time.",
              "alt": "Time 1 com 01/01/1940 e Time 2 a ser ajustado para 02/01/1940."
            },
            {
              "src": "assets/telas/escala-09.jpg",
              "legenda": "Em Configuração de horários, busque o horário cadastrado para cada dia.",
              "alt": "Busca do horário 07:00-12:00/13:00-16:48 na segunda-feira."
            },
            {
              "src": "assets/telas/escala-10.jpg",
              "legenda": "Exemplo pronto: segunda a sexta com horário, sábado Folga e domingo DSR. Clique em Salvar.",
              "alt": "Configuração de horários preenchida e botão Salvar."
            }
          ]
        }
      ],
      "fonteTelas": "Guia Rápido Nexti “Cadastro Escala e Horário”",
      "campos": [
        {
          "descricao": "Respeita a tolerância global do sistema e o horário predefinido.",
          "grupo": "Tipos de horário",
          "termo": "Rígido"
        },
        {
          "descricao": "Depois de definida a mobilidade, todos os horários se deslocam juntos. Exemplo: em 08:00-12:00/13:00-18:00 com 1 hora de mobilidade, se o colaborador registra a entrada às 07:00, a jornada passa a 07:00-11:00/12:00-17:00.",
          "grupo": "Tipos de horário",
          "termo": "Móvel"
        },
        {
          "descricao": "Não gera inconsistências e permite registrar o ponto a qualquer momento.",
          "grupo": "Tipos de horário",
          "termo": "Flexível"
        },
        {
          "descricao": "Desloca o início e o fim do plantão. Exemplo: em 07:00-19:00 com 1 hora de mobilidade, se a entrada é às 06:00, o fim passa a ser 18:00.",
          "grupo": "Tipos de horário",
          "termo": "Entrada/Saída Móvel"
        },
        {
          "descricao": "Desloca apenas o horário de refeição. Exemplo: em 08:00-12:00/13:00-18:00 com 1 hora de mobilidade, a refeição pode ser registrada às 11:00 e terminar às 12:00.",
          "grupo": "Tipos de horário",
          "termo": "Refeição Móvel"
        },
        {
          "descricao": "Usada no início e no fim do horário.",
          "grupo": "Uso da marcação",
          "termo": "Entrada/Saída Obrigatória"
        },
        {
          "descricao": "Torna obrigatório o registro do ponto no horário de refeição.",
          "grupo": "Uso da marcação",
          "termo": "Refeição Obrigatória"
        },
        {
          "descricao": "O registro do ponto no horário de refeição não é obrigatório.",
          "grupo": "Uso da marcação",
          "termo": "Refeição Não Obrigatória"
        },
        {
          "descricao": "Descrição completa do horário. É por ela que você encontra o horário ao configurar a escala.",
          "grupo": "Campos do horário",
          "termo": "Horário"
        },
        {
          "descricao": "Aparecem quando o tipo é Móvel, Entrada/Saída Móvel ou Refeição Móvel. Definem quanto a marcação pode se deslocar antes e depois.",
          "grupo": "Campos do horário",
          "termo": "Mobilidade Antes e Após"
        },
        {
          "descricao": "Informe se a jornada tiver intrajornada. Não é obrigatório.",
          "grupo": "Campos do horário",
          "termo": "Intrajornada"
        },
        {
          "descricao": "Abre os campos Antes e Depois para uma marcação. A partir daí, vale a tolerância do horário, e não a global.",
          "grupo": "Campos do horário",
          "termo": "Diferenciar tolerância por marcação"
        },
        {
          "descricao": "Obrigatório. Opções: Semanal, 12/36, 24/72, 4/1, 5/1, 6/2, Intermitente, Outro e Horista. Alguns tipos já vêm com os dias da semana parametrizados.",
          "grupo": "Campos da escala",
          "termo": "Tipo"
        },
        {
          "descricao": "Quantidade de turmas da escala. Uma 12x36, por exemplo, tem dois times.",
          "grupo": "Campos da escala",
          "termo": "Qtd. Times"
        },
        {
          "descricao": "Obrigatório. Nome completo que aparece no sistema.",
          "grupo": "Campos da escala",
          "termo": "Nome da escala"
        },
        {
          "descricao": "Descrição da escala. Não é obrigatória.",
          "grupo": "Campos da escala",
          "termo": "Descrição completa"
        },
        {
          "descricao": "Com o grupo já cadastrado, reúne várias escalas para filtrar na mesa de operação. Exemplo: Revezamento, com todas as escalas 12x36.",
          "grupo": "Campos da escala",
          "termo": "Grupo de Escala"
        },
        {
          "descricao": "Com o turno já cadastrado, associa a escala a um turno para filtrar na mesa. Exemplo: Diurno ou Noturno.",
          "grupo": "Campos da escala",
          "termo": "Turno de Escala"
        },
        {
          "descricao": "Parametrização das cargas horárias. Não é obrigatória.",
          "grupo": "Campos da escala",
          "termo": "Carga horária mensal, semanal e diária"
        },
        {
          "descricao": "Informe se a escala possuir. Não é obrigatório.",
          "grupo": "Campos da escala",
          "termo": "Intrajornada"
        },
        {
          "descricao": "Ignora o feriado do dia e permite que o colaborador registre o ponto, como em uma escala 12x36.",
          "grupo": "Opções da escala",
          "termo": "Ignorar feriado"
        },
        {
          "descricao": "Ignora o intervalo, que deixa de contar no total de horas do colaborador.",
          "grupo": "Opções da escala",
          "termo": "Ignorar intervalo"
        },
        {
          "descricao": "Se não houver registro de entrada ou saída, a inconsistência não é gerada.",
          "grupo": "Opções da escala",
          "termo": "Ignorar validação"
        },
        {
          "descricao": "O sistema gera o intervalo para o colaborador.",
          "grupo": "Opções da escala",
          "termo": "Intervalo pré-assinado"
        },
        {
          "descricao": "Quando ativa, desconta o DSR por dia.",
          "grupo": "Opções da escala",
          "termo": "Desconto de DSR por dia"
        },
        {
          "descricao": "Se a jornada começa antes do dia de folga, as marcações que caem na folga contam como horas normais, e o que exceder a jornada vira hora extra, não folga trabalhada. Exemplo: jornada das 23h às 11h em 12x36, entrada 23:01 do dia 23/08 e saída 22:59 do dia 24/08; até 11h são horas normais e de 11h a 22:59 são horas extras.",
          "grupo": "Opções da escala",
          "termo": "Folga Trabalhada em dupla jornada"
        },
        {
          "descricao": "Abre os campos Tolerância antes e Tolerância após. A partir daí, vale a tolerância cadastrada, e não a global.",
          "grupo": "Opções da escala",
          "termo": "Diferenciar tolerância nas marcações"
        },
        {
          "descricao": "Com um time, a data de início já vem como 01/01/1940 e não precisa mudar. Com mais de um, ajuste o início de cada time: o Time 2, por exemplo, começa em 02/01/1940.",
          "grupo": "Times",
          "termo": "Configuração de times"
        },
        {
          "descricao": "Para cada dia da semana, busque o horário já cadastrado pela descrição. Nos dias de descanso, use Folga ou DSR.",
          "grupo": "Times",
          "termo": "Configuração de horários"
        }
      ],
      "checklist": [
        "A descrição do horário mostra a jornada completa (por exemplo, 07:00-12:00/13:00-16:48).",
        "Entrada e saída usam Entrada/Saída Obrigatória; a refeição usa Refeição Obrigatória ou Não Obrigatória.",
        "Nos tipos móveis, a mobilidade antes e após foi preenchida.",
        "A escala tem Tipo e Nome da escala preenchidos.",
        "A quantidade de times está correta e cada time tem a data de início certa.",
        "Todos os dias da semana têm um horário, Folga ou DSR.",
        "Tolerâncias diferenciadas foram usadas só onde necessário, porque substituem a tolerância global.",
        "O horário e a escala foram salvos e aparecem nas listas."
      ],
      "faq": [],
      "materiais": [],
      "relacionadas": []
    },
    {
      "id": "ori-0002",
      "slug": "como-cadastrar-um-feriado",
      "titulo": "Como cadastrar um feriado?",
      "modulo": "cadastros",
      "submodulos": [
        "feriado"
      ],
      "status": "publicado",
      "revisao": "2026-11-12",
      "resumo": "Acompanhe as orientações para cadastrar feriados no sistema Nexti.",
      "palavrasChave": [
        "feriado",
        "feriados",
        "cadastro de feriado",
        "fixo",
        "variável",
        "posto",
        "municipal",
        "município",
        "estado",
        "cliente",
        "tipo de filtro",
        "calendário"
      ],
      "finalidade": "",
      "preparacao": [
        "Tenha em mãos o nome, a data e o tipo do feriado.",
        "Para feriados do tipo Posto, saiba quais postos ou clientes devem receber o feriado.",
        "Para feriados do tipo Municipal, saiba quais municípios ou estados devem receber o feriado. Para que o feriado seja contabilizado, os postos precisam ter a cidade e/ou o estado cadastrados.",
        "Você precisa de acesso ao menu Cadastros, na opção Feriado."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Acesse o cadastro de feriados",
          "texto": "Em Cadastros > Feriados, clique em “+ Novo”."
        },
        {
          "titulo": "Informe o nome",
          "texto": "No campo Nome, informe o nome do feriado."
        },
        {
          "titulo": "Informe a data",
          "texto": "No campo Data, informe a data do feriado."
        },
        {
          "titulo": "Selecione o tipo de feriado",
          "texto": "No campo Tipo, escolha 1 - Fixo, 2 - Variável, 3 - Posto ou 4 - Municipal."
        },
        {
          "titulo": "Selecione o tipo de filtro (Posto e Municipal)",
          "texto": "Nos tipos Posto e Municipal, escolha o Tipo de Filtro: posto ou cliente, no tipo Posto; município ou estado, no tipo Municipal."
        },
        {
          "titulo": "Acrescente as seleções",
          "texto": "No campo que aparece, selecione a informação correspondente e clique no botão “+”. Repita para acrescentar outros postos, clientes, municípios ou estados."
        },
        {
          "titulo": "Salve o feriado",
          "texto": "Clique em Salvar para concluir o cadastro."
        }
      ],
      "atencao": [],
      "passos": [],
      "telas": [
        {
          "aba": "Feriado",
          "imagens": [
            {
              "src": "assets/telas/feriado-01.jpg",
              "legenda": "Acesse Cadastros > Feriados e clique em “+ Novo”.",
              "alt": "Lista de feriados com a opção Feriado destacada no menu Cadastros e o botão Novo destacado."
            },
            {
              "src": "assets/telas/feriado-02.jpg",
              "legenda": "Informe o Nome e a Data e selecione o Tipo: 1 - Fixo, 2 - Variável, 3 - Posto ou 4 - Municipal.",
              "alt": "Tela de cadastro com os campos Nome, Tipo e Data, a lista dos quatro tipos de feriado aberta e a explicação de cada tipo."
            },
            {
              "src": "assets/telas/feriado-03.jpg",
              "legenda": "Nos tipos Posto e Municipal, selecione o Tipo de Filtro. No tipo Posto, as opções são Cliente e Posto.",
              "alt": "Tela de cadastro com o tipo 3 - Posto selecionado e a lista Tipo de filtro aberta, com as opções Cliente e Posto."
            },
            {
              "src": "assets/telas/feriado-04.jpg",
              "legenda": "Depois de escolher o filtro, aparece o campo Selecione. Escolha a informação e clique em “+” para acrescentar.",
              "alt": "Tela de cadastro com o Tipo de filtro Cliente, o campo Selecione preenchido e o botão de adicionar destacado."
            },
            {
              "src": "assets/telas/feriado-05.jpg",
              "legenda": "Os itens acrescentados aparecem na lista de filtros. Você pode acrescentar vários. Depois, clique em Salvar.",
              "alt": "Lista de filtros com um cliente e dois postos acrescentados e o botão Salvar destacado."
            }
          ]
        }
      ],
      "fonteTelas": "Guia Rápido Nexti “Cadastros de Feriados”",
      "campos": [
        {
          "grupo": "Campos do feriado",
          "termo": "Nome",
          "descricao": "Obrigatório. Nome do feriado."
        },
        {
          "grupo": "Campos do feriado",
          "termo": "Data",
          "descricao": "Obrigatório. Data do feriado."
        },
        {
          "grupo": "Campos do feriado",
          "termo": "Tipo",
          "descricao": "Obrigatório. Opções: 1 - Fixo, 2 - Variável, 3 - Posto e 4 - Municipal."
        },
        {
          "grupo": "Tipos de feriado",
          "termo": "1 - Fixo",
          "descricao": "Ocorre em datas fixas todos os anos e é contabilizado para todos os colaboradores."
        },
        {
          "grupo": "Tipos de feriado",
          "termo": "2 - Variável",
          "descricao": "Ocorre em datas que variam de ano para ano e é contabilizado para todos os colaboradores."
        },
        {
          "grupo": "Tipos de feriado",
          "termo": "3 - Posto",
          "descricao": "É contabilizado apenas para os postos ou clientes selecionados."
        },
        {
          "grupo": "Tipos de feriado",
          "termo": "4 - Municipal",
          "descricao": "É aplicado às cidades ou estados selecionados. Para que seja contabilizado, os postos precisam ter a cidade e/ou o estado cadastrados."
        },
        {
          "grupo": "Tipo de filtro (Posto e Municipal)",
          "termo": "Tipo de filtro",
          "descricao": "Aparece depois de escolher o tipo de feriado. No tipo Posto, permite selecionar posto ou cliente. No tipo Municipal, permite selecionar município ou estado."
        },
        {
          "grupo": "Tipo de filtro (Posto e Municipal)",
          "termo": "Selecione",
          "descricao": "Campo que aparece depois de escolher o tipo de filtro, para informar os postos, clientes, municípios ou estados."
        },
        {
          "grupo": "Tipo de filtro (Posto e Municipal)",
          "termo": "Botão “+”",
          "descricao": "Acrescenta a informação selecionada ao feriado. Dá para acrescentar vários clientes ou postos, e isso vale também para o feriado municipal."
        },
        {
          "grupo": "Tipo de filtro (Posto e Municipal)",
          "termo": "Lista de filtros",
          "descricao": "Mostra os itens acrescentados ao feriado, com o tipo de cada um."
        }
      ],
      "checklist": [
        "O nome, a data e o tipo do feriado estão preenchidos.",
        "O tipo escolhido corresponde ao feriado: Fixo, Variável, Posto ou Municipal.",
        "Nos tipos Posto e Municipal, todos os postos, clientes, municípios ou estados foram acrescentados à lista de filtros.",
        "No tipo Municipal, os postos têm a cidade e/ou o estado cadastrados.",
        "O feriado foi salvo."
      ],
      "faq": [],
      "materiais": [
        {
          "titulo": "Guia Rápido: Cadastros de Feriados",
          "url": "materiais/guia-rapido-cadastro-de-feriados.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": []
    },
    {
      "id": "ori-0003",
      "slug": "como-cadastrar-biometria-e-senha-no-terminal",
      "titulo": "Como cadastrar biometria e senha no terminal?",
      "modulo": "cadastros",
      "submodulos": [
        "biometria-senha"
      ],
      "status": "publicado",
      "revisao": "2026-11-12",
      "resumo": "Acompanhe as orientações para cadastrar o terminal no posto, liberar o colaborador e cadastrar a biometria e a senha para o registro de ponto.",
      "palavrasChave": [
        "biometria",
        "senha",
        "cadastro biometria/senha",
        "terminal",
        "digital",
        "registro de ponto",
        "senha temporária",
        "PIN",
        "código de acesso",
        "liberação",
        "mesa de operações",
        "vincular biometria",
        "bater ponto"
      ],
      "finalidade": "",
      "preparacao": [
        "Tenha em mãos o código do terminal, que começa com 7CBACC40. Ele fica na parte de trás do terminal ou, com o terminal ligado, no canto superior esquerdo da tela.",
        "O cadastro do terminal e a liberação do colaborador são feitos na Mesa de operações, no posto em que o terminal está.",
        "O cadastro da biometria e da senha é feito no próprio terminal, com o código gerado na Mesa de operações, válido por 1 hora."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Abra os terminais do posto",
          "texto": "Na Mesa de operações, no posto, clique no ícone “terminal”."
        },
        {
          "titulo": "Cadastre o terminal",
          "texto": "No painel Terminais, clique em “+”, digite o código do terminal, selecione o terminal encontrado e clique em “Confirmar”."
        },
        {
          "titulo": "Confira a conexão",
          "texto": "Ícone verde: terminal com conexão. Ícone vermelho: terminal sem conexão."
        },
        {
          "titulo": "Libere o colaborador",
          "texto": "Clique em “Configurações” e, na aba Vincular Biometria, libere todos os colaboradores do posto, pesquise um colaborador de outro posto ou selecione um colaborador na lista."
        },
        {
          "titulo": "Atualize os colaboradores",
          "texto": "Na aba Configurações, em Atualizar colaboradores, clique em “Executar” para vincular a biometria do colaborador no terminal."
        },
        {
          "titulo": "Gere o código de acesso",
          "texto": "Em Gerar código, clique em “Executar”. O código vale por 1 hora, sempre em horário cheio."
        },
        {
          "titulo": "Cadastre a biometria no terminal",
          "texto": "No terminal, toque na engrenagem, digite o código, toque em “Registro de Colaborador” e no nome do colaborador. Ele coloca o dedo no leitor 3 vezes."
        },
        {
          "titulo": "Cadastre a senha no terminal",
          "texto": "Para a senha, o nome aparece com um ícone de teclado. O colaborador anota o Código exibido e digita a senha duas vezes."
        },
        {
          "titulo": "Registre o ponto",
          "texto": "No terminal, toque em Registrar Entrada ou Saída e posicione o dedo no leitor, ou toque em “Usar senha” e digite o Código e a senha."
        }
      ],
      "atencao": [
        "O código gerado na Mesa de operações vale por 1 hora, sempre em horário cheio: por exemplo, das 11h às 12h e das 12h às 13h.",
        "Se o terminal mostrar “NÃO FOI POSSÍVEL CADASTRAR, COLABORADOR NÃO LOCALIZADO”, o dedo não foi mantido na mesma posição no leitor. Faça a tentativa novamente.",
        "No cadastro da senha, o colaborador precisa anotar o Código exibido: ele é usado junto com a senha para registrar o ponto."
      ],
      "passos": [],
      "telas": [
        {
          "aba": "Cadastro e Liberação",
          "imagens": [
            {
              "src": "assets/telas/biometria-senha-01.jpg",
              "legenda": "Na Mesa de operações, no posto, clique no ícone “terminal”.",
              "alt": "Mesa de operações com o ícone de terminal do posto destacado."
            },
            {
              "src": "assets/telas/biometria-senha-02.jpg",
              "legenda": "No painel Terminais, clique no botão “+” para cadastrar o terminal no posto.",
              "alt": "Painel Terminais do posto, sem dispositivos associados, com o botão de adicionar destacado."
            },
            {
              "src": "assets/telas/biometria-senha-03.jpg",
              "legenda": "Digite o código do terminal, que começa com 7CBACC40. Ele fica na parte de trás do terminal ou, com o terminal ligado, no canto superior esquerdo da tela.",
              "alt": "Campo Terminais da área Adicionar um novo terminal destacado."
            },
            {
              "src": "assets/telas/biometria-senha-04.jpg",
              "legenda": "Selecione o terminal encontrado e clique em “Confirmar”.",
              "alt": "Código do terminal digitado no campo Terminais e botão Confirmar."
            },
            {
              "src": "assets/telas/biometria-senha-05.jpg",
              "legenda": "Pronto: o terminal está cadastrado no posto.",
              "alt": "Terminal cadastrado no posto, com as opções Configurações, Excluir Terminal e Atualizar."
            },
            {
              "src": "assets/telas/biometria-senha-06.jpg",
              "legenda": "Ícone verde: terminal com conexão. Ícone vermelho: terminal sem conexão.",
              "alt": "Ícones do terminal em verde e em vermelho."
            },
            {
              "src": "assets/telas/biometria-senha-07.jpg",
              "legenda": "Clique em “Configurações”.",
              "alt": "Link Configurações do terminal destacado."
            },
            {
              "src": "assets/telas/biometria-senha-08.jpg",
              "legenda": "A aba Vincular Biometria tem três formas de liberar o colaborador para cadastro da biometria.",
              "alt": "Aba Vincular Biometria com as opções Atualizar Colaboradores, Pesquisar Todos Colaboradores e a lista Selecione."
            },
            {
              "src": "assets/telas/biometria-senha-09.jpg",
              "legenda": "Primeira forma: liberar todos os colaboradores lotados no posto do terminal. Eles ficam em lista no terminal para cadastro.",
              "alt": "Opção Atualizar Colaboradores marcada e botão Cadastrar todos os colaboradores."
            },
            {
              "src": "assets/telas/biometria-senha-10.jpg",
              "legenda": "Segunda forma: em Pesquisar Todos Colaboradores, localize um colaborador lotado em outro posto para cadastro da biometria/senha.",
              "alt": "Opção Pesquisar Todos Colaboradores marcada, campo Colaborador e opções Vincular Biometria e Registrar Biometria."
            },
            {
              "src": "assets/telas/biometria-senha-11.jpg",
              "legenda": "Registrar Biometria libera as opções Senha e Administrador.",
              "alt": "Opções Administrador e Senha destacadas abaixo de Registrar Biometria."
            },
            {
              "src": "assets/telas/biometria-senha-12.jpg",
              "legenda": "Terceira forma: selecione na lista um colaborador lotado no posto.",
              "alt": "Lista Selecione aberta com os colaboradores lotados no posto, com nomes ocultados."
            },
            {
              "src": "assets/telas/biometria-senha-13.jpg",
              "legenda": "Na aba Configurações, Atualizar colaboradores vincula a biometria do colaborador no terminal, para ele registrar o ponto.",
              "alt": "Comandos remotos com o botão Executar de Atualizar colaboradores destacado."
            },
            {
              "src": "assets/telas/biometria-senha-14.jpg",
              "legenda": "Gerar código cria o código para o Supervisor/Responsável acessar o terminal. Vale 1 hora, sempre em horário cheio.",
              "alt": "Comando Gerar código com o código gerado, ocultado."
            },
            {
              "src": "assets/telas/biometria-senha-15.jpg",
              "legenda": "No campo Nome, você pode renomear o terminal para um melhor controle.",
              "alt": "Campo Nome da área Configuração destacado."
            },
            {
              "src": "assets/telas/biometria-senha-16.jpg",
              "legenda": "Na aba Senha temporária, gere uma senha temporária para o colaborador registrar o ponto, com uma data de validade.",
              "alt": "Aba Senha temporária com o colaborador selecionado, a opção Senha temporária, o campo Senha válida até e o botão Gerar senha."
            },
            {
              "src": "assets/telas/biometria-senha-17.jpg",
              "legenda": "Depois de gerar, aparecem o PIN e a SENHA que o colaborador vai usar no período definido.",
              "alt": "Resultado da senha temporária com colaborador, PIN e senha ocultados."
            }
          ]
        },
        {
          "aba": "Cadastro Biometria Terminal",
          "imagens": [
            {
              "src": "assets/telas/biometria-senha-18.jpg",
              "legenda": "No terminal, toque na engrenagem e digite o código gerado na Mesa de operações (válido por 1 hora).",
              "alt": "Tela inicial do terminal com a engrenagem destacada e tela de senha para acesso administrativo."
            },
            {
              "src": "assets/telas/biometria-senha-19.jpg",
              "legenda": "Toque em “Registro de Colaborador” e no nome do colaborador. Ele coloca o dedo no leitor 3 vezes, até aparecer “Cadastro realizado com sucesso”.",
              "alt": "Configurações do terminal com Registro de Colaborador destacado e lista de solicitação de colaboradores."
            }
          ]
        },
        {
          "aba": "Cadastro Senha Terminal",
          "imagens": [
            {
              "src": "assets/telas/biometria-senha-20.jpg",
              "legenda": "Para cadastrar a senha, toque na engrenagem e digite o código gerado na Mesa de operações (válido por 1 hora).",
              "alt": "Tela inicial do terminal com a engrenagem destacada e tela de senha para acesso administrativo."
            },
            {
              "src": "assets/telas/biometria-senha-21.jpg",
              "legenda": "Toque em “Registro de Colaborador” e no nome do colaborador. Ao lado do nome aparece um ícone de teclado.",
              "alt": "Lista de solicitação de colaboradores com o ícone de teclado ao lado do nome ocultado."
            },
            {
              "src": "assets/telas/biometria-senha-22.jpg",
              "legenda": "Anote o Código exibido e cadastre a senha, digitando-a duas vezes. No registro de ponto, digita-se primeiro o Código e depois a senha.",
              "alt": "Tela de cadastro de senha com o Código do colaborador e os campos de senha e confirmação."
            }
          ]
        },
        {
          "aba": "Registro de ponto Terminal",
          "imagens": [
            {
              "src": "assets/telas/biometria-senha-23.jpg",
              "legenda": "Toque em Registrar Entrada ou Saída e posicione o dedo no leitor até aparecer “Ponto Registrado”.",
              "alt": "Botões Registrar Entrada e Registrar Saída e tela de leitura da digital."
            },
            {
              "src": "assets/telas/biometria-senha-24.jpg",
              "legenda": "Ponto registrado: aparece também o nome do colaborador.",
              "alt": "Tela de ponto registrado com o nome do colaborador ocultado."
            },
            {
              "src": "assets/telas/biometria-senha-25.jpg",
              "legenda": "Com senha cadastrada, toque em “Usar senha” e digite o Código e a senha.",
              "alt": "Opção Usar senha destacada e tela para digitar código e senha."
            }
          ]
        }
      ],
      "fonteTelas": "Guia Rápido Nexti “Cadastro Biometria/Senha”, com nomes, códigos e senhas ocultados",
      "campos": [
        {
          "grupo": "Terminal na Mesa de operações",
          "termo": "Ícone “terminal”",
          "descricao": "Abre o painel Terminais do posto."
        },
        {
          "grupo": "Terminal na Mesa de operações",
          "termo": "Botão “+” e campo Terminais",
          "descricao": "Cadastra um novo terminal no posto. Digite o código, que começa com 7CBACC40, selecione o terminal e clique em “Confirmar”."
        },
        {
          "grupo": "Terminal na Mesa de operações",
          "termo": "Ícone de conexão",
          "descricao": "Verde: o terminal está com conexão. Vermelho: o terminal está sem conexão."
        },
        {
          "grupo": "Terminal na Mesa de operações",
          "termo": "Configurações",
          "descricao": "Abre as abas Vincular Biometria, Configurações e Senha temporária."
        },
        {
          "grupo": "Aba Vincular Biometria",
          "termo": "Liberar todos os colaboradores",
          "descricao": "Libera todos os colaboradores lotados no posto em que o terminal foi cadastrado. Eles ficam em lista no terminal para serem cadastrados."
        },
        {
          "grupo": "Aba Vincular Biometria",
          "termo": "Pesquisar Todos Colaboradores",
          "descricao": "Permite localizar um colaborador lotado em outro posto para cadastro da biometria/senha."
        },
        {
          "grupo": "Aba Vincular Biometria",
          "termo": "Selecione",
          "descricao": "Lista dos colaboradores lotados no posto, para selecionar para cadastro."
        },
        {
          "grupo": "Aba Vincular Biometria",
          "termo": "Registrar Biometria",
          "descricao": "Libera as opções Senha e Administrador."
        },
        {
          "grupo": "Aba Vincular Biometria",
          "termo": "Senha",
          "descricao": "Libera o colaborador para cadastrar uma senha para registro de ponto. O cadastro é feito no terminal."
        },
        {
          "grupo": "Aba Vincular Biometria",
          "termo": "Administrador",
          "descricao": "Libera o colaborador para acessar as configurações do terminal sem o uso do Código de Acesso."
        },
        {
          "grupo": "Aba Configurações",
          "termo": "Atualizar colaboradores",
          "descricao": "Vincula a biometria do colaborador no terminal, possibilitando o registro de ponto."
        },
        {
          "grupo": "Aba Configurações",
          "termo": "Gerar código",
          "descricao": "Gera o código que permite ao Supervisor/Responsável acessar o terminal para seguir o cadastro da biometria. Vale 1 hora, sempre em horário cheio."
        },
        {
          "grupo": "Aba Configurações",
          "termo": "Nome",
          "descricao": "Permite renomear o terminal, para um melhor controle."
        },
        {
          "grupo": "Aba Senha temporária",
          "termo": "Senha temporária e Senha válida até",
          "descricao": "Gera uma senha temporária para o colaborador registrar o ponto, com uma data fim de validade."
        },
        {
          "grupo": "Aba Senha temporária",
          "termo": "PIN e SENHA",
          "descricao": "Aparecem depois de gerar a senha temporária. O colaborador usa os dois no período definido."
        },
        {
          "grupo": "No terminal",
          "termo": "Engrenagem",
          "descricao": "Dá acesso às configurações do terminal, com o código gerado na Mesa de operações."
        },
        {
          "grupo": "No terminal",
          "termo": "Registro de Colaborador",
          "descricao": "Mostra a lista de colaboradores liberados para cadastro."
        },
        {
          "grupo": "No terminal",
          "termo": "Ícone de teclado",
          "descricao": "Aparece ao lado do nome do colaborador liberado para cadastro de senha."
        },
        {
          "grupo": "No terminal",
          "termo": "Código do colaborador",
          "descricao": "Código único gerado no cadastro da senha. Precisa ser anotado, porque é usado no registro de ponto. Em alguns casos, tem 5 dígitos."
        },
        {
          "grupo": "No terminal",
          "termo": "Usar senha",
          "descricao": "Registro de ponto com o Código e a senha cadastrada."
        }
      ],
      "checklist": [
        "O terminal aparece no posto, com o ícone de conexão verde.",
        "O colaborador foi liberado na aba Vincular Biometria.",
        "Em Configurações, Atualizar colaboradores foi executado.",
        "O código de acesso foi usado dentro da hora de validade.",
        "No cadastro da biometria, apareceu “Cadastro realizado com sucesso”.",
        "No cadastro da senha, o colaborador anotou o Código.",
        "No registro de ponto, apareceu “Ponto registrado” com o nome do colaborador."
      ],
      "faq": [],
      "materiais": [
        {
          "titulo": "Guia Rápido: Cadastro Biometria/Senha (dados ocultados)",
          "url": "materiais/guia-rapido-cadastro-biometria-senha.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": []
    },
    {
      "id": "ori-0004",
      "slug": "como-cadastrar-uma-sancao-disciplinar",
      "titulo": "Como cadastrar uma sanção disciplinar?",
      "modulo": "cadastros",
      "submodulos": [
        "sancao-disciplinar",
        "motivo-sancao-disciplinar",
        "politica-disciplinar",
        "sancao-disciplinar-aplicada"
      ],
      "status": "publicado",
      "revisao": "2026-11-12",
      "resumo": "Acompanhe as orientações para cadastrar motivos, sanções e políticas disciplinares e lançar a sanção aplicada ao colaborador no sistema Nexti.",
      "palavrasChave": [
        "sanção disciplinar",
        "cadastro sanção disciplinar",
        "motivo sanção disciplinar",
        "política disciplinar",
        "sanção disciplinar aplicada",
        "histórico de sanção disciplinar",
        "advertência",
        "suspensão",
        "punição",
        "colaborador"
      ],
      "finalidade": "",
      "preparacao": [
        "Cadastre antes as sanções disciplinares: a Política Disciplinar usa sanções já cadastradas no sistema.",
        "Para aplicar uma sanção, o colaborador precisa estar associado previamente a uma política disciplinar.",
        "Você precisa de acesso ao menu Cadastros, nas opções Motivo Sanção Disciplinar, Sanção Disciplinar, Política Disciplinar e Sanção Disciplinar Aplicada."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Cadastre os motivos",
          "texto": "Em Cadastro > Motivo Sanção Disciplinar, clique em “Novo”, informe o Nome do motivo e salve."
        },
        {
          "titulo": "Cadastre as sanções",
          "texto": "Em Cadastro > Sanção Disciplinar, clique em “Novo”, informe o Nome do tipo de sanção e salve."
        },
        {
          "titulo": "Cadastre a política disciplinar",
          "texto": "Em Cadastro > Política Disciplinar, clique em “Novo” e, na aba Política disciplinar, informe o Nome e o Início da política disciplinar. O Fim é opcional."
        },
        {
          "titulo": "Selecione as sanções da política",
          "texto": "Na aba Sanção disciplinar, digite e selecione as sanções disciplinares já cadastradas."
        },
        {
          "titulo": "Vincule os colaboradores",
          "texto": "Na aba Colaboradores, selecione colaboradores específicos ou use Vincular política disciplinar a todos os colaboradores. Depois, salve."
        },
        {
          "titulo": "Lance a sanção aplicada",
          "texto": "Em Cadastro > Sanção Disciplinar Aplicada, clique em “Novo” e informe o Colaborador, a Sanção disciplinar, o Motivo de sanção disciplinar e as datas de início e fim da punição."
        },
        {
          "titulo": "Complete e salve",
          "texto": "Se quiser, preencha a Observação e anexe um arquivo. Depois, clique em Salvar."
        },
        {
          "titulo": "Consulte as sanções aplicadas",
          "texto": "Consulte as sanções aplicadas ao colaborador na Mesa de operações ou em Cadastros > Colaborador, na aba Histórico de sanção disciplinar aplicada, onde também é possível aplicar uma sanção."
        }
      ],
      "atencao": [],
      "passos": [],
      "telas": [
        {
          "aba": "Motivo Sanção Disciplinar",
          "imagens": [
            {
              "src": "assets/telas/sancao-disciplinar-01.jpg",
              "legenda": "Em Cadastro > Motivo Sanção Disciplinar, clique em “Novo”.",
              "alt": "Lista de motivo de sanção disciplinar com o botão Novo destacado."
            },
            {
              "src": "assets/telas/sancao-disciplinar-02.jpg",
              "legenda": "Informe o Nome do motivo e salve.",
              "alt": "Tela Motivo de sanção disciplinar com o campo Nome destacado e exemplos de motivos."
            }
          ]
        },
        {
          "aba": "Sanção Disciplinar",
          "imagens": [
            {
              "src": "assets/telas/sancao-disciplinar-03.jpg",
              "legenda": "Em Cadastro > Sanção Disciplinar, clique em “Novo”.",
              "alt": "Lista de sanções disciplinares com o botão Novo destacado."
            },
            {
              "src": "assets/telas/sancao-disciplinar-04.jpg",
              "legenda": "Informe o Nome do tipo de sanção disciplinar e salve.",
              "alt": "Tela Sanção disciplinar com o campo Nome destacado e exemplos de sanções."
            }
          ]
        },
        {
          "aba": "Política Disciplinar",
          "imagens": [
            {
              "src": "assets/telas/sancao-disciplinar-05.jpg",
              "legenda": "Em Cadastro > Política Disciplinar, clique em “Novo”.",
              "alt": "Lista de políticas disciplinares com o botão Novo destacado."
            },
            {
              "src": "assets/telas/sancao-disciplinar-06.jpg",
              "legenda": "Na aba Política disciplinar, informe o Nome e o Início da política disciplinar. O Fim é opcional.",
              "alt": "Aba Política disciplinar com os campos Nome, Início e Fim da política disciplinar destacados."
            },
            {
              "src": "assets/telas/sancao-disciplinar-07.jpg",
              "legenda": "Na aba Sanção disciplinar, digite e selecione as sanções disciplinares já cadastradas.",
              "alt": "Aba Sanção disciplinar com o campo Selecione destacado."
            },
            {
              "src": "assets/telas/sancao-disciplinar-08.jpg",
              "legenda": "Na aba Colaboradores, selecione colaboradores específicos ou vincule a política a todos os colaboradores.",
              "alt": "Aba Colaboradores com o campo Colaborador e a opção Vincular política disciplinar a todos os colaboradores."
            }
          ]
        },
        {
          "aba": "Sanção Disciplinar Aplicada",
          "imagens": [
            {
              "src": "assets/telas/sancao-disciplinar-09.jpg",
              "legenda": "Em Cadastro > Sanção Disciplinar Aplicada, clique em “Novo” para lançar a sanção ao colaborador.",
              "alt": "Histórico de sanção disciplinar aplicada com o botão Novo destacado."
            },
            {
              "src": "assets/telas/sancao-disciplinar-10.jpg",
              "legenda": "Informe o Colaborador e digite e selecione a Sanção disciplinar e o Motivo de sanção disciplinar.",
              "alt": "Tela Sanção disciplinar aplicada com os campos Colaborador, Sanção disciplinar e Motivo de sanção disciplinar destacados."
            },
            {
              "src": "assets/telas/sancao-disciplinar-11.jpg",
              "legenda": "Informe a Data início da punição e a Data fim da punição.",
              "alt": "Campos Data início da punição e Data fim da punição destacados."
            },
            {
              "src": "assets/telas/sancao-disciplinar-12.jpg",
              "legenda": "Se quiser, preencha a Observação e anexe um arquivo. Depois, clique em Salvar.",
              "alt": "Campo Observação e botão Anexar arquivo destacados."
            }
          ]
        },
        {
          "aba": "Consulta",
          "imagens": [
            {
              "src": "assets/telas/sancao-disciplinar-13.jpg",
              "legenda": "Consulte as sanções aplicadas ao colaborador na Mesa de operações.",
              "alt": "Mesa de operações com o painel Política disciplinar do colaborador, com nomes ocultados."
            },
            {
              "src": "assets/telas/sancao-disciplinar-14.jpg",
              "legenda": "Em Cadastros > Colaborador, na aba Histórico de sanção disciplinar aplicada, também é possível aplicar uma sanção.",
              "alt": "Cadastro do colaborador com a aba Histórico de sanção disciplinar aplicada e os campos para aplicar uma sanção."
            },
            {
              "src": "assets/telas/sancao-disciplinar-15.jpg",
              "legenda": "Na mesma aba, consulte as sanções aplicadas ao colaborador.",
              "alt": "Lista de sanções aplicadas na aba Histórico de sanção disciplinar aplicada."
            }
          ]
        }
      ],
      "fonteTelas": "Guia Rápido Nexti “Cadastro Sanção Disciplinar”, com nomes de colaboradores ocultados",
      "campos": [
        {
          "grupo": "Motivo Sanção Disciplinar",
          "termo": "Nome",
          "descricao": "Obrigatório. Motivo para a aplicação da sanção disciplinar. Exemplos do guia: Não cumprimento de horário; Desídia no desempenho das respectivas funções; Insubordinação; Não exercício das atividades inerentes ao cargo; Imperícia, imprudência ou negligência no desempenho das atividades."
        },
        {
          "grupo": "Sanção Disciplinar",
          "termo": "Nome",
          "descricao": "Obrigatório. Tipo de sanção disciplinar que será aplicada. Exemplos do guia: Advertência verbal; Advertência por escrito; Suspensão; Demissão por justa causa."
        },
        {
          "grupo": "Política Disciplinar",
          "termo": "Nome",
          "descricao": "Obrigatório. Indica a qual grupo de colaboradores a política se aplica, por exemplo “Global”, “Sindicato X” ou “Sindicato Y”, já que uma empresa pode ter políticas disciplinares diferentes."
        },
        {
          "grupo": "Política Disciplinar",
          "termo": "Início da política disciplinar",
          "descricao": "Obrigatório. Data em que a política disciplinar entra em vigor no sistema."
        },
        {
          "grupo": "Política Disciplinar",
          "termo": "Fim da política disciplinar",
          "descricao": "Até quando a política fica disponível no sistema. Não é obrigatório."
        },
        {
          "grupo": "Política Disciplinar",
          "termo": "Aba Sanção disciplinar",
          "descricao": "Seleção das sanções disciplinares já cadastradas no sistema."
        },
        {
          "grupo": "Política Disciplinar",
          "termo": "Aba Colaboradores",
          "descricao": "Vincula a política a colaboradores específicos ou, com a opção Vincular política disciplinar a todos os colaboradores, a todos os colaboradores do ambiente."
        },
        {
          "grupo": "Sanção Disciplinar Aplicada",
          "termo": "Colaborador",
          "descricao": "Obrigatório. Colaborador que receberá a sanção disciplinar."
        },
        {
          "grupo": "Sanção Disciplinar Aplicada",
          "termo": "Sanção disciplinar",
          "descricao": "Obrigatório. Digite e selecione a sanção que será aplicada."
        },
        {
          "grupo": "Sanção Disciplinar Aplicada",
          "termo": "Motivo de sanção disciplinar",
          "descricao": "Digite e selecione o motivo da sanção disciplinar."
        },
        {
          "grupo": "Sanção Disciplinar Aplicada",
          "termo": "Data início e Data fim da punição",
          "descricao": "Obrigatórios. Período da punição."
        },
        {
          "grupo": "Sanção Disciplinar Aplicada",
          "termo": "Observação",
          "descricao": "Texto sobre a sanção disciplinar aplicada, com até 1000 caracteres."
        },
        {
          "grupo": "Sanção Disciplinar Aplicada",
          "termo": "Anexar arquivo",
          "descricao": "Anexa um arquivo referente à sanção. Arquivos compatíveis: Fotos, DOC, DOCX, PDF, XLS e XLSX."
        }
      ],
      "checklist": [
        "Os motivos e as sanções disciplinares necessários estão cadastrados.",
        "A política disciplinar tem Nome e Início preenchidos.",
        "As sanções disciplinares foram selecionadas na política.",
        "Os colaboradores foram vinculados à política, um a um ou todos de uma vez.",
        "O colaborador estava associado à política disciplinar antes de a sanção ser aplicada.",
        "No lançamento, Colaborador, Sanção disciplinar e as datas de início e fim da punição estão preenchidos.",
        "A sanção aplicada foi salva."
      ],
      "faq": [],
      "materiais": [
        {
          "titulo": "Guia Rápido: Cadastro Sanção Disciplinar (nomes ocultados)",
          "url": "materiais/guia-rapido-cadastro-sancao-disciplinar.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": []
    },
    {
      "id": "ori-0005",
      "slug": "quais-sao-os-tipos-de-usuario",
      "titulo": "Quais são os tipos de usuário?",
      "modulo": "cadastros",
      "submodulos": [
        "usuario"
      ],
      "status": "publicado",
      "revisao": "2026-11-12",
      "resumo": "Conheça os tipos de usuário do sistema Nexti, o que cada um pode acessar e as principais flags do cadastro de usuário.",
      "palavrasChave": [
        "tipos de usuários",
        "tipo de usuário",
        "usuário",
        "perfil",
        "permissões",
        "acesso",
        "administrador",
        "supervisor",
        "operador",
        "gestor",
        "flags"
      ],
      "finalidade": "O tipo de usuário define o que cada pessoa pode acessar e alterar no sistema Nexti. Ele é escolhido no campo Tipo, na tela Novo usuário / Editar usuário.\n\nEm Detalhes dos campos, abra “Tipos de usuário” para ver o que cada perfil acessa e “Principais flags do usuário” para ver as opções que liberam funções específicas. Na galeria, veja cada perfil no cadastro e o que ele visualiza no sistema.",
      "preparacao": [],
      "resumoProcedimento": [],
      "atencao": [],
      "passos": [],
      "telas": [
        {
          "aba": "Perfil",
          "imagens": [
            {
              "src": "assets/telas/tipos-de-usuario-01.jpg",
              "legenda": "Perfil Administrador: tipo selecionado no campo Tipo do cadastro do usuário.",
              "alt": "Tela Novo usuário / Editar usuário com o tipo Administrador destacado na lista Tipo e a descrição do perfil."
            },
            {
              "src": "assets/telas/tipos-de-usuario-03.jpg",
              "legenda": "Perfil Usuário: tipo selecionado no campo Tipo do cadastro do usuário.",
              "alt": "Tela Novo usuário / Editar usuário com o tipo Usuário destacado na lista Tipo e a descrição do perfil."
            },
            {
              "src": "assets/telas/tipos-de-usuario-05.jpg",
              "legenda": "Perfil Supervisor: tipo selecionado no campo Tipo do cadastro do usuário.",
              "alt": "Tela Novo usuário / Editar usuário com o tipo Supervisor destacado na lista Tipo e a descrição do perfil."
            },
            {
              "src": "assets/telas/tipos-de-usuario-07.jpg",
              "legenda": "Perfil Operador: tipo selecionado no campo Tipo do cadastro do usuário.",
              "alt": "Tela Novo usuário / Editar usuário com o tipo Operador destacado na lista Tipo e a descrição do perfil."
            },
            {
              "src": "assets/telas/tipos-de-usuario-09.jpg",
              "legenda": "Perfil Visualizador: tipo selecionado no campo Tipo do cadastro do usuário.",
              "alt": "Tela Novo usuário / Editar usuário com o tipo Visualizador destacado na lista Tipo e a descrição do perfil."
            },
            {
              "src": "assets/telas/tipos-de-usuario-11.jpg",
              "legenda": "Perfil Gestor: tipo selecionado no campo Tipo do cadastro do usuário.",
              "alt": "Tela Novo usuário / Editar usuário com o tipo Gestor destacado na lista Tipo e a descrição do perfil."
            },
            {
              "src": "assets/telas/tipos-de-usuario-13.jpg",
              "legenda": "Perfil Responsável: tipo selecionado no campo Tipo do cadastro do usuário.",
              "alt": "Tela Novo usuário / Editar usuário com o tipo Responsável destacado na lista Tipo e a descrição do perfil."
            },
            {
              "src": "assets/telas/tipos-de-usuario-15.jpg",
              "legenda": "Perfil Inspetor: tipo selecionado no campo Tipo do cadastro do usuário.",
              "alt": "Tela Novo usuário / Editar usuário com o tipo Inspetor destacado na lista Tipo e a descrição do perfil."
            },
            {
              "src": "assets/telas/tipos-de-usuario-17.jpg",
              "legenda": "Perfil Coordenador: tipo selecionado no campo Tipo do cadastro do usuário.",
              "alt": "Tela Novo usuário / Editar usuário com o tipo Coordenador destacado na lista Tipo e a descrição do perfil."
            },
            {
              "src": "assets/telas/tipos-de-usuario-19.jpg",
              "legenda": "Perfil Visualizador Dashboard: tipo selecionado no campo Tipo do cadastro do usuário.",
              "alt": "Tela Novo usuário / Editar usuário com o tipo Visualizador Dashboard destacado na lista Tipo e a descrição do perfil."
            },
            {
              "src": "assets/telas/tipos-de-usuario-21.jpg",
              "legenda": "Perfil Operacional: tipo selecionado no campo Tipo do cadastro do usuário.",
              "alt": "Tela Novo usuário / Editar usuário com o tipo Operacional destacado na lista Tipo e a descrição do perfil."
            },
            {
              "src": "assets/telas/tipos-de-usuario-23.jpg",
              "legenda": "Perfil Operador customizado: tipo selecionado no campo Tipo do cadastro do usuário.",
              "alt": "Tela Novo usuário / Editar usuário com o tipo Operador customizado destacado na lista Tipo e a descrição do perfil."
            },
            {
              "src": "assets/telas/tipos-de-usuario-25.jpg",
              "legenda": "Perfil Departamento Pessoal: tipo selecionado no campo Tipo do cadastro do usuário.",
              "alt": "Tela Novo usuário / Editar usuário com o tipo Departamento Pessoal destacado na lista Tipo e a descrição do perfil."
            },
            {
              "src": "assets/telas/tipos-de-usuario-27.jpg",
              "legenda": "Perfil Gerente: tipo selecionado no campo Tipo do cadastro do usuário.",
              "alt": "Tela Novo usuário / Editar usuário com o tipo Gerente destacado na lista Tipo e a descrição do perfil."
            },
            {
              "src": "assets/telas/tipos-de-usuario-29.jpg",
              "legenda": "Perfil Analista: tipo selecionado no campo Tipo do cadastro do usuário.",
              "alt": "Tela Novo usuário / Editar usuário com o tipo Analista destacado na lista Tipo e a descrição do perfil."
            },
            {
              "src": "assets/telas/tipos-de-usuario-31.jpg",
              "legenda": "Perfil Assistente: tipo selecionado no campo Tipo do cadastro do usuário.",
              "alt": "Tela Novo usuário / Editar usuário com o tipo Assistente destacado na lista Tipo e a descrição do perfil."
            }
          ]
        },
        {
          "aba": "Visualização",
          "imagens": [
            {
              "src": "assets/telas/tipos-de-usuario-02.jpg",
              "legenda": "Visualização do perfil Administrador: o que o usuário vê ao acessar o sistema.",
              "alt": "Tela do sistema como é vista por um usuário do perfil Administrador, com o menu disponível."
            },
            {
              "src": "assets/telas/tipos-de-usuario-04.jpg",
              "legenda": "Visualização do perfil Usuário: o que o usuário vê ao acessar o sistema.",
              "alt": "Tela do sistema como é vista por um usuário do perfil Usuário, com o menu disponível."
            },
            {
              "src": "assets/telas/tipos-de-usuario-06.jpg",
              "legenda": "Visualização do perfil Supervisor: o que o usuário vê ao acessar o sistema.",
              "alt": "Tela do sistema como é vista por um usuário do perfil Supervisor, com o menu disponível."
            },
            {
              "src": "assets/telas/tipos-de-usuario-08.jpg",
              "legenda": "Visualização do perfil Operador: o que o usuário vê ao acessar o sistema.",
              "alt": "Tela do sistema como é vista por um usuário do perfil Operador, com o menu disponível."
            },
            {
              "src": "assets/telas/tipos-de-usuario-10.jpg",
              "legenda": "Visualização do perfil Visualizador: o que o usuário vê ao acessar o sistema.",
              "alt": "Tela do sistema como é vista por um usuário do perfil Visualizador, com o menu disponível."
            },
            {
              "src": "assets/telas/tipos-de-usuario-12.jpg",
              "legenda": "Visualização do perfil Gestor: o que o usuário vê ao acessar o sistema.",
              "alt": "Tela do sistema como é vista por um usuário do perfil Gestor, com o menu disponível."
            },
            {
              "src": "assets/telas/tipos-de-usuario-14.jpg",
              "legenda": "Visualização do perfil Responsável: o que o usuário vê ao acessar o sistema.",
              "alt": "Tela do sistema como é vista por um usuário do perfil Responsável, com o menu disponível."
            },
            {
              "src": "assets/telas/tipos-de-usuario-16.jpg",
              "legenda": "Visualização do perfil Inspetor: o que o usuário vê ao acessar o sistema.",
              "alt": "Tela do sistema como é vista por um usuário do perfil Inspetor, com o menu disponível."
            },
            {
              "src": "assets/telas/tipos-de-usuario-18.jpg",
              "legenda": "Visualização do perfil Coordenador: o que o usuário vê ao acessar o sistema.",
              "alt": "Tela do sistema como é vista por um usuário do perfil Coordenador, com o menu disponível."
            },
            {
              "src": "assets/telas/tipos-de-usuario-20.jpg",
              "legenda": "Visualização do perfil Visualizador Dashboard: o que o usuário vê ao acessar o sistema.",
              "alt": "Tela do sistema como é vista por um usuário do perfil Visualizador Dashboard, com o menu disponível."
            },
            {
              "src": "assets/telas/tipos-de-usuario-22.jpg",
              "legenda": "Visualização do perfil Operacional: o que o usuário vê ao acessar o sistema.",
              "alt": "Tela do sistema como é vista por um usuário do perfil Operacional, com o menu disponível."
            },
            {
              "src": "assets/telas/tipos-de-usuario-24.jpg",
              "legenda": "Visualização do perfil Operador customizado: o que o usuário vê ao acessar o sistema.",
              "alt": "Tela do sistema como é vista por um usuário do perfil Operador customizado, com o menu disponível."
            },
            {
              "src": "assets/telas/tipos-de-usuario-26.jpg",
              "legenda": "Visualização do perfil Departamento Pessoal: o que o usuário vê ao acessar o sistema.",
              "alt": "Tela do sistema como é vista por um usuário do perfil Departamento Pessoal, com o menu disponível."
            },
            {
              "src": "assets/telas/tipos-de-usuario-28.jpg",
              "legenda": "Visualização do perfil Gerente: o que o usuário vê ao acessar o sistema.",
              "alt": "Tela do sistema como é vista por um usuário do perfil Gerente, com o menu disponível."
            },
            {
              "src": "assets/telas/tipos-de-usuario-30.jpg",
              "legenda": "Visualização do perfil Analista: o que o usuário vê ao acessar o sistema.",
              "alt": "Tela do sistema como é vista por um usuário do perfil Analista, com o menu disponível."
            },
            {
              "src": "assets/telas/tipos-de-usuario-32.jpg",
              "legenda": "Visualização do perfil Assistente: o que o usuário vê ao acessar o sistema.",
              "alt": "Tela do sistema como é vista por um usuário do perfil Assistente, com o menu disponível."
            }
          ]
        }
      ],
      "fonteTelas": "Guia Rápido Nexti “Tipos de Usuários”",
      "campos": [
        {
          "grupo": "Tipos de usuário",
          "termo": "1 - Administrador",
          "descricao": "Responsável pela administração da plataforma Nexti. Tem acesso a todos os módulos e permissão para realizar quaisquer alterações no sistema, desde tratativas de inconsistências até cadastros."
        },
        {
          "grupo": "Tipos de usuário",
          "termo": "2 - Usuário",
          "descricao": "Destinado aos colaboradores da empresa, com acesso restrito a notificações, cartão ponto e contracheque. Comunicações, avisos e convocações da empresa ficam na tela de notificações. Também permite registrar o ponto pelo aplicativo Nexti, se o colaborador tiver permissão. O acesso pode ser feito pelo aplicativo Nexti ou pela plataforma Web."
        },
        {
          "grupo": "Tipos de usuário",
          "termo": "3 - Supervisor",
          "descricao": "Acesso restrito à Mesa de Operações, com visibilidade somente sobre os seus postos. Não tem permissão para tratar inconsistências, que são uma demanda operacional com usuários específicos. É comum usar filtro de usuário para restringir a Mesa de Operações conforme a necessidade. Recebe por e-mail notificação de marcações inconsistentes dos subordinados, enviada quando o colaborador registra o ponto em um horário incoerente com a escala."
        },
        {
          "grupo": "Tipos de usuário",
          "termo": "5 - Operador",
          "descricao": "Um dos mais utilizados. Realiza as demandas operacionais da plataforma, principalmente a tratativa das inconsistências de colaboradores, seguida das ocorrências de terminais. Tem permissão na Mesa de operação e no Nexti Direct, para atendimento no chat."
        },
        {
          "grupo": "Tipos de usuário",
          "termo": "6 - Visualizador",
          "descricao": "Acesso restrito tanto na visualização quanto na permissão para alterar. É usado somente para visualizar a Mesa de operações, sem fazer nenhuma alteração no sistema. A principal função é monitorar o ambiente."
        },
        {
          "grupo": "Tipos de usuário",
          "termo": "7 - Gestor",
          "descricao": "Criado para gerenciar a plataforma Nexti. Acessa Dashboard, Mesa de Operações, Nexti Control, Movimentações em lote, Livro de Ocorrências e Relatórios. Não pode fazer alterações, como o Visualizador, mas tem disponíveis para consulta as informações relevantes para questões gerenciais."
        },
        {
          "grupo": "Tipos de usuário",
          "termo": "8 - Responsável",
          "descricao": "Tem todos os acessos de visualização de um administrador, mas apenas visualização: não edita nem cria cadastros. Acessa Dashboard, Mesa de Operações, Avisos e Convocações, Checklist, Nexti Control, Nexti Direct, Nexti Docs, Nexti Time, Cadastros, Movimentações em lote e Relatórios."
        },
        {
          "grupo": "Tipos de usuário",
          "termo": "9 - Inspetor",
          "descricao": "Acessa todos os relatórios de cartão ponto, para acompanhar as marcações de ponto dos seus colaboradores."
        },
        {
          "grupo": "Tipos de usuário",
          "termo": "10 - Coordenador",
          "descricao": "Pode realizar requisições de operação e acessa Dashboard, Mesa de Operações, Movimentações em lote e Relatórios. Não tem permissão para ajuste de ponto e não aceita requisições de operação: apenas envia."
        },
        {
          "grupo": "Tipos de usuário",
          "termo": "11 - Visualizador Dashboard",
          "descricao": "Acessa somente os Dashboards."
        },
        {
          "grupo": "Tipos de usuário",
          "termo": "12 - Operacional",
          "descricao": "Acessa somente a Mesa de operação e Movimentações em lote. Também acessa os lançamentos de Requisições, se estiver habilitado no ambiente."
        },
        {
          "grupo": "Tipos de usuário",
          "termo": "13 - Operador customizado",
          "descricao": "Acessa Mesa de Operações, Movimentações em lote e Relatórios. Também pode tratar ocorrências e inconsistências dos colaboradores na Mesa de Operações."
        },
        {
          "grupo": "Tipos de usuário",
          "termo": "14 - Departamento pessoal",
          "descricao": "Acessa Dashboard, Mesa de Operação, Nexti Time e Relatórios."
        },
        {
          "grupo": "Tipos de usuário",
          "termo": "18 - Gerente",
          "descricao": "Pode editar, adicionar e excluir nos módulos Dashboard, Mesa de operações, RH digital, Checklist, Movimentações em lote, Nexti Direct, Nexti Docs, Nexti Time, Modelo de Importação, Gestão de Ativos, Nexti Plus e Modelo de Exportação. No módulo Cadastros, pode editar, adicionar e excluir: área, cidade, escala, evento, feriado, filtro, grupo de escala, horário, motivo de ajuste, motivo de cobertura, motivo de ocorrência, motivo de sanção disciplinar, política disciplinar, requisição de colaborador, sanção disciplinar, sanção disciplinar aplicada, situação de ausência, turno de escala, usuários (todos os tipos, exceto administrador) e sindicato."
        },
        {
          "grupo": "Tipos de usuário",
          "termo": "19 - Analista",
          "descricao": "Pode editar, adicionar e excluir nos módulos Dashboard, Mesa de operações, RH digital, Checklist, Movimentações em lote, Nexti Direct e Nexti Docs. No módulo Cadastros, pode editar, adicionar e excluir em: Área, Bloqueio de postos, Escala, Evento, Feriado, Horário, Política Disciplinar, Posto (apenas excluir e adicionar coberturas recorrentes), Turno de escala, Usuários (alteração de todos, exceto administrador e gerente) e Sindicato."
        },
        {
          "grupo": "Tipos de usuário",
          "termo": "23 - Assistente",
          "descricao": "Pode editar, adicionar e excluir nos módulos Dashboard, Mesa de operações, RH digital, Movimentações em lote e Nexti Docs. No módulo Cadastros, pode editar, adicionar e excluir na aba Colaborador. Pode emitir todos os Relatórios."
        },
        {
          "grupo": "Tipos de usuário",
          "termo": "27 - Administrador Flex",
          "descricao": "Destinado a clientes que possuem apenas o hub de benefícios (Nexti Club). Acessa Relatório do Nexti Club, Cadastro de Colaborador e Usuário."
        },
        {
          "grupo": "Tipos de usuário",
          "termo": "29 - Beneficiário Flex",
          "descricao": "Criado para dependentes de colaboradores ou pessoas que acessam exclusivamente o clube de benefícios. Uso com dependentes: ao ativar a flag “Ativar Nexti Club” no cadastro de dependentes, o dependente recebe acesso ao clube como Beneficiário Flex."
        },
        {
          "grupo": "Principais flags do usuário",
          "termo": "Ajuste de ponto",
          "descricao": "Permite justificar o ponto; Permite justificar o ponto na mesa de operações; Permite Justificativas em Lote; Permitir o ajuste da data de referência na justificativa de ponto."
        },
        {
          "grupo": "Principais flags do usuário",
          "termo": "Registro de ponto pelo aplicativo (online e offline)",
          "descricao": "Permite marcação mobile; Permite marcação offline (Android); Permite marcação offline (Ios)."
        },
        {
          "grupo": "Principais flags do usuário",
          "termo": "Localização e foto no registro pelo aplicativo",
          "descricao": "Exige foto marcação celular; Exige localização marcação celular."
        },
        {
          "grupo": "Principais flags do usuário",
          "termo": "Registro de ponto pelo sistema Web",
          "descricao": "Permite marcação Web; Exige foto marcação web; Exige localização marcação web."
        },
        {
          "grupo": "Principais flags do usuário",
          "termo": "Nexti Control V1 e V2",
          "descricao": "Habilitar Nexti Control V1; Acesso a tarefas do tipo operacional - Control Mobile V2; Acesso a tarefas do tipo supervisor - Control Mobile V2; Visualizar todas as não conformidades geradas pelo Control."
        },
        {
          "grupo": "Principais flags do usuário",
          "termo": "Solicitação de justificativa de ponto pelo aplicativo",
          "descricao": "Habilitar a solicitação de justificativa de ponto."
        },
        {
          "grupo": "Principais flags do usuário",
          "termo": "Módulos de gestão pelo aplicativo",
          "descricao": "Habilitar módulos Gestão de coberturas e Gestão de trocas; Habilitar módulo Gestão de Biometria Facial no aplicativo; Habilitar módulo Gestão de terminais no aplicativo."
        },
        {
          "grupo": "Principais flags do usuário",
          "termo": "Requisição de operação",
          "descricao": "Permite aprovar requisição de operação; Permite aprovar requisição do colaborador na mesa de operações; Autorizar instantaneamente a requisição de operação."
        },
        {
          "grupo": "Principais flags do usuário",
          "termo": "Cadastro da biometria facial pelo Gestor",
          "descricao": "Permitir cadastrar biometria facial."
        },
        {
          "grupo": "Principais flags do usuário",
          "termo": "Solicitação da própria biometria facial pelo aplicativo",
          "descricao": "Habilitar registro de ponto por reconhecimento facial no celular; Permite fazer o próprio cadastro da biometria facial pelo celular."
        },
        {
          "grupo": "Principais flags do usuário",
          "termo": "Análise das solicitações de justificativa de ponto",
          "descricao": "Permite analisar as solicitações de justificativa de ponto em lote na web; Permite analisar as solicitações de justificativa de ponto na web."
        }
      ],
      "checklist": [],
      "faq": [],
      "materiais": [
        {
          "titulo": "Guia Rápido: Tipos de Usuários (login ocultado)",
          "url": "materiais/guia-rapido-tipos-de-usuarios.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": []
    },
    {
      "id": "ori-0006",
      "slug": "como-configurar-o-dashboard",
      "titulo": "Como configurar o Dashboard?",
      "modulo": "dashboard",
      "submodulos": [
        "dashboard"
      ],
      "status": "publicado",
      "revisao": "2026-11-12",
      "resumo": "Acompanhe as orientações para montar o Dashboard com widgets, salvar, compartilhar, definir a atualização e aplicar filtros.",
      "palavrasChave": [
        "dashboard",
        "painel",
        "configurar dashboard",
        "widgets",
        "customizar",
        "salvar",
        "salvar e compartilhar",
        "compartilhar",
        "atualização",
        "filtros",
        "cliente",
        "unidade de negócio",
        "posto",
        "empresa",
        "data",
        "meta",
        "resultados"
      ],
      "finalidade": "O dashboard é um painel visual personalizado para divulgação e acompanhamento da evolução dos resultados em relação à meta estabelecida, em apenas uma tela.\n\nPontos positivos apresentados no guia: customizável, monitorar resultados e organização.",
      "preparacao": [],
      "resumoProcedimento": [
        {
          "titulo": "Acesse o Dashboard",
          "texto": "No menu, clique em “Dashboard”."
        },
        {
          "titulo": "Escolha os widgets",
          "texto": "Na área Widgets, escolha os widgets para montar o seu dashboard. Os diversos widgets permitem customizar vários tipos de dashboard."
        },
        {
          "titulo": "Salve o dashboard",
          "texto": "Ao terminar a customização, clique em “Salvar” e escolha Salvar, que fica disponível somente para o seu usuário, ou Salvar e compartilhar, que salva e deixa o dashboard disponível para outros usuários."
        },
        {
          "titulo": "Defina o tempo de atualização",
          "texto": "Escolha de quanto em quanto tempo as informações do Dashboard são atualizadas: 5, 10, 15 ou 30 minutos, ou Nunca."
        },
        {
          "titulo": "Aplique os filtros",
          "texto": "No ícone de filtro, filtre por Cliente, Unidade de negócio, Posto, Empresa e Data e clique em “Aplicar filtros”."
        }
      ],
      "atencao": [],
      "passos": [],
      "telas": [
        {
          "aba": "Como Configurar?",
          "imagens": [
            {
              "src": "assets/telas/dashboard-01.jpg",
              "legenda": "Clique em “Dashboard” no menu. À direita, a área Widgets lista os widgets disponíveis para montar o dashboard.",
              "alt": "Menu lateral com a opção Dashboard destacada e a lista de widgets à direita."
            },
            {
              "src": "assets/telas/dashboard-02.jpg",
              "legenda": "Depois de montar o dashboard, clique em “Salvar” e escolha Salvar, que fica disponível só para o seu usuário, ou Salvar e compartilhar, que deixa o dashboard disponível para outros usuários.",
              "alt": "Botão Salvar aberto com as opções Salvar e Salvar e compartilhar."
            },
            {
              "src": "assets/telas/dashboard-03.jpg",
              "legenda": "Defina o tempo para as informações do Dashboard serem atualizadas: 5, 10, 15 ou 30 minutos, ou Nunca.",
              "alt": "Lista de tempo de atualização aberta, com as opções de 5 a 30 minutos e Nunca."
            },
            {
              "src": "assets/telas/dashboard-04.jpg",
              "legenda": "No ícone de filtro, filtre por Cliente, Unidade de negócio, Posto, Empresa e Data e clique em “Aplicar filtros”.",
              "alt": "Painel de filtros com os campos Cliente, Unidade de negócio, Posto, Empresa e Data."
            }
          ]
        },
        {
          "aba": "Exemplo Dashboard",
          "imagens": [
            {
              "src": "assets/telas/dashboard-13.jpg",
              "legenda": "Exemplo de dashboard “Inconsistencias”, com indicadores de colaboradores e rankings de inconsistências. Nomes ocultados.",
              "alt": "Exemplo de dashboard com quatro indicadores e três rankings de inconsistências, com nomes ocultados."
            },
            {
              "src": "assets/telas/dashboard-14.jpg",
              "legenda": "Exemplo de dashboard “Nexti Control”, com tempo de deslocamento, visitas por colaborador e rankings de visitas. Nomes ocultados.",
              "alt": "Exemplo de dashboard de visitas do Nexti Control, com nomes ocultados."
            },
            {
              "src": "assets/telas/dashboard-15.jpg",
              "legenda": "Exemplo de dashboard “Registros Ponto”, com total de registros por tipo e registros por dia.",
              "alt": "Exemplo de dashboard com gráfico de pizza de registros por tipo e gráfico de barras de registros por dia."
            },
            {
              "src": "assets/telas/dashboard-16.jpg",
              "legenda": "Exemplo de dashboard “Nexti Direct”, com atendimentos, tempos médios e gráficos por atendente e por grupo e assunto. Nome ocultado.",
              "alt": "Exemplo de dashboard de atendimentos do Nexti Direct, com nome ocultado na legenda."
            }
          ]
        }
      ],
      "fonteTelas": "Guia Rápido Nexti “Dashboard”, com nomes ocultados nos exemplos",
      "campos": [
        {
          "grupo": "Configuração do Dashboard",
          "termo": "Widgets",
          "descricao": "Lista de widgets disponíveis para montar o dashboard. O que cada um mostra está em “Quais são os widgets do Dashboard?”."
        },
        {
          "grupo": "Configuração do Dashboard",
          "termo": "Salvar",
          "descricao": "Salva o dashboard, que fica disponível somente para o usuário em específico."
        },
        {
          "grupo": "Configuração do Dashboard",
          "termo": "Salvar e compartilhar",
          "descricao": "Salva o dashboard e deixa disponível para que outros usuários utilizem."
        },
        {
          "grupo": "Configuração do Dashboard",
          "termo": "Tempo de atualização",
          "descricao": "Define o tempo necessário para que as informações do Dashboard sejam atualizadas. Opções na tela: 5 Minutos, 10 Minutos, 15 Minutos, 30 Minutos e Nunca."
        },
        {
          "grupo": "Filtros",
          "termo": "Cliente, Unidade de negócio, Posto e Empresa",
          "descricao": "Filtram as informações do Dashboard pelo local ou pela empresa. Digite o nome no campo correspondente."
        },
        {
          "grupo": "Filtros",
          "termo": "Data",
          "descricao": "Filtra as informações pelo período, com data inicial e final."
        },
        {
          "grupo": "Filtros",
          "termo": "Limpar filtros e Aplicar filtros",
          "descricao": "Botões para limpar os filtros preenchidos ou aplicá-los ao Dashboard."
        }
      ],
      "checklist": [
        "Os widgets desejados foram adicionados ao dashboard.",
        "O dashboard foi salvo com a opção certa: Salvar, só para o seu usuário, ou Salvar e compartilhar, para outros usuários.",
        "O tempo de atualização está definido.",
        "Os filtros aplicados correspondem ao que você quer acompanhar."
      ],
      "faq": [],
      "materiais": [
        {
          "titulo": "Guia Rápido: Dashboard (nomes ocultados)",
          "url": "materiais/guia-rapido-dashboard.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": [
        "ori-0007"
      ]
    },
    {
      "id": "ori-0007",
      "slug": "quais-sao-os-widgets-do-dashboard",
      "titulo": "Quais são os widgets do Dashboard?",
      "modulo": "dashboard",
      "submodulos": [
        "dashboard"
      ],
      "status": "publicado",
      "revisao": "2026-11-12",
      "resumo": "Conheça os widgets disponíveis para montar o Dashboard e o que cada um mostra.",
      "palavrasChave": [
        "widgets",
        "dashboard",
        "indicadores",
        "gráfico de pizza",
        "gráfico de barras",
        "ranking",
        "hora extra",
        "banco de horas",
        "inconsistências",
        "atestados",
        "Direct",
        "Nexti Control",
        "visitas",
        "requisições de operações",
        "colaboradores ociosos",
        "terminais conectados",
        "usuários do aplicativo",
        "quadro de pessoal",
        "falta de efetivo",
        "possíveis faltantes"
      ],
      "finalidade": "O Dashboard é montado com widgets. Cada widget mostra um indicador, um gráfico ou um ranking.\n\nEm Detalhes dos campos, os widgets estão agrupados pelo tipo de ícone que aparece na lista de widgets do sistema: indicadores numéricos, gráficos de pizza, gráficos de barras, listas e rankings e percentuais. As descrições são as do Guia Rápido.",
      "preparacao": [],
      "resumoProcedimento": [],
      "atencao": [
        "Requisições Aprovadas, Requisições Pendentes e Requisições Recusadas mostram a quantidade atual, independente do filtro de data aplicado.",
        "Colaboradores ociosos mostra a porcentagem atual, independente da data aplicada: a ociosidade é calculada na data de hoje.",
        "Online/Em operação: no horário de almoço, o colaborador só é contabilizado após o retorno."
      ],
      "passos": [],
      "telas": [
        {
          "aba": "Widgets",
          "imagens": [
            {
              "src": "assets/telas/dashboard-05.jpg",
              "legenda": "Widgets Atendimentos, Colaboradores, Colaboradores Ausentes, Colaboradores que deveriam estar online, Em Atendimento, Em espera e Encerrando.",
              "alt": "Sete widgets com a descrição de cada um em balões."
            },
            {
              "src": "assets/telas/dashboard-06.jpg",
              "legenda": "Widgets Falta de efetivo, Finalizados, Online/Em operação, Possíveis faltantes, Postos, Requisições Aprovadas e Requisições Pendentes.",
              "alt": "Sete widgets com a descrição de cada um em balões."
            },
            {
              "src": "assets/telas/dashboard-07.jpg",
              "legenda": "Widgets Requisições Recusadas, Tempo Médio de Atendimento - Direct, Tempo Médio de Espera - Direct, Vagas, Atendimentos do Direct por atendente, Atendimentos do Direct por grupo e assunto e Banco de Horas.",
              "alt": "Sete widgets com a descrição de cada um em balões."
            },
            {
              "src": "assets/telas/dashboard-08.jpg",
              "legenda": "Widgets Quadro de Pessoal, Quadro de Pessoal Por Situação, Quantidade de dias por tipo situação de ausência, Total de registros por tipo, Registros por dia, Resultados totais de hora extra e Visitas por colaborador.",
              "alt": "Sete widgets de gráficos com a descrição de cada um em balões."
            },
            {
              "src": "assets/telas/dashboard-09.jpg",
              "legenda": "Widgets Eventos de apuração, Hora Extra e rankings de CIDs, clientes, colaboradores e médicos.",
              "alt": "Sete widgets de lista e ranking com a descrição de cada um em balões."
            },
            {
              "src": "assets/telas/dashboard-10.jpg",
              "legenda": "Rankings de postos, clientes e colaboradores com horas extras, inconsistências e visitas.",
              "alt": "Sete widgets de ranking com a descrição de cada um em balões."
            },
            {
              "src": "assets/telas/dashboard-11.jpg",
              "legenda": "Widgets de visitas por unidade de negócios, saldo de banco de horas, tempo de deslocamento, tempo médio de atendimento de ocorrência e total de atestados.",
              "alt": "Sete widgets de lista com a descrição de cada um em balões."
            },
            {
              "src": "assets/telas/dashboard-12.jpg",
              "legenda": "Widgets Colaboradores ociosos, Terminais conectados e Usuários do aplicativo.",
              "alt": "Três widgets de percentual com a descrição de cada um em balões."
            }
          ]
        }
      ],
      "fonteTelas": "Guia Rápido Nexti “Dashboard”",
      "campos": [
        {
          "grupo": "Indicadores numéricos",
          "termo": "Atendimentos",
          "descricao": "Inclui os atendimentos em aberto, na fila e encerrados."
        },
        {
          "grupo": "Indicadores numéricos",
          "termo": "Colaboradores",
          "descricao": "Quantidade de colaboradores que estão ativos no ambiente (não inclui demitidos/removidos)."
        },
        {
          "grupo": "Indicadores numéricos",
          "termo": "Colaboradores Ausentes",
          "descricao": "Total de colaboradores que possuem algum tipo de “Ausência” lançada no sistema."
        },
        {
          "grupo": "Indicadores numéricos",
          "termo": "Colaboradores que deveriam estar online",
          "descricao": "Total de colaboradores que devem estar online: todos que possuem escala no dia."
        },
        {
          "grupo": "Indicadores numéricos",
          "termo": "Em Atendimento",
          "descricao": "Total de colaboradores aguardando atendimento no Direct."
        },
        {
          "grupo": "Indicadores numéricos",
          "termo": "Em espera",
          "descricao": "Total de colaboradores aguardando atendimento no Direct."
        },
        {
          "grupo": "Indicadores numéricos",
          "termo": "Encerrando",
          "descricao": "Total de postos que estão encerrando no Nexti (quando cadastrada data fim no posto)."
        },
        {
          "grupo": "Indicadores numéricos",
          "termo": "Falta de efetivo",
          "descricao": "De forma geral, através da mesa de operações (o relatório de falta de efetivo calcula a falta de efetivo pelas vagas que estejam sem efetivo)."
        },
        {
          "grupo": "Indicadores numéricos",
          "termo": "Finalizados",
          "descricao": "Total de atendimentos finalizados no Direct."
        },
        {
          "grupo": "Indicadores numéricos",
          "termo": "Online/Em operação",
          "descricao": "Total de colaboradores que estão “online”, ou seja, registraram o ponto. No horário de almoço, o colaborador só é contabilizado após o retorno."
        },
        {
          "grupo": "Indicadores numéricos",
          "termo": "Possíveis faltantes",
          "descricao": "Traz o número de colaboradores que geraram inconsistência de não registro no dia (sem nenhuma marcação no dia)."
        },
        {
          "grupo": "Indicadores numéricos",
          "termo": "Postos",
          "descricao": "Total de postos ativos no ambiente (não inclui inativos/removidos)."
        },
        {
          "grupo": "Indicadores numéricos",
          "termo": "Requisições Aprovadas",
          "descricao": "Quantidade de requisições de operações aprovadas atualmente, independente do filtro de data aplicado."
        },
        {
          "grupo": "Indicadores numéricos",
          "termo": "Requisições Pendentes",
          "descricao": "Quantidade de requisições de operações abertas atualmente, independente do filtro de data aplicado."
        },
        {
          "grupo": "Indicadores numéricos",
          "termo": "Requisições Recusadas",
          "descricao": "Quantidade de requisições de operações recusadas atualmente, independente do filtro de data aplicado."
        },
        {
          "grupo": "Indicadores numéricos",
          "termo": "Tempo Médio de Atendimento - Direct",
          "descricao": "Tempo médio de todos os atendimentos no Direct."
        },
        {
          "grupo": "Indicadores numéricos",
          "termo": "Tempo Médio de Espera - Direct",
          "descricao": "Tempo médio de todos os colaboradores que estão em espera aguardando atendimento no Direct."
        },
        {
          "grupo": "Indicadores numéricos",
          "termo": "Vagas",
          "descricao": "Quantidade de vagas no posto (cadastrada em CADASTRO > POSTO)."
        },
        {
          "grupo": "Gráficos de pizza",
          "termo": "Atendimentos do Direct por atendente",
          "descricao": "Total de atendimentos feitos por atendente no Direct, em gráfico de pizza."
        },
        {
          "grupo": "Gráficos de pizza",
          "termo": "Atendimentos do Direct por grupo e assunto",
          "descricao": "Total de atendimentos por grupo e assunto, em gráfico de pizza."
        },
        {
          "grupo": "Gráficos de pizza",
          "termo": "Banco de Horas",
          "descricao": "Total de crédito e débito de banco de horas, em gráfico de pizza."
        },
        {
          "grupo": "Gráficos de pizza",
          "termo": "Quadro de Pessoal",
          "descricao": "Gráfico de pizza com a quantidade de colaboradores com a “situação” trabalhando e a quantidade de ausências justificadas e injustificadas (situação informada no cadastro de COLABORADOR, na aba “Outros”)."
        },
        {
          "grupo": "Gráficos de pizza",
          "termo": "Quadro de Pessoal Por Situação",
          "descricao": "Gráfico de pizza com a quantidade de colaboradores com a “situação” trabalhando e a quantidade de ausências, especificando a situação de ausência (situação informada no cadastro de COLABORADOR, na aba “Outros”)."
        },
        {
          "grupo": "Gráficos de pizza",
          "termo": "Quantidade de dias por tipo situação de ausência",
          "descricao": "Soma dos dias separados por situação de ausência."
        },
        {
          "grupo": "Gráficos de pizza",
          "termo": "Total de registros por tipo",
          "descricao": "Total de registros por tipo, de todo o período, em gráfico de pizza."
        },
        {
          "grupo": "Gráficos de barras",
          "termo": "Registros por dia",
          "descricao": "Quantidade de registros e inconsistências por dia, separados por tipo."
        },
        {
          "grupo": "Gráficos de barras",
          "termo": "Resultados totais de hora extra",
          "descricao": "Gráfico comparando a quantidade de eventos de horas extras realizados durante o período aplicado no filtro (por exemplo: 20h de hora extra, 10h de hora extra em feriado)."
        },
        {
          "grupo": "Gráficos de barras",
          "termo": "Visitas por colaborador",
          "descricao": "Total de visitas realizadas por colaborador com o módulo Nexti Control."
        },
        {
          "grupo": "Listas e rankings",
          "termo": "Eventos de apuração",
          "descricao": "Soma de horas de todos os eventos de apuração gerados, separada por colaborador, dentro dos dias aplicados no filtro."
        },
        {
          "grupo": "Listas e rankings",
          "termo": "Hora Extra",
          "descricao": "Total de horas extras por colaborador dentro dos dias aplicados no filtro."
        },
        {
          "grupo": "Listas e rankings",
          "termo": "Ranking de CIDs mais usados em ausências",
          "descricao": "Ranking com os CIDs mais utilizados em ausências entre os dias aplicados no filtro."
        },
        {
          "grupo": "Listas e rankings",
          "termo": "Ranking de Clientes com horas extras",
          "descricao": "Ranking com os clientes e as quantidades de horas extras realizadas entre os dias aplicados no filtro."
        },
        {
          "grupo": "Listas e rankings",
          "termo": "Ranking de Clientes que mais possuem dias com mais de 2 horas extras",
          "descricao": "Ranking com os clientes com mais dias com mais de 2 horas extras no dia, especificando a quantidade de dias por cliente."
        },
        {
          "grupo": "Listas e rankings",
          "termo": "Ranking de Colaboradores que mais possuem dias com mais de 2 horas extras",
          "descricao": "Ranking com os colaboradores com mais dias com mais de 2 horas extras no dia, especificando a quantidade de dias por colaborador."
        },
        {
          "grupo": "Listas e rankings",
          "termo": "Ranking de Médicos que mais lançaram ausência",
          "descricao": "Ranking de quantidade de ausências separado por médico (médico cadastrado em CADASTRO > MÉDICO e vinculado à ausência quando necessário)."
        },
        {
          "grupo": "Listas e rankings",
          "termo": "Ranking de Postos com horas extras",
          "descricao": "Quantidade de horas extras separada por posto, trazendo o número de horas referente a cada posto."
        },
        {
          "grupo": "Listas e rankings",
          "termo": "Ranking de Postos que mais possuem dias com mais de 2 horas extras",
          "descricao": "Quantidade de dias em que houve mais de 2 horas extras em um posto."
        },
        {
          "grupo": "Listas e rankings",
          "termo": "Ranking de clientes com inconsistências",
          "descricao": "Total de inconsistências, considerando mesmo as que já foram tratadas."
        },
        {
          "grupo": "Listas e rankings",
          "termo": "Ranking de colaboradores com inconsistências",
          "descricao": "Total de inconsistências, considerando mesmo as que já foram tratadas."
        },
        {
          "grupo": "Listas e rankings",
          "termo": "Ranking de colaboradores com mais visitas",
          "descricao": "Visitas realizadas separadas por colaborador (visitas no módulo Nexti Control)."
        },
        {
          "grupo": "Listas e rankings",
          "termo": "Ranking de postos com inconsistências",
          "descricao": "Total de inconsistências tratadas e não tratadas em um período de tempo."
        },
        {
          "grupo": "Listas e rankings",
          "termo": "Ranking de visitas em postos",
          "descricao": "Ranking de postos que mais receberam visitas entre as datas informadas no filtro (visitas no módulo Nexti Control)."
        },
        {
          "grupo": "Listas e rankings",
          "termo": "Ranking de visitas por unidade de negócios",
          "descricao": "Ranking de unidades de negócio que mais receberam visitas entre as datas informadas no filtro (visitas no módulo Nexti Control)."
        },
        {
          "grupo": "Listas e rankings",
          "termo": "Saldo de banco de horas",
          "descricao": "Traz, do maior para o menor, o saldo de banco de horas acumulado do colaborador entre as duas datas informadas no filtro, ao lado de seu nome."
        },
        {
          "grupo": "Listas e rankings",
          "termo": "Tempo de deslocamento",
          "descricao": "Ranking de tempo de deslocamento das visitas realizadas por colaborador entre as datas informadas no filtro (visitas no módulo Nexti Control)."
        },
        {
          "grupo": "Listas e rankings",
          "termo": "Tempo médio de atendimento de ocorrência",
          "descricao": "Tempo médio de atendimento de ocorrência (tempo entre o clique em “assumir” até “finalizar” ou “desistir”)."
        },
        {
          "grupo": "Listas e rankings",
          "termo": "Total de atestados por cliente",
          "descricao": "Total de atestados lançados por cliente (somente os tipos de ausências “Atestado”) entre as datas informadas no filtro."
        },
        {
          "grupo": "Listas e rankings",
          "termo": "Total de atestados por colaborador",
          "descricao": "Total de atestados lançados por colaborador (somente os tipos de ausências “Atestado”) entre as datas informadas no filtro."
        },
        {
          "grupo": "Listas e rankings",
          "termo": "Total de atestados por posto",
          "descricao": "Total de atestados lançados por posto (somente os tipos de ausências “Atestado”) entre as datas informadas no filtro."
        },
        {
          "grupo": "Percentuais",
          "termo": "Colaboradores ociosos",
          "descricao": "Porcentagem atual, independente da data aplicada, de colaboradores ociosos no filtro de local aplicado: colaboradores cujo posto tem o “tipo de serviço” com a flag “controla ociosidade” cadastrada e que não estão realizando nenhum tipo de cobertura. A ociosidade é na data de hoje: se o colaborador tem uma cobertura agendada para amanhã, ele ainda está ocioso hoje."
        },
        {
          "grupo": "Percentuais",
          "termo": "Terminais conectados",
          "descricao": "Informa a quantidade de terminais que estão “Conectados”, junto com um percentual."
        },
        {
          "grupo": "Percentuais",
          "termo": "Usuários do aplicativo",
          "descricao": "Informa quantos usuários possuem o aplicativo do Nexti no mobile, junto com um percentual."
        }
      ],
      "checklist": [],
      "faq": [],
      "materiais": [
        {
          "titulo": "Guia Rápido: Dashboard (nomes ocultados)",
          "url": "materiais/guia-rapido-dashboard.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": [
        "ori-0006"
      ]
    },
    {
      "id": "ori-0008",
      "slug": "requisicao-de-operacao",
      "titulo": "Como fazer uma requisição de operação?",
      "modulo": "mesa-de-operacoes",
      "submodulos": [
        "requisicao-de-operacao"
      ],
      "status": "publicado",
      "revisao": "2026-11-13",
      "resumo": "Guia Rápido Requisição de operação, apresentado página a página, como no material original.",
      "palavrasChave": [
        "requisição",
        "operação",
        "pedido",
        "solicitação"
      ],
      "finalidade": "",
      "preparacao": [],
      "resumoProcedimento": [],
      "passos": [],
      "telas": [
        {
          "aba": "Requisição de operação",
          "imagens": [
            {
              "src": "assets/telas/requisicao-de-operacao-01.jpg",
              "legenda": "Página 1 de 23. Guia Rápido Requisição de operações nexti",
              "alt": "Página 1 do Guia Rápido Requisição de operação."
            },
            {
              "src": "assets/telas/requisicao-de-operacao-02.jpg",
              "legenda": "Página 2 de 23. Nexti Prime Flags complementares Como solicitar Como aprovar Relatórios",
              "alt": "Página 2 do Guia Rápido Requisição de operação."
            },
            {
              "src": "assets/telas/requisicao-de-operacao-03.jpg",
              "legenda": "Página 3 de 23. O que é a requisição de operações? Este recurso foi criado para que os supervisores possam lançar requisições de coberturas e movimentações de seus subordinados, que passarão pela análise e aprovação da Mesa de Operações e validada no Nexti.",
              "alt": "Página 3 do Guia Rápido Requisição de operação."
            },
            {
              "src": "assets/telas/requisicao-de-operacao-04.jpg",
              "legenda": "Página 4 de 23. Permissões necessárias nexdi Para que o responsável tenha acesso a aba de requisições de operações é necessário: e Configurações>habilitar flag “Habilitar requisição de operação\" para que os responsáveis tenham a visualização e Flag“Habilitar módulos Gestão de coberturas e Gestão de trocas” habilitada no usuário e Casosejaum usuário que vai aprovar requisições, ter a flag “Permite aprovar requisição de operação\" habilitada no usuário. e Casoaflag“Autorizar instantaneamente a requisição de operação\" esteja assinada no usuário as solicitações enviadas pela Web e aplicativo são aprovadas instantaneamente.",
              "alt": "Página 4 do Guia Rápido Requisição de operação."
            },
            {
              "src": "assets/telas/requisicao-de-operacao-05.jpg",
              "legenda": "Página 5 de 23. E man Flags complementares Configurações do Sistema rolerância antes * Telerância após * L Solictar comentário no ajuste de posto — o Hebiltar requisição de cperação O-l——— L FFaar periodo de dias revoseivos na triação de requisição de operação v sitema me O aa Iníco da comperência * Finalda competência (Comperência aberta F LS s s Habiltar saldo do mês no sp Habiltar voca de senha no primero acesso 20 a99 Hsbitar requinção de operação * Sário acessar as configuraç: a e clicar em “Habilitar",
              "alt": "Página 5 do Guia Rápido Requisição de operação."
            },
            {
              "src": "assets/telas/requisicao-de-operacao-06.jpg",
              "legenda": "Página 6 de 23. Flags complementares nexti Ainda em Configurações do sistema acesse a aba “Mesa de operações\" e localize Gestão de movimentação, por meio dessa aba é possível realizar configurações referente às requisições lançadas através da Web. e Nãoexigeaprovação Todas as movimentações solicitadas são aprovadas instantaneamente. e  ExigeAprovação e bloqueia operação Todas as movimentações lançadas são bloqueadas e necessitam de aprovação para ser validadas no ponto do colaborador e ExigeAprovação e |libera a operação Todas as movimentações solicitadas são lançadas e precisam ser aprovadas posteriormente",
              "alt": "Página 6 do Guia Rápido Requisição de operação."
            },
            {
              "src": "assets/telas/requisicao-de-operacao-07.jpg",
              "legenda": "Página 7 de 23. ES Flags complementares Configurações do Sistema (Configure as informações do seu sistema ou edite o conteúdojá cadastrado. Prinipal —APIdeintegração — Mesadeoperações — Weoviews — Direct Permitir lotar com cargo distinto; L Permitir lotar com escala distinta; o Permitir lotar com turno de escala distinto: Convol — Bancodehoras — Time Permitir lotar com grupo de cargo distinto; : Permitir Jotar com grupo de escala distinto; J “Atualizar vagas conforme quadro de vagas: o 21 rGestão de Movimentação (Cobertura de Posto: Não 2xige aprovação (Cobertura de colaborador; ) Não 2xige aprovação Troca de horário; Não sxige aprovação Inversão de escala: Ige aprovação Troca de escala:; (O) Não sxige aprovação Troca de posto: (6) Não zxige aprovação Ausência: 8) Não sxige aprovação Exige Aprovação e bloqueia operação Exige Aprovação e bloqueia operação Exige Aprovação e bloqueia aperação ExIge Aprovação e bloquela operação Exige Aprovação e bloqueia operação Exige Aprovação e bloqueia operação Exige Aprovação e bloqueia operação Exige Aprovação e libera a operação Bxige Aprovação e libera a operação Bxige Aprovação e libera a operação ExiBe ADrOVaÇÃO € libera à Operação Exige Aprovação e libera à operação Exige Aprovação e libera a operação Exige Anróvação e líbera a operação",
              "alt": "Página 7 do Guia Rápido Requisição de operação."
            },
            {
              "src": "assets/telas/requisicao-de-operacao-08.jpg",
              "legenda": "Página 8 de 23. = Como solicitar requisições pelo aplicativo nexti Gestão de troca < Tipo de troca Fsc O — aveincis O  TrocaDeEscaia mósios —— O  TrocaDePosto 2 — GestiodeCoberta 6 — Gearsenhadigositvo Q — Soletaçõesdeciuste Contqurações Configurar perfi",
              "alt": "Página 8 do Guia Rápido Requisição de operação."
            },
            {
              "src": "assets/telas/requisicao-de-operacao-09.jpg",
              "legenda": "Página 9 de 23. Como solicitar requisições pelo aplicativo Gestão de Trocas Tipo detroca “Ausência Motivo Motivo Colaborador Colabarador Período ddimm/aasa - dd/mm/aasa DO  Associarhorário de afastamento Descrição Gestão de troca ” N",
              "alt": "Página 9 do Guia Rápido Requisição de operação."
            },
            {
              "src": "assets/telas/requisicao-de-operacao-10.jpg",
              "legenda": "Página 10 de 23. < Tipo de troca Troca de escala Colaborador Colabrador Novaescala Data dád/mm/aasa Descrição Descrição Como solicitar requisições pelo aplicativo Gestão de Trocas Gestão de troca ” N",
              "alt": "Página 10 do Guia Rápido Requisição de operação."
            },
            {
              "src": "assets/telas/requisicao-de-operacao-11.jpg",
              "legenda": "Página 11 de 23. < Tipo de troca Troca de posto Colaborador Colaborador Cliente Chente Posto Data dá/mm/aaaa Descrição Como solicitar requisições pelo aplicativo Gestão de Trocas Gestão de troca ” N",
              "alt": "Página 11 do Guia Rápido Requisição de operação."
            },
            {
              "src": "assets/telas/requisicao-de-operacao-12.jpg",
              "legenda": "Página 12 de 23. = Como solicitar requisições pelo aplicativo nexti Gestão de cobertura i < Tipo de cobertura fical O  Cobertura De Posto O — Cobertura De Colaborador Meduos Gestão de trocas O: sp ax — GestáodeCober O  Inversão De Escala B — Gerarsenhadipostvo Q — sotetaçõesdesjuste Confqurações Configurar perfi ssh0 2563 & Sairda conta",
              "alt": "Página 12 do Guia Rápido Requisição de operação."
            },
            {
              "src": "assets/telas/requisicao-de-operacao-13.jpg",
              "legenda": "Página 13 de 23. = Como solicitar requisições pelo aplicativo nexti Gestão de cobertura < PEA ANA Horário do colaborador Tipo de cobertura Comteada polas: > Horário do colaborador Q A” Motivo: motiy chente F Recurso de cobertura ds f Colaborador: : & Recurso de cobertura )> cobertura — Períod; erío Motivo Flag Informar horário manualmente d Descnção utilizada caso a cobertura »mente por alg Motvo > horário na qual o Colaborador a c tura do Descrição * Colaborado a Período observ da cobertura D  nformar horário manualmente",
              "alt": "Página 13 do Guia Rápido Requisição de operação."
            },
            {
              "src": "assets/telas/requisicao-de-operacao-14.jpg",
              "legenda": "Página 14 de 23. Como solicitar requisições pelo aplicativo Gestão de cobertura < Gestão de Cobertura / N jaborador q Colaborador suplente o Perodo á E —— Motivo O  Associaruma situação Recurso de cobertura DO  informar horário Descrição",
              "alt": "Página 14 do Guia Rápido Requisição de operação."
            },
            {
              "src": "assets/telas/requisicao-de-operacao-15.jpg",
              "legenda": "Página 15 de 23. Como solicitar requisições pelo aplicativo Gestão de cobertura < Gestão de Cobertura Tipo de cobertura Colaborador a Período PEA - —— Horário do colaborador Horário do colaborador a Descrição Desciição",
              "alt": "Página 15 do Guia Rápido Requisição de operação."
            },
            {
              "src": "assets/telas/requisicao-de-operacao-16.jpg",
              "legenda": "Página 16 de 23. Como solicitar requisições pelo aplicativo Gestão de cobertura < Gestão de Cobertura Tipo de cobertura Inversão de escala > Colaborador Colaborador a Colaborador trabalha em Colaborador suplente Colaborador suplente a Suplente trabalha em diieriánia a Descrição",
              "alt": "Página 16 do Guia Rápido Requisição de operação."
            },
            {
              "src": "assets/telas/requisicao-de-operacao-17.jpg",
              "legenda": "Página 17 de 23. Como visualizar requisições solicitadas $ Histórico detroca de posto/escala (A | ZULEICA APARECIDA ALVES - 08:00-12:00/13:30-18.18/1 u.anmpaaea aQrerso pela Web : Fd [M Aguardando Aprovação (2) * aprovado \" —— o )0 1200/1330-1818-1 %",
              "alt": "Página 17 do Guia Rápido Requisição de operação."
            },
            {
              "src": "assets/telas/requisicao-de-operacao-18.jpg",
              "legenda": "Página 18 de 23. Requisição de operação FEA a o” Como aprovar requisições solicitadas pela Web",
              "alt": "Página 18 do Guia Rápido Requisição de operação."
            },
            {
              "src": "assets/telas/requisicao-de-operacao-19.jpg",
              "legenda": "Página 19 de 23. Requisição de operação Como aprovar requisições solicitadas pela Web",
              "alt": "Página 19 do Guia Rápido Requisição de operação."
            },
            {
              "src": "assets/telas/requisicao-de-operacao-20.jpg",
              "legenda": "Página 20 de 23. Requisição de operação tndminiad T Aepiodo « e” soteia « nscnem cosboado « TISCANAECOAADES Filtros 112 LD sm (Q CArT=IN Oismnaão + c espnedo! -dl",
              "alt": "Página 20 do Guia Rápido Requisição de operação."
            },
            {
              "src": "assets/telas/requisicao-de-operacao-21.jpg",
              "legenda": "Página 21 de 23. Filtros Filtro Operação de Requisição & v — Ssecioneotipodeciente v Dara ti",
              "alt": "Página 21 do Guia Rápido Requisição de operação."
            },
            {
              "src": "assets/telas/requisicao-de-operacao-22.jpg",
              "legenda": "Página 22 de 23. Solicitante ANA SILVA FISCAL NEXTI Data da solicitação 15/01/2024 1812 17/01/2024 1026 Colaborador ANASILVA ZULEICA APARECIDA ALVES Tipo de Relatórios Requisições de Operação - NEXTI Página 1 De 1 Posto Sede São José - Empresa À Sede São José - Empresa À EscalaTurno Data nício 15/01/2024 01012024 Data Fim 19/01/2024 31/01/2024 Usuário: Sistema Data de emissão: Status — Usuário Data do Aprovada — ANASILVA 15/01/2024 1812 Cancelado Sistema 17/01/2024 1702 atório s da requisição",
              "alt": "Página 22 do Guia Rápido Requisição de operação."
            },
            {
              "src": "assets/telas/requisicao-de-operacao-23.jpg",
              "legenda": "Página 23 de 23. Obrigado! nexti.com",
              "alt": "Página 23 do Guia Rápido Requisição de operação."
            }
          ]
        }
      ],
      "fonteTelas": "Guia Rápido Nexti “Requisição de operação”",
      "atencao": [],
      "campos": [],
      "checklist": [],
      "faq": [],
      "materiais": [
        {
          "titulo": "Guia Rápido: Requisição de operação",
          "url": "materiais/guia-rapido-requisicao-de-operacao.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": []
    },
    {
      "id": "ori-0009",
      "slug": "mesa-de-operacao-completo",
      "titulo": "Como usar a Mesa de operação (Nexti Prime)?",
      "modulo": "mesa-de-operacoes",
      "submodulos": [
        "mesa-de-operacao"
      ],
      "status": "publicado",
      "revisao": "2026-11-13",
      "resumo": "Guia Rápido Mesa de operação, apresentado página a página, como no material original.",
      "palavrasChave": [
        "mesa",
        "operação",
        "alertas",
        "eventos",
        "postos",
        "Nexti Prime"
      ],
      "finalidade": "",
      "preparacao": [],
      "resumoProcedimento": [],
      "passos": [],
      "telas": [
        {
          "aba": "Mesa de operação",
          "imagens": [
            {
              "src": "assets/telas/mesa-de-operacao-completo-01.jpg",
              "legenda": "Página 1 de 82. Guia Rápido Nexti Prime",
              "alt": "Página 1 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-02.jpg",
              "legenda": "Página 2 de 82. Menu Alertas Eventos Postos Colaboradores",
              "alt": "Página 2 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-03.jpg",
              "legenda": "Página 3 de 82. MENU Nexti Prime O que é? Pontos Positivos Como Conﬁgurar?",
              "alt": "Página 3 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-04.jpg",
              "legenda": "Página 4 de 82. MENU O que é Nexti Prime? Nexti Prime é toda parte que envolve a Mesa de Operações,, Ponto online/ofﬂine através do TBI/Aplicativo Mobile, Carimbo do Tempo, Certiﬁcação digital, Dashboard, Aplicativo Mobile/APP e Portal do Colaborador.",
              "alt": "Página 4 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-05.jpg",
              "legenda": "Página 5 de 82. MENU Ponto Positivos Coletas de Ponto Ajustes e Tratativas das Marcações Segurança do TBI Portal Colaboradores Control em Tempo Real",
              "alt": "Página 5 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-06.jpg",
              "legenda": "Página 6 de 82. MENU Nexti Prime - Alertas Com a parametrização realizada, começará a “aparecer” os eventos cadastrados para tratativas na mesa de operação.",
              "alt": "Página 6 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-07.jpg",
              "legenda": "Página 7 de 82. MENU Nexti Prime - Alertas Quando você clicar em um “evento” você irá “assumir” o evento para realizar a tratativa.",
              "alt": "Página 7 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-08.jpg",
              "legenda": "Página 8 de 82. MENU Nexti Prime - Alertas Após “assumir” o evento, abre dois novos campos, o primeiro é para Adicionar Observação e o segundo é o Motivo do Encerramento. Obs: Você pode adicionar quantas observações forem necessárias neste evento antes de ﬁnalizar.",
              "alt": "Página 8 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-09.jpg",
              "legenda": "Página 9 de 82. MENU Nexti Prime - Alertas Na aba “ i “ temos acesso a todas as informações que foram tratadas do Evento. Para que todas as informações dos Eventos apareçam na mesa, antes é preciso realizar o cadastro que será mostrado no próximo slide.",
              "alt": "Página 9 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-10.jpg",
              "legenda": "Página 10 de 82. MENU Nexti Prime - Alertas E agora clique em “novo” para parametrizar um novo Evento. Clique em “Evento”",
              "alt": "Página 10 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-11.jpg",
              "legenda": "Página 11 de 82. MENU Nexti Prime - Alertas Você pode customizar a cor Se está ativo ou do Evento que irá não aparecer na mesa Será enviado um e-mail para o cliente Quando ativado, vinculado ao posto assim que cair quando surgir uma um evento novo nova ocorrência. será emitido um alerta sonoro. Selecionar o tipo de evento que irá ser cadastrado para aparecer na mesa de operação.",
              "alt": "Página 11 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-12.jpg",
              "legenda": "Página 12 de 82. MENU Nexti Prime - Alertas Nível de prioridade que o evento irá aparecer na mesa de operação Quanto tempo de tolerância o evento irá aparecer na mesa de operação, por exemplo, foi parametrizado 30 minutos e o terminal ﬁcou desconectado 25 minutos, o evento não irá aparecer na mesa, só irá aparecer após o período de tolerância cadastrado.",
              "alt": "Página 12 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-13.jpg",
              "legenda": "Página 13 de 82. MENU Nexti Prime - Posto Aqui podemos ter Ao clicar no posto acesso a todas podemos ter informações que acesso a todas as foram cadastradas informações do no posto. local.",
              "alt": "Página 13 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-14.jpg",
              "legenda": "Página 14 de 82. MENU Nexti Prime - Posto Irá mostrar todos os colaboradores que são efetivos do posto com as suas escalas.",
              "alt": "Página 14 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-15.jpg",
              "legenda": "Página 15 de 82. MENU Nexti Prime - Posto Em histórico de posto irá mostrar todas as informações/movime ntações que foram realizadas de todos os colaboradores e terminais.",
              "alt": "Página 15 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-16.jpg",
              "legenda": "Página 16 de 82. MENU Nexti Prime - Posto Em cobertura de posto irá mostrar todas as coberturas que já foram realizadas neste local e clicando no ícone “ + “ podemos realizar novas coberturas.",
              "alt": "Página 16 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-17.jpg",
              "legenda": "Página 17 de 82. MENU Nexti Prime - Posto Informe o colaborador que será feita a cobertura no posto digitando o nome ou matrícula. Qual período o colaborador irá estar em cobertura no posto.",
              "alt": "Página 17 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-18.jpg",
              "legenda": "Página 18 de 82. MENU Nexti Prime - Posto Sem a ﬂag “Informar horário manualmente” temos a opção de selecionar um horário que já existe cadastrado no sistema.",
              "alt": "Página 18 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-19.jpg",
              "legenda": "Página 19 de 82. MENU Nexti Prime - Posto Com a ﬂag “Informar horário manualmente” ativa, podemos informar um horário que não está no sistema.",
              "alt": "Página 19 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-20.jpg",
              "legenda": "Página 20 de 82. MENU Nexti Prime - Posto Selecione o motivo que pode ser parametrizado em “Cadastros -> Motivo de Cobertura”",
              "alt": "Página 20 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-21.jpg",
              "legenda": "Página 21 de 82. MENU Nexti Prime - Posto Selecione o recurso da cobertura que pode ser feito algumas parametrizações em “Cadastro -> Recurso da Cobertura”",
              "alt": "Página 21 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-22.jpg",
              "legenda": "Página 22 de 82. MENU Nexti Prime - Posto Irá ignorar a Assume o horário validação do do colaborador que registro de ponto está cobrindo Quando lançada Quando lançada uma cobertura que uma cobertura que possua esta ﬂag possua esta ﬂag ativa, irá converter ativa, irá converter HE em BH. BH em HE.",
              "alt": "Página 22 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-23.jpg",
              "legenda": "Página 23 de 82. MENU Nexti Prime - Posto Irá mostrar o histórico de todas as visitas que foram feitas pelo Nexti Control no posto.",
              "alt": "Página 23 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-24.jpg",
              "legenda": "Página 24 de 82. MENU Nexti Prime - Posto Anexar documentação no posto.",
              "alt": "Página 24 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-25.jpg",
              "legenda": "Página 25 de 82. MENU Nexti Prime - Posto Aqui podemos anexar documentação que seja relacionada ao posto, inserir as datas de emissão e vencimentos.",
              "alt": "Página 25 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-26.jpg",
              "legenda": "Página 26 de 82. MENU Nexti Prime - Posto Parte de cadastro de dispositivo (só irá aparecer caso possua o Modo Quiosque liberado no ambiente)",
              "alt": "Página 26 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-27.jpg",
              "legenda": "Página 27 de 82. MENU Nexti Prime - Posto Cadastrar terminal ao posto",
              "alt": "Página 27 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-28.jpg",
              "legenda": "Página 28 de 82. MENU Nexti Prime - Posto Selecione o terminal que será cadastrado no posto digitando o Código que inicia com 7CBACC40",
              "alt": "Página 28 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-29.jpg",
              "legenda": "Página 29 de 82. MENU Nexti Prime - Posto Após localizar o terminal, você irá selecionar clicando no mesmo e em seguida em “Conﬁrmar”",
              "alt": "Página 29 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-30.jpg",
              "legenda": "Página 30 de 82. MENU Nexti Prime - Posto Pronto, o terminal já está cadastrado no posto.",
              "alt": "Página 30 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-31.jpg",
              "legenda": "Página 31 de 82. MENU Nexti Prime - Posto Nesta primeira aba existem três formas de liberar o colaborador para cadastro da biometria",
              "alt": "Página 31 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-32.jpg",
              "legenda": "Página 32 de 82. MENU Nexti Prime - Posto Na primeira opção é possível liberar todos os colaboradores que estão “lotados” no posto no qual você cadastrou o terminal, ou seja, irão ﬁcar em formato de lista no terminal para serem cadastrados.",
              "alt": "Página 32 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-33.jpg",
              "legenda": "Página 33 de 82. MENU Nexti Prime - Posto Na segunda opção, você consegue localizar um colaborador que esteja “lotado” em um outro posto para cadastro da biometria/senha.",
              "alt": "Página 33 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-34.jpg",
              "legenda": "Página 34 de 82. MENU Nexti Prime - Posto Na terceira opção, conseguimos ver uma listagem dos colaboradores que estão “lotados” no posto e selecionar para cadastro.",
              "alt": "Página 34 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-35.jpg",
              "legenda": "Página 35 de 82. MENU Nexti Prime - Posto Clicando em atualizar colaboradores você irá “vincular” a biometria do colaborador no terminal possibilitando o mesmo de registrar seu ponto.",
              "alt": "Página 35 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-36.jpg",
              "legenda": "Página 36 de 82. MENU Nexti Prime - Posto É através deste código que é gerado que possibilitará o Supervisor/Responsável acessar o terminal para seguir o cadastro da biometria, este código tem validade de 1 hora sempre em horário cheio, por exemplo, 11h até 12h, 12h até 13h e assim sucessivamente.",
              "alt": "Página 36 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-37.jpg",
              "legenda": "Página 37 de 82. MENU Nexti Prime - Posto Para um melhor controle, você tem a possibilidade de renomear o terminal.",
              "alt": "Página 37 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-38.jpg",
              "legenda": "Página 38 de 82. MENU Nexti Prime - Posto Você pode gerar uma senha temporária para o colaborador registrar o ponto e uma data ﬁm para que essa senha seja válida.",
              "alt": "Página 38 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-39.jpg",
              "legenda": "Página 39 de 82. MENU Nexti Prime - Posto Após gerar a senha temporária, irá aparecer o “PIN” e a “SENHA” que o colaborador irá usar no período que você determinou.",
              "alt": "Página 39 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-40.jpg",
              "legenda": "Página 40 de 82. MENU Nexti Prime - Posto O sempre alerta é uma ferramenta disponível apenas para Terminal onde é possível parametrizar um horário ﬁxo ou aleatório para que dispare um “alarme” e o colaborador precisará ﬁnalizar com sua biometria.",
              "alt": "Página 40 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-41.jpg",
              "legenda": "Página 41 de 82. MENU Nexti Prime - Posto Se for um sempre alerta em horários aleatórios, você irá informar o “range” no qual poderá ocorrer o alerta.",
              "alt": "Página 41 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-42.jpg",
              "legenda": "Página 42 de 82. MENU Nexti Prime - Posto Altura do volume que irá disparar no terminal.",
              "alt": "Página 42 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-43.jpg",
              "legenda": "Página 43 de 82. MENU Nexti Prime - Posto Você irá deﬁnir o intervalo, tempo de execução e a pausa que irá fazer até iniciar novamente (caso não tenha sido conﬁrmado com biometria)",
              "alt": "Página 43 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-44.jpg",
              "legenda": "Página 44 de 82. MENU Nexti Prime - Posto Aqui você irá parametrizar o horário, semana, mês, data Início e Fim juntamente com o Nome do sempre alerta.",
              "alt": "Página 44 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-45.jpg",
              "legenda": "Página 45 de 82. MENU Nexti Prime - Posto Neste campo irá ﬁcar todo histórico de exclusões que forem realizadas na mesa de operação e você pode também adicionar um arquivo/documento.",
              "alt": "Página 45 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-46.jpg",
              "legenda": "Página 46 de 82. MENU Nexti Prime - Posto Caso o posto possua vagas disponíveis para lotação, irá aparecer nesta aba.",
              "alt": "Página 46 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-47.jpg",
              "legenda": "Página 47 de 82. MENU Nexti Prime - Posto Em restrição você pode adicionar um “bloqueio” para que o colaborador não consiga ser efetivado ou feito cobertura no posto.",
              "alt": "Página 47 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-48.jpg",
              "legenda": "Página 48 de 82. MENU Nexti Prime - Posto Ao adicionar uma particularidade no posto, irá aparecer um alerta na mesa de operação.",
              "alt": "Página 48 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-49.jpg",
              "legenda": "Página 49 de 82. MENU Nexti Prime Neste campo contará com todas as informações que foram cadastradas no sistema para o colaborador e também a possibilidade de realizar uma “Troca de posto, Escala e lançamento de Ausencia”.",
              "alt": "Página 49 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-50.jpg",
              "legenda": "Página 50 de 82. n 45 05 n 45 0us a de operações Empresa de Treinamento 1 Posto | 10 Vagas | 7 Colaboradores | O Ausências POSTO DE SERVIÇO - UNIVERSIDADE 10 Vagas | 7 Efetvos | O Ausêndias Nexti Prime & Histórico n 45 015 Colaborador & 05:00-12-00/13:00-17-00 12X36 05-00-12-00/13:00-17-00 12X36, n Hstórico (Í) Nome-Clientef - & Troca do posto Troca de escaia Ausência Abono t j a aA [o] o [5) o S Enpresa E B Matícula & m Aem 1-10 S m naameno çd A Gênero Colaborador & 3osto / Troca de escala / Ausência Universidade NEXTI 000181 21012019 2510411 Feminino",
              "alt": "Página 50 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-51.jpg",
              "legenda": "Página 51 de 82. MENU Nexti Prime Você irá informar o posto no qual o colaborador será efetivado e a data. E faça uma observação do motivo que está realizando a alteração do posto.",
              "alt": "Página 51 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-52.jpg",
              "legenda": "Página 52 de 82. MENU Nexti Prime Você irá informar o posto no qual o colaborador será efetivado, a “turma” em casos de 12x36 e a data da efetivação. E faça uma observação do motivo que está realizando a alteração do posto.",
              "alt": "Página 52 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-53.jpg",
              "legenda": "Página 53 de 82. MENU Nexti Prime Selecione o tipo de ausência que você irá lançar ao colaborador. Deﬁna a data no qual será lançada a ausência. Obs: Você poderá lançar dias corridos por sempre de 21/01 a 26/01",
              "alt": "Página 53 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-54.jpg",
              "legenda": "Página 54 de 82. MENU Nexti Prime Você tem a possibilidade também de lançar a ausência por período, Entrada e Saída é o período no qual o colaborador ﬁcou ausente no posto. Exemplo: Colaborador trabalha das 05:00-12:00/13:00-17:00 e se ausentou do posto 12:00 as 15:00 Em Entrada você irá informar 12:00 e saída às 15:00.",
              "alt": "Página 54 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-55.jpg",
              "legenda": "Página 55 de 82. MENU Nexti Prime Em marcação de ponto você poderá veriﬁcar todos os registros do colaborador bem como ajustar as marcações.",
              "alt": "Página 55 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-56.jpg",
              "legenda": "Página 56 de 82. MENU Nexti Prime Em histórico irá ﬁcar salvo todas as informações de lançamentos e movimentações.",
              "alt": "Página 56 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-57.jpg",
              "legenda": "Página 57 de 82. MENU Nexti Prime Em cobertura de colaborador irá mostrar todas as coberturas que já foram realizadas neste local e clicando no ícone “ + “ podemos realizar novas coberturas.",
              "alt": "Página 57 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-58.jpg",
              "legenda": "Página 58 de 82. MENU Nexti Prime É dividido em três partes, Cobertura de Colaborador, Troca de horário e Inversão de Escala",
              "alt": "Página 58 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-59.jpg",
              "legenda": "Página 59 de 82. MENU Nexti Prime Informe o colaborador que será feita a cobertura no posto digitando o nome ou matrícula. Qual período o colaborador irá estar em cobertura no posto.",
              "alt": "Página 59 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-60.jpg",
              "legenda": "Página 60 de 82. MENU Nexti Prime Selecione o motivo e recurso que podem ser parametrizados em “Cadastros -> Motivo de Cobertura” “Cadastros -> Recursos da Cobertura”",
              "alt": "Página 60 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-61.jpg",
              "legenda": "Página 61 de 82. MENU Nexti Prime - Posto Irá ignorar a Assume o horário validação do do colaborador que registro de ponto está cobrindo Quando lançada Quando lançada uma cobertura que uma cobertura que possua esta ﬂag possua esta ﬂag ativa, irá converter ativa, irá converter HE em BH. BH em HE.",
              "alt": "Página 61 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-62.jpg",
              "legenda": "Página 62 de 82. MENU Nexti Prime - Posto",
              "alt": "Página 62 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-63.jpg",
              "legenda": "Página 63 de 82. MENU Nexti Prime Irá puxar a escala ou regra de apuração do posto do colaborador que está cobrindo (caso esteja parametrizado no Módulo Nexti Time)",
              "alt": "Página 63 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-64.jpg",
              "legenda": "Página 64 de 82. MENU Nexti Prime Sem a ﬂag “Informar horário manualmente” temos a opção de selecionar um horário que já existe cadastrado no sistema.",
              "alt": "Página 64 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-65.jpg",
              "legenda": "Página 65 de 82. MENU Nexti Prime Com a ﬂag “Informar horário manualmente” ativa, podemos informar um horário que não está no sistema.",
              "alt": "Página 65 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-66.jpg",
              "legenda": "Página 66 de 82. MENU Nexti Prime Na própria cobertura você já pode associar uma situação de ausência para o colaborador que está ausente.",
              "alt": "Página 66 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-67.jpg",
              "legenda": "Página 67 de 82. MENU Nexti Prime Caso o afastamento seja somente de um determinado período, você pode informar o período que o colaborador estava afastado",
              "alt": "Página 67 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-68.jpg",
              "legenda": "Página 68 de 82. MENU Nexti Prime Informar o dia que será feita a troca de horário e o horário no qual o colaborador irá cumprir no determinado dia. Obs: Você pode lançar em dias corridos, exemplo 20/01 a 25/01. E faça uma observação do motivo que está realizando a alteração do posto.",
              "alt": "Página 68 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-69.jpg",
              "legenda": "Página 69 de 82. MENU Nexti Prime Você irá no colaborador que irá trabalhar primeiro e informe a data. Informe o colaborador no qual você irá inverter a escala e junto com a data de trabalho que o mesmo irá trabalhar.",
              "alt": "Página 69 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-70.jpg",
              "legenda": "Página 70 de 82. MENU Nexti Prime E faça uma observação do motivo que está realizando a alteração do posto.",
              "alt": "Página 70 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-71.jpg",
              "legenda": "Página 71 de 82. MENU Nexti Prime Irá mostrar o histórico de todas as visitas que foram feitas pelo Nexti Control pelo colaborador",
              "alt": "Página 71 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-72.jpg",
              "legenda": "Página 72 de 82. MENU Nexti Prime Em histórico de troca de posto/escala, você tem a possibilidade de fazer a exclusão de Ausência, Troca de posto e Troca de escala se necessário.",
              "alt": "Página 72 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-73.jpg",
              "legenda": "Página 73 de 82. MENU Nexti Prime Todos os avisos e convocações que forem lançados para o colaborador (se possuir o módulo RH Digital) irá possuir um histórico.",
              "alt": "Página 73 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-74.jpg",
              "legenda": "Página 74 de 82. MENU Nexti Prime Caso você possua o Módulo Nexti DOCS, irá aparecer todo histórico pela mesa de operações.",
              "alt": "Página 74 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-75.jpg",
              "legenda": "Página 75 de 82. MENU Nexti Prime Neste campo irá ﬁcar todo histórico de exclusões que forem realizadas na mesa de operação e você pode também adicionar um arquivo/documento.",
              "alt": "Página 75 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-76.jpg",
              "legenda": "Página 76 de 82. MENU Nexti Prime Em restrição você pode adicionar um “bloqueio” para que o colaborador não consiga ser efetivado ou feito cobertura no posto.",
              "alt": "Página 76 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-77.jpg",
              "legenda": "Página 77 de 82. MENU Nexti Prime Histórico de Politica Disciplinar",
              "alt": "Página 77 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-78.jpg",
              "legenda": "Página 78 de 82. MENU Nexti Prime Contracheque do colaborador",
              "alt": "Página 78 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-79.jpg",
              "legenda": "Página 79 de 82. MENU Nexti Prime Ao adicionar uma particularidad e no posto, irá aparecer um alerta na mesa de operação.",
              "alt": "Página 79 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-80.jpg",
              "legenda": "Página 80 de 82. MENU Nexti Prime Cadastrar terminal diretamente ao Colaborador",
              "alt": "Página 80 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-81.jpg",
              "legenda": "Página 81 de 82. MENU Nexti Prime Histórico de todas as conversas pelo Nexti Direct (caso possua o Módulo RH Digital)",
              "alt": "Página 81 do Guia Rápido Mesa de operação."
            },
            {
              "src": "assets/telas/mesa-de-operacao-completo-82.jpg",
              "legenda": "Página 82 de 82. á Obrigado!",
              "alt": "Página 82 do Guia Rápido Mesa de operação."
            }
          ]
        }
      ],
      "fonteTelas": "Guia Rápido Nexti “Mesa de operação”",
      "atencao": [],
      "campos": [],
      "checklist": [],
      "faq": [],
      "materiais": [
        {
          "titulo": "Guia Rápido: Mesa de operação",
          "url": "materiais/guia-rapido-mesa-de-operacao-completo.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": []
    },
    {
      "id": "ori-0010",
      "slug": "lancamento-de-ausencia",
      "titulo": "Como cadastrar e lançar uma ausência?",
      "modulo": "mesa-de-operacoes",
      "submodulos": [
        "ausencia"
      ],
      "status": "publicado",
      "revisao": "2026-11-13",
      "resumo": "Guia Rápido Cadastro e lançamento de ausência, apresentado página a página, como no material original.",
      "palavrasChave": [
        "cadastro",
        "lançamento",
        "ausência",
        "falta",
        "atestado",
        "afastamento"
      ],
      "finalidade": "",
      "preparacao": [],
      "resumoProcedimento": [],
      "passos": [],
      "telas": [
        {
          "aba": "Cadastro e lançamento de ausência",
          "imagens": [
            {
              "src": "assets/telas/lancamento-de-ausencia-01.jpg",
              "legenda": "Página 1 de 13. Guia Rápido Lançamento de ausência",
              "alt": "Página 1 do Guia Rápido Cadastro e lançamento de ausência."
            },
            {
              "src": "assets/telas/lancamento-de-ausencia-02.jpg",
              "legenda": "Página 2 de 13. Menu Cadastro Lançamento de ausência",
              "alt": "Página 2 do Guia Rápido Cadastro e lançamento de ausência."
            },
            {
              "src": "assets/telas/lancamento-de-ausencia-03.jpg",
              "legenda": "Página 3 de 13. MENU Cadastro Situação de ausência Atualmente temos 3 tipos de situações, sendo: Justiﬁcada: quando lançada a situação as horas serão justiﬁcadas e não vão gerar desconto. Não justiﬁcada: situações na qual as horas serão descontadas, porém constará a justiﬁcativa Demissão: caso precise realizar a demissão de um colaborador no ambiente. Acessando Cadastros > Situação de ausência terá acesso às situações já cadastradas no ambiente",
              "alt": "Página 3 do Guia Rápido Cadastro e lançamento de ausência."
            },
            {
              "src": "assets/telas/lancamento-de-ausencia-04.jpg",
              "legenda": "Página 4 de 13. MENU Cadastro Situação de ausência Nomenclatura da Ausência que está sendo cadastrada. Se será justiﬁcada, não justiﬁcada ou demissão",
              "alt": "Página 4 do Guia Rápido Cadastro e lançamento de ausência."
            },
            {
              "src": "assets/telas/lancamento-de-ausencia-05.jpg",
              "legenda": "Página 5 de 13. MENU Cadastro Situação de ausência Situação ﬁcará Se torna obrigatório disponível para informar o CID no visualização na momento de lançar mesa de a ausência operações Remove a biometria do colaborador no período da situação lançada",
              "alt": "Página 5 do Guia Rápido Cadastro e lançamento de ausência."
            },
            {
              "src": "assets/telas/lancamento-de-ausencia-06.jpg",
              "legenda": "Página 6 de 13. MENU Cadastro Situação de ausência Se torna obrigatório Situação ﬁcar informar o médico disponível para no momento de utilização na lançar a ausência mesa Ao lançar a ausência obrigatoriamente precisa lançar uma cobertura",
              "alt": "Página 6 do Guia Rápido Cadastro e lançamento de ausência."
            },
            {
              "src": "assets/telas/lancamento-de-ausencia-07.jpg",
              "legenda": "Página 7 de 13. MENU Cadastro Situação de ausência Descontar o DSR caso tenha esta Permitir que a situação de ausência seja ausência ao removida após colaborador lançada",
              "alt": "Página 7 do Guia Rápido Cadastro e lançamento de ausência."
            },
            {
              "src": "assets/telas/lancamento-de-ausencia-08.jpg",
              "legenda": "Página 8 de 13. MENU Cadastro Situação de ausência",
              "alt": "Página 8 do Guia Rápido Cadastro e lançamento de ausência."
            },
            {
              "src": "assets/telas/lancamento-de-ausencia-09.jpg",
              "legenda": "Página 9 de 13. MENU Lançamento de ausência Acesse a mesa de operações e localize o colaborador",
              "alt": "Página 9 do Guia Rápido Cadastro e lançamento de ausência."
            },
            {
              "src": "assets/telas/lancamento-de-ausencia-10.jpg",
              "legenda": "Página 10 de 13. MENU Lançamento de ausência Acesse a aba Informações Pessoais. Clique em “Troca de posto/Troca de escala/Ausência” Clique sobre o nome do colaborador",
              "alt": "Página 10 do Guia Rápido Cadastro e lançamento de ausência."
            },
            {
              "src": "assets/telas/lancamento-de-ausencia-11.jpg",
              "legenda": "Página 11 de 13. MENU Lançamento de ausência No primeiro campo selecione “Ausência” Motivo de ausência na qual deseja lançar ao colaborador Informe o período na qual será a ausência",
              "alt": "Página 11 do Guia Rápido Cadastro e lançamento de ausência."
            },
            {
              "src": "assets/telas/lancamento-de-ausencia-12.jpg",
              "legenda": "Página 12 de 13. MENU Lançamento de ausência Selecionando esta ﬂag é possível atribuir um horário a ausência. Casos utilizados para quando a ausência é somente de horas Informe a hora inicio e ﬁm da ausência Coloque uma observação e salve",
              "alt": "Página 12 do Guia Rápido Cadastro e lançamento de ausência."
            },
            {
              "src": "assets/telas/lancamento-de-ausencia-13.jpg",
              "legenda": "Página 13 de 13. á Obrigado!",
              "alt": "Página 13 do Guia Rápido Cadastro e lançamento de ausência."
            }
          ]
        }
      ],
      "fonteTelas": "Guia Rápido Nexti “Cadastro e lançamento de ausência”",
      "atencao": [],
      "campos": [],
      "checklist": [],
      "faq": [],
      "materiais": [
        {
          "titulo": "Guia Rápido: Cadastro e lançamento de ausência",
          "url": "materiais/guia-rapido-lancamento-de-ausencia.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": []
    },
    {
      "id": "ori-0011",
      "slug": "gestao-de-trocas-e-coberturas",
      "titulo": "Como fazer trocas e coberturas?",
      "modulo": "mesa-de-operacoes",
      "submodulos": [
        "trocas-e-coberturas"
      ],
      "status": "publicado",
      "revisao": "2026-11-13",
      "resumo": "Guia Rápido Gestão de Trocas e Coberturas, apresentado página a página, como no material original.",
      "palavrasChave": [
        "gestão",
        "trocas",
        "coberturas",
        "substituição",
        "cobrir posto",
        "troca de escala"
      ],
      "finalidade": "",
      "preparacao": [],
      "resumoProcedimento": [],
      "passos": [],
      "telas": [
        {
          "aba": "Gestão de Trocas e Coberturas",
          "imagens": [
            {
              "src": "assets/telas/gestao-de-trocas-e-coberturas-01.jpg",
              "legenda": "Página 1 de 29. Guia Rápido Gestão de Trocas e Coberturas",
              "alt": "Página 1 do Guia Rápido Gestão de Trocas e Coberturas."
            },
            {
              "src": "assets/telas/gestao-de-trocas-e-coberturas-02.jpg",
              "legenda": "Página 2 de 29. Menu Cobertura de Posto Cobertura de Colaborador Inversão de Escala Troca de Horário",
              "alt": "Página 2 do Guia Rápido Gestão de Trocas e Coberturas."
            },
            {
              "src": "assets/telas/gestao-de-trocas-e-coberturas-03.jpg",
              "legenda": "Página 3 de 29. MENU Cobertura de Posto Em cobertura de posto irá mostrar todas as coberturas que já foram realizadas neste local e clicando no ícone “ + “ podemos realizar novas coberturas.",
              "alt": "Página 3 do Guia Rápido Gestão de Trocas e Coberturas."
            },
            {
              "src": "assets/telas/gestao-de-trocas-e-coberturas-04.jpg",
              "legenda": "Página 4 de 29. MENU Cobertura de Posto Informe o colaborador que irá fazer a cobertura Qual período o colaborador irá estar em cobertura no posto.",
              "alt": "Página 4 do Guia Rápido Gestão de Trocas e Coberturas."
            },
            {
              "src": "assets/telas/gestao-de-trocas-e-coberturas-05.jpg",
              "legenda": "Página 5 de 29. MENU Cobertura de Posto Sem a ﬂag “Informar horário manualmente” temos a opção de selecionar um horário que já existe cadastrado no sistema.",
              "alt": "Página 5 do Guia Rápido Gestão de Trocas e Coberturas."
            },
            {
              "src": "assets/telas/gestao-de-trocas-e-coberturas-06.jpg",
              "legenda": "Página 6 de 29. MENU Cobertura de Posto Com a ﬂag “Informar horário manualmente” ativa, podemos digitar um horário que não está no sistema.",
              "alt": "Página 6 do Guia Rápido Gestão de Trocas e Coberturas."
            },
            {
              "src": "assets/telas/gestao-de-trocas-e-coberturas-07.jpg",
              "legenda": "Página 7 de 29. MENU Cobertura de Posto Selecione o motivo que pode ser parametrizado em “Cadastros -> Motivo de Cobertura”",
              "alt": "Página 7 do Guia Rápido Gestão de Trocas e Coberturas."
            },
            {
              "src": "assets/telas/gestao-de-trocas-e-coberturas-08.jpg",
              "legenda": "Página 8 de 29. MENU Cobertura de Posto Selecione o recurso da cobertura que pode ser feito algumas parametrizações em “Cadastro -> Recurso da Cobertura”",
              "alt": "Página 8 do Guia Rápido Gestão de Trocas e Coberturas."
            },
            {
              "src": "assets/telas/gestao-de-trocas-e-coberturas-09.jpg",
              "legenda": "Página 9 de 29. MENU Tipo de Recurso Irá ignorar a Assume o horário validação do do colaborador que registro de ponto está cobrindo Quando lançada Quando lançada uma cobertura que uma cobertura que possua esta ﬂag possua esta ﬂag ativa, irá converter ativa, irá converter HE em BH. BH em HE.",
              "alt": "Página 9 do Guia Rápido Gestão de Trocas e Coberturas."
            },
            {
              "src": "assets/telas/gestao-de-trocas-e-coberturas-10.jpg",
              "legenda": "Página 10 de 29. MENU Cobertura de Colaborador Em cobertura de colaborador irá mostrar todas as coberturas que já foram realizadas neste local e clicando no ícone “ + “ podemos realizar novas coberturas.",
              "alt": "Página 10 do Guia Rápido Gestão de Trocas e Coberturas."
            },
            {
              "src": "assets/telas/gestao-de-trocas-e-coberturas-11.jpg",
              "legenda": "Página 11 de 29. MENU Cobertura de Colaborador É dividido em três partes, Cobertura de Colaborador, Troca de horário e Inversão de Escala",
              "alt": "Página 11 do Guia Rápido Gestão de Trocas e Coberturas."
            },
            {
              "src": "assets/telas/gestao-de-trocas-e-coberturas-12.jpg",
              "legenda": "Página 12 de 29. MENU Cobertura de Colaborador Informe o colaborador que será feita a cobertura no posto digitando o nome ou matrícula. Qual período o colaborador irá estar em cobertura no posto.",
              "alt": "Página 12 do Guia Rápido Gestão de Trocas e Coberturas."
            },
            {
              "src": "assets/telas/gestao-de-trocas-e-coberturas-13.jpg",
              "legenda": "Página 13 de 29. MENU Cobertura de Colaborador Selecione o motivo e recurso que podem ser parametrizados em “Cadastros -> Motivo de Cobertura” “Cadastros -> Recursos da Cobertura”",
              "alt": "Página 13 do Guia Rápido Gestão de Trocas e Coberturas."
            },
            {
              "src": "assets/telas/gestao-de-trocas-e-coberturas-14.jpg",
              "legenda": "Página 14 de 29. MENU Tipo de Recurso Irá ignorar a Assume o validação do horário do registro de colaborador que ponto está cobrindo Quando lançada Quando lançada uma cobertura que uma cobertura que possua esta ﬂag possua esta ﬂag ativa, irá converter ativa, irá converter HE em BH. BH em HE.",
              "alt": "Página 14 do Guia Rápido Gestão de Trocas e Coberturas."
            },
            {
              "src": "assets/telas/gestao-de-trocas-e-coberturas-15.jpg",
              "legenda": "Página 15 de 29. MENU Motivo de Cobertura Informe o nome do motivo de cobertura",
              "alt": "Página 15 do Guia Rápido Gestão de Trocas e Coberturas."
            },
            {
              "src": "assets/telas/gestao-de-trocas-e-coberturas-16.jpg",
              "legenda": "Página 16 de 29. MENU Cobertura de Colaborador Irá puxar a escala ou regra de apuração do posto do colaborador que está cobrindo (caso esteja parametrizado no Módulo Nexti Time)",
              "alt": "Página 16 do Guia Rápido Gestão de Trocas e Coberturas."
            },
            {
              "src": "assets/telas/gestao-de-trocas-e-coberturas-17.jpg",
              "legenda": "Página 17 de 29. MENU Cobertura de Colaborador Sem a ﬂag “Informar horário manualmente” temos a opção de selecionar um horário que já existe cadastrado no sistema.",
              "alt": "Página 17 do Guia Rápido Gestão de Trocas e Coberturas."
            },
            {
              "src": "assets/telas/gestao-de-trocas-e-coberturas-18.jpg",
              "legenda": "Página 18 de 29. MENU Cobertura de Colaborador Com a ﬂag “Informar horário manualmente” ativa, podemos informar um horário que não está no sistema.",
              "alt": "Página 18 do Guia Rápido Gestão de Trocas e Coberturas."
            },
            {
              "src": "assets/telas/gestao-de-trocas-e-coberturas-19.jpg",
              "legenda": "Página 19 de 29. MENU Cobertura de Colaborador Na própria cobertura você já pode associar uma situação de ausência para o colaborador que está ausente.",
              "alt": "Página 19 do Guia Rápido Gestão de Trocas e Coberturas."
            },
            {
              "src": "assets/telas/gestao-de-trocas-e-coberturas-20.jpg",
              "legenda": "Página 20 de 29. MENU Cobertura de Colaborador Caso o afastamento seja somente de um determinado período, você pode informar o período que o colaborador estava afastado",
              "alt": "Página 20 do Guia Rápido Gestão de Trocas e Coberturas."
            },
            {
              "src": "assets/telas/gestao-de-trocas-e-coberturas-21.jpg",
              "legenda": "Página 21 de 29. MENU Troca de Horário Informar o dia que será feita a troca de horário e o horário no qual o colaborador irá cumprir no determinado dia. Obs: Você pode lançar em dias corridos, exemplo 20/01 a 25/01. E faça uma observação do motivo que está realizando a alteração do posto.",
              "alt": "Página 21 do Guia Rápido Gestão de Trocas e Coberturas."
            },
            {
              "src": "assets/telas/gestao-de-trocas-e-coberturas-22.jpg",
              "legenda": "Página 22 de 29. MENU Inversão de Escala Você deve ir no colaborador que irá trabalhar primeiro e informar a data. Informe o Você deve informar o dia no colaborador no qual qual o colaborador que estará você irá realizar a em inversão irá trabalhar. inversão de escala Por exemplo: Colaborador B Irá trabalhar dia 21/01/2023 e colaborador A irá trabalhar no dia 22/01/2023.",
              "alt": "Página 22 do Guia Rápido Gestão de Trocas e Coberturas."
            },
            {
              "src": "assets/telas/gestao-de-trocas-e-coberturas-23.jpg",
              "legenda": "Página 23 de 29. MENU Inversão de Escala Digite uma observação do referente a Inversão de Escala",
              "alt": "Página 23 do Guia Rápido Gestão de Trocas e Coberturas."
            },
            {
              "src": "assets/telas/gestao-de-trocas-e-coberturas-24.jpg",
              "legenda": "Página 24 de 29. MENU Cobertura Recorrente Clica em “novo” para cadastrar a cobertura recorrente Em Cadastros->Posto você irá clicar na aba Cobertura Recorrente",
              "alt": "Página 24 do Guia Rápido Gestão de Trocas e Coberturas."
            },
            {
              "src": "assets/telas/gestao-de-trocas-e-coberturas-25.jpg",
              "legenda": "Página 25 de 29. MENU Cobertura Recorrente Digite o nome do colaborador que irá realizar a cobertura recorrente no posto Informe a data de Aqui é a referente início da cobertura de início da semana (não é obrigatório cadastrar data ﬁm)",
              "alt": "Página 25 do Guia Rápido Gestão de Trocas e Coberturas."
            },
            {
              "src": "assets/telas/gestao-de-trocas-e-coberturas-26.jpg",
              "legenda": "Página 26 de 29. MENU Cobertura Recorrente Recurso da cobertura e Motivo de Cobertura você poderá cadastrar em “Cadastros->Recurso de Cobertura ou Motivo de Cobertura e nestes campos você irá selecionar o recurso e motivo cadastrado",
              "alt": "Página 26 do Guia Rápido Gestão de Trocas e Coberturas."
            },
            {
              "src": "assets/telas/gestao-de-trocas-e-coberturas-27.jpg",
              "legenda": "Página 27 de 29. MENU Cobertura Recorrente Informe o motivo “observação” referente a cobertura que está sendo realizada Clica no “+” para cadastrar os horários da cobertura no posto.",
              "alt": "Página 27 do Guia Rápido Gestão de Trocas e Coberturas."
            },
            {
              "src": "assets/telas/gestao-de-trocas-e-coberturas-28.jpg",
              "legenda": "Página 28 de 29. MENU Cobertura Recorrente Você irá cadastrar todos os dias da semana como “Não Aplicável” e o dia de cobertura informar o horário que o colaborador irá realizar. Neste exemplo a cobertura será toda segunda-feira das 19:00-07:00 e o restante da semana está como “Não Aplicável”, o “Não Aplicável” é para que o sistema leve em consideração somente a segunda-feira o restante irá ﬁcar conforme escala cadastrada.",
              "alt": "Página 28 do Guia Rápido Gestão de Trocas e Coberturas."
            },
            {
              "src": "assets/telas/gestao-de-trocas-e-coberturas-29.jpg",
              "legenda": "Página 29 de 29. á Obrigado!",
              "alt": "Página 29 do Guia Rápido Gestão de Trocas e Coberturas."
            }
          ]
        }
      ],
      "fonteTelas": "Guia Rápido Nexti “Gestão de Trocas e Coberturas”",
      "atencao": [],
      "campos": [],
      "checklist": [],
      "faq": [],
      "materiais": [
        {
          "titulo": "Guia Rápido: Gestão de Trocas e Coberturas",
          "url": "materiais/guia-rapido-gestao-de-trocas-e-coberturas.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": []
    },
    {
      "id": "ori-0012",
      "slug": "ajuste-de-inconsistencias-em-lote",
      "titulo": "Como ajustar inconsistências em lote?",
      "modulo": "mesa-de-operacoes",
      "submodulos": [
        "ajuste-de-inconsistencias-em-lote"
      ],
      "status": "publicado",
      "revisao": "2026-11-13",
      "resumo": "Guia Rápido Ajuste de inconsistências em lote, apresentado página a página, como no material original.",
      "palavrasChave": [
        "ajuste",
        "inconsistências",
        "lote",
        "erro de ponto",
        "ajuste de ponto",
        "marcação faltando"
      ],
      "finalidade": "",
      "preparacao": [],
      "resumoProcedimento": [],
      "passos": [],
      "telas": [
        {
          "aba": "Ajuste de inconsistências em lote",
          "imagens": [
            {
              "src": "assets/telas/ajuste-de-inconsistencias-em-lote-1.jpg",
              "legenda": "Página 1 de 1. AJUSTE DE INCONSISTÊNCIAS EM LOTE Para realizar o ajuste de inconsistências em lote basta acessar as inconsistências, clicando no ícone representativo localizado no canto superior direito, e clique em “Ver todos”. Na pagina de inconsistências, basta marcar a caixa localizada ao lado esquerdo do nome do colaborador. Selecionando as inconsistências as quais deseja tratar. Feito isso ao selecionar múltiplas inconsistências será liberado o botão , onde ao seleciona-lo será apresentada uma tela para especificar o tipo de ajuste. Após preencher os campos conforme necessidade basta confirmar para finalizar as tratativas em lote.",
              "alt": "Página 1 do Guia Rápido Ajuste de inconsistências em lote."
            }
          ]
        }
      ],
      "fonteTelas": "Guia Rápido Nexti “Ajuste de inconsistências em lote”",
      "atencao": [],
      "campos": [],
      "checklist": [],
      "faq": [],
      "materiais": [
        {
          "titulo": "Guia Rápido: Ajuste de inconsistências em lote",
          "url": "materiais/guia-rapido-ajuste-de-inconsistencias-em-lote.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": []
    },
    {
      "id": "ori-0013",
      "slug": "inconsistencias",
      "titulo": "O que é uma inconsistência e como tratá-la?",
      "modulo": "mesa-de-operacoes",
      "submodulos": [
        "inconsistencias"
      ],
      "status": "publicado",
      "revisao": "2026-11-13",
      "resumo": "Guia Rápido Inconsistências, apresentado página a página, como no material original.",
      "palavrasChave": [
        "inconsistências",
        "erro de ponto",
        "ajuste de ponto",
        "marcação faltando"
      ],
      "finalidade": "",
      "preparacao": [],
      "resumoProcedimento": [],
      "passos": [],
      "telas": [
        {
          "aba": "Inconsistências",
          "imagens": [
            {
              "src": "assets/telas/inconsistencias-01.jpg",
              "legenda": "Página 1 de 15. Guia Rápido Nexti Prime Inconsistências",
              "alt": "Página 1 do Guia Rápido Inconsistências."
            },
            {
              "src": "assets/telas/inconsistencias-02.jpg",
              "legenda": "Página 2 de 15. Menu O que é uma inconsistência? Tratativa pela mesa de operações Tratativa em Lote",
              "alt": "Página 2 do Guia Rápido Inconsistências."
            },
            {
              "src": "assets/telas/inconsistencias-03.jpg",
              "legenda": "Página 3 de 15. MENU O que é uma inconsistência? A inconsistência de ponto ocorre caso o colaborador realize o registro de ponto fora do horário previsto, não realize o registro, marque fora do perímetro estipulado em sistema ou em um terminal que não esteja autorizado, sendo necessária uma ação dos responsáveis pela tratativa de ponto. Dentro do Nexti temos 4 tipos de inconsistências, sendo: -Horário inválido Quando o colaborador tem um horário deﬁnido para cumprir e realiza o registro de ponto fora deste horário. -Não registrado Em caso de não registro de ponto -Terminal não autorizado Quando o colaborador registra o ponto em um terminal que não está associado ao mesmo posto ou ao seu cadastro -Fora do perímetro Quando criada uma cerca virtual para registro de ponto dentro de cadastro > posto, o sistema irá gerar a inconstância de fora de perímetro caso o colaborador registre fora desta cerca.",
              "alt": "Página 3 do Guia Rápido Inconsistências."
            },
            {
              "src": "assets/telas/inconsistencias-04.jpg",
              "legenda": "Página 4 de 15. MENU Tratativa pela mesa de operações Na aba Mesa de Operações clique no nome do colaborador desejado",
              "alt": "Página 4 do Guia Rápido Inconsistências."
            },
            {
              "src": "assets/telas/inconsistencias-05.jpg",
              "legenda": "Página 5 de 15. MENU Tratativa pela mesa de operações Não registrado Clique no ícone do calendário e após isto localize a inconsistência. Após localizar a inconsistência a ser tratada clique em cima do horário",
              "alt": "Página 5 do Guia Rápido Inconsistências."
            },
            {
              "src": "assets/telas/inconsistencias-06.jpg",
              "legenda": "Página 6 de 15. MENU Tratativa pela mesa de operações Não registrado Realize a tratativa da inconsistência clicando em Ajustado ou Cancelado. É possível realizar a alteração da data e horário caso seja necessário antes do ajuste.",
              "alt": "Página 6 do Guia Rápido Inconsistências."
            },
            {
              "src": "assets/telas/inconsistencias-07.jpg",
              "legenda": "Página 7 de 15. MENU Tratativa pela mesa de operações Não registrado Selecione a Justiﬁcativa que pode ser pré cadastrada em Cadastro->Motivo de Ajuste e uma observação",
              "alt": "Página 7 do Guia Rápido Inconsistências."
            },
            {
              "src": "assets/telas/inconsistencias-08.jpg",
              "legenda": "Página 8 de 15. Tratativa pela mesa de operações Horário inválido, terminal não autorizado MENU ou fora do perímetro Quando o sistema apontar este ícone ao lado dos registros signiﬁca que o colaborador possui uma inconsistência relacionada a horário inválido, terminal não autorizado ou fora do perímetro. Para realizar a tratativa clique sobre o ícone e depois em cima do horário",
              "alt": "Página 8 do Guia Rápido Inconsistências."
            },
            {
              "src": "assets/telas/inconsistencias-09.jpg",
              "legenda": "Página 9 de 15. MENU Tratativa pela mesa de operações Horário inválido Realize a tratativa da inconsistência clicando em Ajustado ou Cancelado. É possível você realizar a alteração da data e horário caso seja necessário antes do ajuste.",
              "alt": "Página 9 do Guia Rápido Inconsistências."
            },
            {
              "src": "assets/telas/inconsistencias-10.jpg",
              "legenda": "Página 10 de 15. MENU Tratativa pela mesa de operações Horário inválido Selecione a Justiﬁcativa que pode ser pré cadastrada em Cadastro->Motivo de Ajuste e uma observação Além do ajuste, é possível realizar também remoção dos alertas de esquecimento gerados e ignorar um alerta futuro.",
              "alt": "Página 10 do Guia Rápido Inconsistências."
            },
            {
              "src": "assets/telas/inconsistencias-11.jpg",
              "legenda": "Página 11 de 15. Tratativa em Lote MENU Para acessar a aba de Inconsistência clique sobre o ícone destacado, através desta tela terá a visualização de todas as inconsistências do ambiente. Nesta coluna você terá acesso aos tipos de registros que foram gerados para os colaboradores.",
              "alt": "Página 11 do Guia Rápido Inconsistências."
            },
            {
              "src": "assets/telas/inconsistencias-12.jpg",
              "legenda": "Página 12 de 15. Tratativa em Lote MENU Neste ícone você poderá realizar ﬁltros",
              "alt": "Página 12 do Guia Rápido Inconsistências."
            },
            {
              "src": "assets/telas/inconsistencias-13.jpg",
              "legenda": "Página 13 de 15. Tratativa em Lote MENU Para selecionar a inconsistência a ser tratada clique no quadrado ao lado do nome do colaborador, selecionando as que deseja e logo em Ajuste em Lote Lembrando que é necessário analisar qual será o tipo de ajuste por diferentes tipos de inconsistências para que sejam tratadas em lote, pois uma vez ajustado, não será possível reverter.",
              "alt": "Página 13 do Guia Rápido Inconsistências."
            },
            {
              "src": "assets/telas/inconsistencias-14.jpg",
              "legenda": "Página 14 de 15. Tratativa em Lote MENU Neste momento você irá informar se você quer Assumir o Horário ou Cancelar o horário. Selecione a Justiﬁcativa que pode ser pré cadastrada em Cadastro->Motivo de Ajuste e uma observação",
              "alt": "Página 14 do Guia Rápido Inconsistências."
            },
            {
              "src": "assets/telas/inconsistencias-15.jpg",
              "legenda": "Página 15 de 15. á Obrigado!",
              "alt": "Página 15 do Guia Rápido Inconsistências."
            }
          ]
        }
      ],
      "fonteTelas": "Guia Rápido Nexti “Inconsistências”",
      "atencao": [],
      "campos": [],
      "checklist": [],
      "faq": [],
      "materiais": [
        {
          "titulo": "Guia Rápido: Inconsistências",
          "url": "materiais/guia-rapido-inconsistencias.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": []
    },
    {
      "id": "ori-0014",
      "slug": "manual-ausencia-em-lote",
      "titulo": "Como lançar ausências em lote?",
      "modulo": "mesa-de-operacoes",
      "submodulos": [
        "ausencia-em-lote"
      ],
      "status": "publicado",
      "revisao": "2026-11-13",
      "resumo": "Guia Rápido Ausência em lote, apresentado página a página, como no material original.",
      "palavrasChave": [
        "ausência",
        "lote",
        "falta",
        "atestado",
        "afastamento",
        "vários colaboradores"
      ],
      "finalidade": "",
      "preparacao": [],
      "resumoProcedimento": [],
      "passos": [],
      "telas": [
        {
          "aba": "Ausência em lote",
          "imagens": [
            {
              "src": "assets/telas/manual-ausencia-em-lote-1.jpg",
              "legenda": "Página 1 de 8. Guia Rápido Módulo de ausência",
              "alt": "Página 1 do Guia Rápido Ausência em lote."
            },
            {
              "src": "assets/telas/manual-ausencia-em-lote-2.jpg",
              "legenda": "Página 2 de 8. SOBRE O MÓDULO O módulo AUSÊNCIA, localizado dentro de MOVIMENTAÇÕES EM LOTE, foi desenvolvido para simpliﬁcar o processo de lançamento de ausências, com ele, você pode registrar ausências para vários colaboradores de uma só vez, sem precisar realizar o lançamento manual individualmente para cada um.",
              "alt": "Página 2 do Guia Rápido Ausência em lote."
            },
            {
              "src": "assets/telas/manual-ausencia-em-lote-3.jpg",
              "legenda": "Página 3 de 8. Criação da planilha XLSX 1. Acesse o módulo Modelos de Importação > Clique na opção Modelo lançamento de ausência em lote. 2. Nessa tela será possível: - Aplicar ﬁltros, como: Área, Posto, Colaboradores, entre outros. - Informar o tipo de ausência, a data de início e ﬁm, e também um período de horário (quando aplicável). 3. Após conﬁgurar todas as informações, clique em XLSX para gerar a planilha, ela ﬁcará disponível em seus arquivos. Passe para o lado para ter acesso a imagem que poderá te auxiliar:",
              "alt": "Página 3 do Guia Rápido Ausência em lote."
            },
            {
              "src": "assets/telas/manual-ausencia-em-lote-4.jpg",
              "legenda": "Página 4 de 8. Modelos de Importação tdite modelos personalizados Segmentos Modelo lançamento de ausência em lote O",
              "alt": "Página 4 do Guia Rápido Ausência em lote."
            },
            {
              "src": "assets/telas/manual-ausencia-em-lote-5.jpg",
              "legenda": "Página 5 de 8. Importação da planilha 1. Após baixar a planilha em seus arquivos, acesse o módulo Movimentaçõs em Lote > Clique em Ausência 2. Dentro da tela de ausência, selecione a opção Importar ausências em lote > Clique em Anexar arquivo e vincule a planilha gerada no passo anterior.",
              "alt": "Página 5 do Guia Rápido Ausência em lote."
            },
            {
              "src": "assets/telas/manual-ausencia-em-lote-6.jpg",
              "legenda": "Página 6 de 8. Envio do arquivo de importação o upload do arqui a de ausência ,A",
              "alt": "Página 6 do Guia Rápido Ausência em lote."
            },
            {
              "src": "assets/telas/manual-ausencia-em-lote-7.jpg",
              "legenda": "Página 7 de 8. Resultado da Importação O sistema exibirá um resumo da operação, informando a quantidade de dados importados com sucesso.",
              "alt": "Página 7 do Guia Rápido Ausência em lote."
            },
            {
              "src": "assets/telas/manual-ausencia-em-lote-8.jpg",
              "legenda": "Página 8 de 8. á Obrigado!",
              "alt": "Página 8 do Guia Rápido Ausência em lote."
            }
          ]
        }
      ],
      "fonteTelas": "Guia Rápido Nexti “Ausência em lote”",
      "atencao": [],
      "campos": [],
      "checklist": [],
      "faq": [],
      "materiais": [
        {
          "titulo": "Guia Rápido: Ausência em lote",
          "url": "materiais/guia-rapido-manual-ausencia-em-lote.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": [
        "ori-0047"
      ]
    },
    {
      "id": "ori-0047",
      "slug": "modelos-de-importacao-ausencia-em-lote",
      "titulo": "Como gerar o modelo de lançamento de ausência em lote?",
      "modulo": "modelos-de-importacao",
      "submodulos": [
        "ausencia-em-lote"
      ],
      "status": "publicado",
      "revisao": "2026-11-13",
      "resumo": "Guia Rápido Ausência em lote, apresentado página a página, como no material original.",
      "palavrasChave": [
        "ausência",
        "lote",
        "modelos de importação",
        "planilha",
        "xlsx",
        "falta",
        "atestado",
        "afastamento",
        "vários colaboradores"
      ],
      "finalidade": "",
      "preparacao": [],
      "resumoProcedimento": [],
      "passos": [],
      "telas": [
        {
          "aba": "Ausência em lote",
          "imagens": [
            {
              "src": "assets/telas/manual-ausencia-em-lote-1.jpg",
              "legenda": "Página 1 de 8. Guia Rápido Módulo de ausência",
              "alt": "Página 1 do Guia Rápido Ausência em lote."
            },
            {
              "src": "assets/telas/manual-ausencia-em-lote-2.jpg",
              "legenda": "Página 2 de 8. SOBRE O MÓDULO O módulo AUSÊNCIA, localizado dentro de MOVIMENTAÇÕES EM LOTE, foi desenvolvido para simpliﬁcar o processo de lançamento de ausências, com ele, você pode registrar ausências para vários colaboradores de uma só vez, sem precisar realizar o lançamento manual individualmente para cada um.",
              "alt": "Página 2 do Guia Rápido Ausência em lote."
            },
            {
              "src": "assets/telas/manual-ausencia-em-lote-3.jpg",
              "legenda": "Página 3 de 8. Criação da planilha XLSX 1. Acesse o módulo Modelos de Importação > Clique na opção Modelo lançamento de ausência em lote. 2. Nessa tela será possível: - Aplicar ﬁltros, como: Área, Posto, Colaboradores, entre outros. - Informar o tipo de ausência, a data de início e ﬁm, e também um período de horário (quando aplicável). 3. Após conﬁgurar todas as informações, clique em XLSX para gerar a planilha, ela ﬁcará disponível em seus arquivos. Passe para o lado para ter acesso a imagem que poderá te auxiliar:",
              "alt": "Página 3 do Guia Rápido Ausência em lote."
            },
            {
              "src": "assets/telas/manual-ausencia-em-lote-4.jpg",
              "legenda": "Página 4 de 8. Modelos de Importação tdite modelos personalizados Segmentos Modelo lançamento de ausência em lote O",
              "alt": "Página 4 do Guia Rápido Ausência em lote."
            },
            {
              "src": "assets/telas/manual-ausencia-em-lote-5.jpg",
              "legenda": "Página 5 de 8. Importação da planilha 1. Após baixar a planilha em seus arquivos, acesse o módulo Movimentaçõs em Lote > Clique em Ausência 2. Dentro da tela de ausência, selecione a opção Importar ausências em lote > Clique em Anexar arquivo e vincule a planilha gerada no passo anterior.",
              "alt": "Página 5 do Guia Rápido Ausência em lote."
            },
            {
              "src": "assets/telas/manual-ausencia-em-lote-6.jpg",
              "legenda": "Página 6 de 8. Envio do arquivo de importação o upload do arqui a de ausência ,A",
              "alt": "Página 6 do Guia Rápido Ausência em lote."
            },
            {
              "src": "assets/telas/manual-ausencia-em-lote-7.jpg",
              "legenda": "Página 7 de 8. Resultado da Importação O sistema exibirá um resumo da operação, informando a quantidade de dados importados com sucesso.",
              "alt": "Página 7 do Guia Rápido Ausência em lote."
            },
            {
              "src": "assets/telas/manual-ausencia-em-lote-8.jpg",
              "legenda": "Página 8 de 8. á Obrigado!",
              "alt": "Página 8 do Guia Rápido Ausência em lote."
            }
          ]
        }
      ],
      "fonteTelas": "Guia Rápido Nexti “Ausência em lote”",
      "atencao": [],
      "campos": [],
      "checklist": [],
      "faq": [],
      "materiais": [
        {
          "titulo": "Guia Rápido: Ausência em lote",
          "url": "materiais/guia-rapido-manual-ausencia-em-lote.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": [
        "ori-0014"
      ]
    },
    {
      "id": "ori-0015",
      "slug": "manual-troca-de-horario-em-lote",
      "titulo": "Como lançar trocas de horário em lote?",
      "modulo": "mesa-de-operacoes",
      "submodulos": [
        "troca-de-horario-em-lote"
      ],
      "status": "publicado",
      "revisao": "2026-11-13",
      "resumo": "Guia Rápido Troca de Horário em Lote, apresentado página a página, como no material original.",
      "palavrasChave": [
        "troca",
        "horário",
        "lote",
        "jornada",
        "turno",
        "mudança de horário",
        "vários colaboradores",
        "importar"
      ],
      "finalidade": "",
      "preparacao": [],
      "resumoProcedimento": [],
      "passos": [],
      "telas": [
        {
          "aba": "Troca de Horário em Lote",
          "imagens": [
            {
              "src": "assets/telas/manual-troca-de-horario-em-lote-1.jpg",
              "legenda": "Página 1 de 8. Guia Rápido Módulo - Gestão de Escalas - Troca de Horário",
              "alt": "Página 1 do Guia Rápido Troca de Horário em Lote."
            },
            {
              "src": "assets/telas/manual-troca-de-horario-em-lote-2.jpg",
              "legenda": "Página 2 de 8. SOBRE O MÓDULO O módulo GESTÃO DE ESCALAS - TROCA DE HORÁRIO, localizado dentro de MOVIMENTAÇÕES EM LOTE, foi desenvolvido para simpliﬁcar o processo de lançamento de trocas de horário, com ele, você pode registrar trocas de horário para vários colaboradores de uma só vez, sem precisar realizar o lançamento manual individualmente para cada um.",
              "alt": "Página 2 do Guia Rápido Troca de Horário em Lote."
            },
            {
              "src": "assets/telas/manual-troca-de-horario-em-lote-3.jpg",
              "legenda": "Página 3 de 8. Conﬁgurando a planilha para troca de horário em lote ● Coluna \"ID do Colaborador\": Informar o ID do colaborador para o qual será registrada a alteração de horário. ● Coluna \"ID do Horário\": Informar o ID do novo horário que será atribuído ao colaborador. ● Data Início do Horário: Indicar a data em que o novo horário começará a ser válido (formato: dd/mm/aa). ● Data Fim do Horário: Indicar a data em que o horário será encerrado (formato:dd/mm/aa). ● Observação: Campo opcional para informações adicionais",
              "alt": "Página 3 do Guia Rápido Troca de Horário em Lote."
            },
            {
              "src": "assets/telas/manual-troca-de-horario-em-lote-4.jpg",
              "legenda": "Página 4 de 8. Exemplo de como ﬁcará a planilha",
              "alt": "Página 4 do Guia Rápido Troca de Horário em Lote."
            },
            {
              "src": "assets/telas/manual-troca-de-horario-em-lote-5.jpg",
              "legenda": "Página 5 de 8. Importação da planilha 1. Após criar a planilha, acesse o módulo Movimentaçõs em Lote > Clique em Importar trocas de horário em lote e selecione a planilha",
              "alt": "Página 5 do Guia Rápido Troca de Horário em Lote."
            },
            {
              "src": "assets/telas/manual-troca-de-horario-em-lote-6.jpg",
              "legenda": "Página 6 de 8. Envio do arquivo de importação VERTICAL Colaborador Data início Horário Data fim Horário Observação 1D Cancelar",
              "alt": "Página 6 do Guia Rápido Troca de Horário em Lote."
            },
            {
              "src": "assets/telas/manual-troca-de-horario-em-lote-7.jpg",
              "legenda": "Página 7 de 8. Resultado da Importação Após a planilha ser importada, será possível fazer o download do resumo da operação, onde estará informando a quantidade de dados importados com sucesso.",
              "alt": "Página 7 do Guia Rápido Troca de Horário em Lote."
            },
            {
              "src": "assets/telas/manual-troca-de-horario-em-lote-8.jpg",
              "legenda": "Página 8 de 8. á Obrigado!",
              "alt": "Página 8 do Guia Rápido Troca de Horário em Lote."
            }
          ]
        }
      ],
      "fonteTelas": "Guia Rápido Nexti “Troca de Horário em Lote”",
      "atencao": [],
      "campos": [],
      "checklist": [],
      "faq": [],
      "materiais": [
        {
          "titulo": "Guia Rápido: Troca de Horário em Lote",
          "url": "materiais/guia-rapido-manual-troca-de-horario-em-lote.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": []
    },
    {
      "id": "ori-0016",
      "slug": "como-configurar-o-quiosque-facial",
      "titulo": "Como configurar o Quiosque Facial e cadastrar a face dos colaboradores?",
      "modulo": "cadastros",
      "submodulos": [
        "dispositivos"
      ],
      "status": "publicado",
      "revisao": "2026-11-16",
      "resumo": "Ative o modo quiosque, cadastre o celular ou tablet, vincule-o ao posto e cadastre a face dos colaboradores para registrar o ponto pelo aplicativo Nexti Smart.",
      "palavrasChave": [
        "quiosque",
        "quiosque facial",
        "reconhecimento facial",
        "facial",
        "face",
        "dispositivo",
        "celular",
        "tablet",
        "Nexti Smart",
        "código de ativação",
        "registro de ponto",
        "sincronizar",
        "bater ponto"
      ],
      "finalidade": "O Modo Quiosque Facial é uma forma de registrar o ponto pelo celular ou tablet, com o aplicativo Nexti Smart, sem precisar do terminal TBI. Ele facilita o registro, tem configuração simplificada e captura a geolocalização e a imagem no momento do registro.",
      "preparacao": [
        "O módulo precisa estar liberado para a sua empresa pela Nexti.",
        "Tenha o celular ou tablet com o aplicativo Nexti Smart instalado.",
        "Saiba o nome da empresa usado no aplicativo e o posto em que o dispositivo vai ficar.",
        "Para cadastrar a face dos colaboradores, use um usuário com perfil de supervisor, administrador ou responsável.",
        "Você precisa de acesso à configuração global do sistema e ao menu Cadastros > Dispositivos."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Ative o modo quiosque",
          "texto": "No menu do seu usuário, abra Configuração (configuração global do sistema) e ligue a opção Habilitar modo quiosque."
        },
        {
          "titulo": "Cadastre o dispositivo",
          "texto": "Em Cadastros > Dispositivos, clique em Novo, informe o nome do dispositivo, escolha o tipo de registro Reconhecimento facial e clique em Criar dispositivo."
        },
        {
          "titulo": "Ative o aparelho",
          "texto": "No Nexti Smart, informe o nome da empresa, confirme, digite o código de ativação gerado no cadastro e confirme de novo."
        },
        {
          "titulo": "Vincule o dispositivo ao posto",
          "texto": "Em Cadastros > Dispositivos, clique no nome do dispositivo, localize o posto e salve. Outra forma: na Mesa de operação, clique no posto, em Dispositivos, localize o dispositivo e salve."
        },
        {
          "titulo": "Cadastre a face",
          "texto": "No aplicativo Nexti, abra Cadastro facial, escolha o colaborador, posicione o rosto dele no círculo e toque em Cadastrar."
        },
        {
          "titulo": "Sincronize e registre o ponto",
          "texto": "No dispositivo, toque em Sincronizar dados. Depois, o colaborador toca em Registrar e posiciona o rosto no círculo até ver Ponto registrado com sucesso."
        }
      ],
      "atencao": [
        "O código de ativação é exclusivo de cada dispositivo. Não compartilhe nem publique esse código.",
        "Depois da ativação, Cadastros > Dispositivos mostra o status Ativo e a data de ativação. Dispositivos que não são mais usados aparecem como Cancelado.",
        "Os colaboradores só ficam liberados para registrar o ponto depois que o dispositivo é vinculado ao posto deles e os dados são sincronizados no aparelho."
      ],
      "passos": [],
      "telas": [
        {
          "aba": "Ativação e dispositivo",
          "imagens": [
            {
              "src": "assets/telas/quiosque-facial-01.jpg",
              "legenda": "Abra Configuração no menu do usuário e ligue Habilitar modo quiosque.",
              "alt": "Configurações do sistema com a opção Habilitar modo quiosque destacada."
            },
            {
              "src": "assets/telas/quiosque-facial-02.jpg",
              "legenda": "Em Cadastros > Dispositivos, clique em Novo.",
              "alt": "Lista de dispositivos com o menu Dispositivos e o botão Novo destacados."
            },
            {
              "src": "assets/telas/quiosque-facial-03.jpg",
              "legenda": "Informe o nome, escolha Reconhecimento facial e clique em Criar dispositivo.",
              "alt": "Tela Novo dispositivo com os campos Nome do dispositivo e Tipo de registro."
            },
            {
              "src": "assets/telas/quiosque-facial-04.jpg",
              "legenda": "A lista mostra o código de ativação, quem criou, as datas e o status.",
              "alt": "Lista de dispositivos com o código de ativação ocultado e o status destacado."
            },
            {
              "src": "assets/telas/quiosque-facial-05.jpg",
              "legenda": "No Nexti Smart, informe a empresa e o código de ativação e confirme.",
              "alt": "Telas do aplicativo Nexti Smart para informar a empresa e o código de ativação."
            }
          ]
        },
        {
          "aba": "Vínculo com o posto",
          "imagens": [
            {
              "src": "assets/telas/quiosque-facial-06.jpg",
              "legenda": "Depois da ativação, o status fica Ativo. Clique no nome do dispositivo para vincular o posto.",
              "alt": "Lista de dispositivos com o status Ativo e a data de ativação destacados."
            },
            {
              "src": "assets/telas/quiosque-facial-07.jpg",
              "legenda": "Localize o posto em Postos vinculados e salve.",
              "alt": "Detalhes do dispositivo com o campo Posto destacado."
            },
            {
              "src": "assets/telas/quiosque-facial-08.jpg",
              "legenda": "Outra forma: na Mesa de operação, clique no posto, em Dispositivos, localize o dispositivo e salve.",
              "alt": "Mesa de operação com o posto selecionado e a janela Adicionar dispositivo."
            }
          ]
        },
        {
          "aba": "Face e registro do ponto",
          "imagens": [
            {
              "src": "assets/telas/quiosque-facial-09.jpg",
              "legenda": "No aplicativo Nexti, abra Cadastro facial e escolha o colaborador.",
              "alt": "Telas do aplicativo com a opção Cadastro facial e a lista de colaboradores."
            },
            {
              "src": "assets/telas/quiosque-facial-10.jpg",
              "legenda": "Posicione o rosto no círculo e toque em Cadastrar.",
              "alt": "Tela de captura da face e confirmação do cadastro facial."
            },
            {
              "src": "assets/telas/quiosque-facial-11.jpg",
              "legenda": "No dispositivo, toque em Sincronizar dados para liberar os colaboradores do posto.",
              "alt": "Tela do Nexti Smart com o botão de sincronização e a mensagem Sincronização realizada."
            },
            {
              "src": "assets/telas/quiosque-facial-12.jpg",
              "legenda": "Para registrar o ponto, toque em Registrar e posicione o rosto no círculo.",
              "alt": "Telas de registro do ponto com reconhecimento facial e a mensagem de sucesso."
            }
          ]
        }
      ],
      "fonteTelas": "Guia Rápido Nexti “Quiosque Facial”, da base de conhecimento Nexti no Octadesk, com nomes e códigos ocultados",
      "campos": [
        {
          "grupo": "Novo dispositivo",
          "termo": "Nome do dispositivo",
          "descricao": "Identificação do celular ou tablet, por exemplo o nome do posto ou do local onde ele vai ficar."
        },
        {
          "grupo": "Novo dispositivo",
          "termo": "Tipo de registro",
          "descricao": "Forma de registro do ponto no dispositivo. Para o Quiosque Facial, escolha Reconhecimento facial."
        },
        {
          "grupo": "Lista de dispositivos",
          "termo": "Código de ativação",
          "descricao": "Código usado para liberar o dispositivo no aplicativo Nexti Smart."
        },
        {
          "grupo": "Lista de dispositivos",
          "termo": "Criado por, Data de registro e Data de ativação",
          "descricao": "Mostram quem criou o dispositivo, quando ele foi cadastrado e quando foi ativado no aparelho."
        },
        {
          "grupo": "Lista de dispositivos",
          "termo": "Situação/status",
          "descricao": "Ativo depois da ativação no aparelho; Cancelado quando o dispositivo deixa de ser usado."
        },
        {
          "grupo": "Detalhes do dispositivo",
          "termo": "Postos vinculados",
          "descricao": "Postos cujos colaboradores podem registrar o ponto nesse dispositivo."
        }
      ],
      "checklist": [
        "A opção Habilitar modo quiosque está ligada na configuração global.",
        "O dispositivo foi criado com o tipo de registro Reconhecimento facial.",
        "O aparelho foi ativado com o código e aparece como Ativo em Cadastros > Dispositivos.",
        "O dispositivo está vinculado ao posto dos colaboradores.",
        "A face de cada colaborador foi cadastrada no aplicativo.",
        "Os dados foram sincronizados e um registro de teste mostrou Ponto registrado com sucesso."
      ],
      "faq": [
        {
          "pergunta": "Preciso do terminal TBI para usar o Quiosque Facial?",
          "resposta": "Não. O registro do ponto é feito pelo celular ou tablet, com o aplicativo Nexti Smart."
        },
        {
          "pergunta": "Quem pode cadastrar a face dos colaboradores?",
          "resposta": "Usuários com perfil de supervisor, administrador ou responsável, pelo aplicativo Nexti."
        }
      ],
      "materiais": [
        {
          "titulo": "Guia Rápido: Quiosque Facial (dados ocultados)",
          "url": "materiais/guia-rapido-quiosque-facial.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": [
        "ori-0003"
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Reconhecimento Facial",
            "url": "https://nexti.octadesk.com/kb/article/https-drive-google-com-file-d-1ukrn64u1p-qz4-pts1h-9qiluzt0mcsc-view",
            "arquivo": "GUIA - Quiosque Facial (17 páginas)",
            "dataArquivo": "2023-06-06"
          },
          {
            "titulo": "Cadastro de Facial",
            "url": "https://nexti.octadesk.com/kb/article/cadastro-de-facial",
            "arquivo": "GUIA - Reconhecimento Facial (4 páginas, mesmas telas do cadastro da face)",
            "dataArquivo": "2025-04-10"
          }
        ],
        "atualizacaoFonte": "Não informada no artigo; datas acima são as dos arquivos PDF.",
        "importadoEm": "2026-11-16"
      }
    },
    {
      "id": "ori-0017",
      "slug": "como-enviar-um-aviso-ou-uma-convocacao",
      "titulo": "Como enviar um aviso ou uma convocação?",
      "modulo": "rh-digital",
      "submodulos": [
        "avisos-e-convocacoes"
      ],
      "status": "publicado",
      "revisao": "2026-11-16",
      "resumo": "Crie avisos e convocações no RH Digital, escolha onde serão exibidos e quem vai recebê-los, confira a pré-visualização e envie.",
      "palavrasChave": [
        "aviso",
        "convocação",
        "comunicado",
        "férias",
        "RH Digital",
        "terminal",
        "TBI",
        "aplicativo",
        "documento",
        "assinatura",
        "pré-visualização"
      ],
      "finalidade": "Avisos servem para comunicar datas comemorativas, metas e outros recados. Convocações servem para enviar convocação de férias ou documentos que pedem a assinatura do colaborador. As mensagens podem aparecer no terminal (TBI), no aplicativo Nexti ou nos dois.",
      "preparacao": [
        "Defina o texto, o período em que a mensagem ficará disponível e se ela é um aviso ou uma convocação.",
        "Saiba onde o colaborador deve ver a mensagem: no terminal, no aplicativo ou nos dois.",
        "Se for enviar um documento, tenha o arquivo pronto. No terminal não é possível baixar o documento; isso só é possível no aplicativo.",
        "Você precisa de acesso ao menu RH Digital > Avisos e Convocações."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Crie o aviso",
          "texto": "Em RH Digital > Avisos e Convocações, clique em Novo aviso/convocação."
        },
        {
          "titulo": "Identifique e defina o período",
          "texto": "Informe o nome do aviso ou da convocação e as datas de início e de fim."
        },
        {
          "titulo": "Escolha onde aparece",
          "texto": "Em Enviar para, escolha Terminal, Aplicativo ou Ambos. Para o terminal, escolha em Mostrar no se aparece na Entrada, na Saída ou em ambas."
        },
        {
          "titulo": "Escolha o tipo",
          "texto": "Marque Aviso ou Convocação. Marque Enviar para todos os colaboradores ativos só se a mensagem for para todos."
        },
        {
          "titulo": "Escreva a mensagem",
          "texto": "Escreva o texto. Com o Editor avançado, você inclui imagem, formatação e um arquivo em Envio de arquivo. Clique em Próximo."
        },
        {
          "titulo": "Escolha quem recebe",
          "texto": "Em Locais para envio, clique no ícone de filtro, use os filtros (por exemplo, Colaborador ou Posto) e clique em Filtrar."
        },
        {
          "titulo": "Confira e envie",
          "texto": "Confira a lista Colaboradores a Receber, remova ou adicione pessoas, clique em Enviar, revise a pré-visualização e confirme com Sim."
        }
      ],
      "atencao": [
        "Fora do período entre a data de início e a data de fim, a mensagem não é exibida, mesmo que o colaborador não a tenha visto ou confirmado com a digital.",
        "Enviar para todos os colaboradores ativos manda a mensagem para todos os colaboradores ativos da plataforma.",
        "Na pré-visualização, se precisar ajustar algo, clique em Não e volte à primeira etapa."
      ],
      "passos": [],
      "telas": [
        {
          "aba": "Criar aviso ou convocação",
          "imagens": [
            {
              "src": "assets/telas/avisos-e-convocacoes-01.jpg",
              "legenda": "Em RH Digital > Avisos e Convocações, clique em Novo aviso/convocação.",
              "alt": "Lista de avisos e convocações com o menu RH Digital e o botão Novo destacados."
            },
            {
              "src": "assets/telas/avisos-e-convocacoes-02.jpg",
              "legenda": "Informe o nome, as datas de início e fim, onde será enviado e, no terminal, se aparece na entrada ou na saída.",
              "alt": "Tela Criar um aviso/convocação com nome, datas, Enviar para e Mostrar no destacados."
            },
            {
              "src": "assets/telas/avisos-e-convocacoes-03.jpg",
              "legenda": "Marque Aviso ou Convocação, escreva a mensagem e, se quiser, use o Editor avançado e o Envio de arquivo.",
              "alt": "Opções Aviso e Convocação, opção para todos os ativos e Editor avançado destacados."
            }
          ]
        },
        {
          "aba": "Escolher quem recebe e enviar",
          "imagens": [
            {
              "src": "assets/telas/avisos-e-convocacoes-04.jpg",
              "legenda": "Na etapa Locais para envio, clique no ícone de filtro.",
              "alt": "Etapa Locais para envio com o ícone de filtro destacado."
            },
            {
              "src": "assets/telas/avisos-e-convocacoes-05.jpg",
              "legenda": "Use os filtros, por exemplo Colaborador, e clique em Filtrar.",
              "alt": "Janela Filtrar com os filtros disponíveis destacados."
            },
            {
              "src": "assets/telas/avisos-e-convocacoes-06.jpg",
              "legenda": "Confira a lista Colaboradores a Receber e clique em Enviar.",
              "alt": "Lista Colaboradores a Receber e botão Enviar destacados."
            },
            {
              "src": "assets/telas/avisos-e-convocacoes-07.jpg",
              "legenda": "Confira a pré-visualização. Se estiver certo, clique em Sim.",
              "alt": "Pré-visualização do aviso no terminal e pergunta de confirmação do envio."
            }
          ]
        }
      ],
      "fonteTelas": "Guia Avisos e Convocações, da base de conhecimento Nexti no Octadesk",
      "campos": [
        {
          "grupo": "Criar um aviso/convocação",
          "termo": "Nome do aviso/convocação",
          "descricao": "Título que identifica a mensagem."
        },
        {
          "grupo": "Criar um aviso/convocação",
          "termo": "Início em e Finaliza em",
          "descricao": "Período em que o aviso ou a convocação aparece para o colaborador."
        },
        {
          "grupo": "Criar um aviso/convocação",
          "termo": "Enviar para",
          "descricao": "Onde a mensagem será exibida: Terminal (TBI), Aplicativo Nexti ou Ambos."
        },
        {
          "grupo": "Criar um aviso/convocação",
          "termo": "Mostrar no",
          "descricao": "Para o terminal: define se a mensagem aparece no registro de Entrada, de Saída ou em Ambos."
        },
        {
          "grupo": "Criar um aviso/convocação",
          "termo": "Aviso",
          "descricao": "Para datas comemorativas, metas e outros recados."
        },
        {
          "grupo": "Criar um aviso/convocação",
          "termo": "Convocação",
          "descricao": "Para convocação de férias ou documentos que pedem a assinatura do colaborador."
        },
        {
          "grupo": "Criar um aviso/convocação",
          "termo": "Enviar para todos os colaboradores ativos",
          "descricao": "Envia a mensagem para todos os colaboradores ativos da plataforma."
        },
        {
          "grupo": "Criar um aviso/convocação",
          "termo": "Editor avançado e Envio de arquivo",
          "descricao": "Permitem incluir imagem, formatar o texto e anexar um documento. O documento não pode ser baixado no terminal, só no aplicativo."
        },
        {
          "grupo": "Locais para envio",
          "termo": "Filtros",
          "descricao": "Unidade de negócios, Cliente, Tipo de serviço, Tipo de cliente, Posto, Empresa, Cargo, Grupo de escala, Escala, Turno de escala, Colaborador e Área."
        },
        {
          "grupo": "Locais para envio",
          "termo": "Colaboradores a Receber e Colaboradores Removidos",
          "descricao": "Mostram quem vai receber a mensagem e quem foi retirado. É possível remover ou adicionar de novo."
        }
      ],
      "checklist": [
        "O nome e o período de exibição estão corretos.",
        "O destino (terminal, aplicativo ou ambos) e, no terminal, a Entrada ou Saída estão certos.",
        "O tipo (aviso ou convocação) foi marcado.",
        "O arquivo anexado, se houver, pode ser aberto pelo aplicativo.",
        "A lista Colaboradores a Receber tem só as pessoas certas.",
        "A pré-visualização foi conferida antes de confirmar o envio."
      ],
      "faq": [
        {
          "pergunta": "O colaborador consegue baixar o documento no terminal?",
          "resposta": "Não. O documento anexado só pode ser baixado pelo aplicativo Nexti."
        }
      ],
      "materiais": [
        {
          "titulo": "Guia Rápido: Avisos e Convocações",
          "url": "materiais/guia-rapido-avisos-e-convocacoes.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": [
        "ori-0018",
        "ori-0019"
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Guia Avisos e Convocações",
            "url": "https://nexti.octadesk.com/kb/article/guia-avisos-e-convocacoes",
            "arquivo": "Guia Avisos e Convocações (9 páginas)",
            "dataArquivo": ""
          },
          {
            "titulo": "Guia RH Digital Completo",
            "url": "https://nexti.octadesk.com/kb/article/guia-rh-digital-completo",
            "arquivo": "Guia RH Digital Completo (38 páginas; páginas 6 a 12 têm o mesmo conteúdo)",
            "dataArquivo": ""
          }
        ],
        "atualizacaoFonte": "Não informada no artigo nem no arquivo PDF.",
        "importadoEm": "2026-11-16"
      }
    },
    {
      "id": "ori-0018",
      "slug": "como-criar-e-enviar-um-checklist",
      "titulo": "Como criar e enviar um checklist?",
      "modulo": "rh-digital",
      "submodulos": [
        "checklist"
      ],
      "status": "publicado",
      "revisao": "2026-11-16",
      "resumo": "Crie um checklist com perguntas de vários tipos, defina quem pode ver as respostas e envie para colaboradores ou postos pelo terminal ou pelo aplicativo.",
      "palavrasChave": [
        "checklist",
        "pesquisa",
        "pergunta",
        "resposta",
        "não conforme",
        "não conformidade",
        "EPI",
        "satisfação",
        "escala numérica",
        "sim ou não",
        "RH Digital"
      ],
      "finalidade": "O checklist envia perguntas para colaboradores ou postos responderem no terminal ou no aplicativo. Ele serve, por exemplo, para confirmar o uso de EPIs, medir a satisfação ou verificar se o posto está sem alterações, com aviso por e-mail quando uma resposta não é a desejada.",
      "preparacao": [
        "Liste as perguntas e o tipo de resposta de cada uma.",
        "Defina quais respostas são as desejadas e quem deve receber o e-mail quando a resposta for Não Conforme.",
        "Defina se o checklist vai para colaboradores ou para postos, por onde (terminal, aplicativo ou ambos) e em qual período.",
        "Você precisa de acesso ao menu Checklist."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Crie o checklist",
          "texto": "No menu, clique em Checklist e depois em Novo checklist."
        },
        {
          "titulo": "Preencha os dados",
          "texto": "Informe o nome, o tipo (Colaborador ou Posto), onde será enviado (Terminal, Aplicativo ou Ambos) e as datas de início e fim."
        },
        {
          "titulo": "Crie as perguntas",
          "texto": "Escolha o tipo de resposta, escreva a pergunta, informe os e-mails e as respostas possíveis."
        },
        {
          "titulo": "Marque as respostas desejadas",
          "texto": "Ligue Desejada nas respostas esperadas e Observação onde o colaborador deve poder escrever um comentário."
        },
        {
          "titulo": "Defina quem vê as respostas",
          "texto": "Em Configurações adicionais, escolha Aberto para todos os usuários, Privado ou Compartilhar com usuários específicos."
        },
        {
          "titulo": "Escolha quem recebe",
          "texto": "Em Locais para envio, clique no ícone de filtro, filtre (por exemplo, por Posto) e selecione."
        },
        {
          "titulo": "Confira e envie",
          "texto": "Confira a lista Colaboradores a Receber, remova ou retorne pessoas se precisar e clique em Enviar."
        }
      ],
      "atencao": [
        "Quando uma resposta sem a opção Desejada for escolhida e houver e-mail cadastrado na pergunta, o sistema envia um e-mail de Não Conforme.",
        "Na escala numérica, o passo define os valores intermediários. Exemplo: de 5 a 10 com passo 1.",
        "Os checklists ficam nas abas Checklist em aberto, Checklist finalizado e Checklist cancelado, onde você acompanha a situação de cada um."
      ],
      "passos": [],
      "telas": [
        {
          "aba": "Dados do checklist",
          "imagens": [
            {
              "src": "assets/telas/checklist-rh-digital-01.jpg",
              "legenda": "Clique em Checklist e em Novo checklist. As abas mostram os checklists em aberto, finalizados e cancelados.",
              "alt": "Lista de checklists com o menu Checklist, as abas e o botão Novo checklist destacados."
            },
            {
              "src": "assets/telas/checklist-rh-digital-02.jpg",
              "legenda": "Informe o nome, o tipo, onde será enviado, as datas e escolha o tipo de resposta.",
              "alt": "Tela Criar um checklist com os campos principais e os tipos de resposta destacados."
            },
            {
              "src": "assets/telas/checklist-rh-digital-03.jpg",
              "legenda": "Tipos de resposta: única, múltiplas, texto, escala numérica e Sim/Não.",
              "alt": "Lista dos tipos de resposta com a explicação de cada um."
            }
          ]
        },
        {
          "aba": "Perguntas",
          "imagens": [
            {
              "src": "assets/telas/checklist-rh-digital-04.jpg",
              "legenda": "Resposta única: escreva a pergunta, os e-mails e marque Desejada e Observação.",
              "alt": "Pergunta de resposta única com e-mails e as opções Observação e Desejada destacadas."
            },
            {
              "src": "assets/telas/checklist-rh-digital-05.jpg",
              "legenda": "Respostas múltiplas: exemplo com os EPIs em uso.",
              "alt": "Pergunta de respostas múltiplas com Tonfa, Óculos e Luva amarela."
            },
            {
              "src": "assets/telas/checklist-rh-digital-06.jpg",
              "legenda": "Resposta de texto: o colaborador escreve a resposta.",
              "alt": "Pergunta do tipo resposta de texto."
            },
            {
              "src": "assets/telas/checklist-rh-digital-07.jpg",
              "legenda": "Escala numérica: informe o valor inicial, o limite e o passo.",
              "alt": "Campos Escala de, Escala até e Passo da escala destacados."
            },
            {
              "src": "assets/telas/checklist-rh-digital-08.jpg",
              "legenda": "Sim / Não: marque qual resposta é a desejada.",
              "alt": "Pergunta Sim/Não com as opções Observação e Desejada."
            }
          ]
        },
        {
          "aba": "Acesso e envio",
          "imagens": [
            {
              "src": "assets/telas/checklist-rh-digital-09.jpg",
              "legenda": "Defina quem pode ver as respostas: todos, só você ou usuários específicos.",
              "alt": "Opções de permissão de acesso do checklist destacadas."
            },
            {
              "src": "assets/telas/checklist-rh-digital-10.jpg",
              "legenda": "Em Locais para envio, clique no ícone de filtro.",
              "alt": "Etapa Locais para envio com o ícone de filtro destacado."
            },
            {
              "src": "assets/telas/checklist-rh-digital-11.jpg",
              "legenda": "Use um filtro, por exemplo Posto, e selecione.",
              "alt": "Janela Filtrar com o filtro de posto preenchido."
            },
            {
              "src": "assets/telas/checklist-rh-digital-12.jpg",
              "legenda": "Confira os colaboradores a receber e clique em Enviar.",
              "alt": "Lista Colaboradores a Receber e botão Enviar destacados."
            }
          ]
        }
      ],
      "fonteTelas": "Guia Checklist, da base de conhecimento Nexti no Octadesk, com nomes ocultados",
      "campos": [
        {
          "grupo": "Criar um checklist",
          "termo": "Nome do checklist",
          "descricao": "Identificação do checklist."
        },
        {
          "grupo": "Criar um checklist",
          "termo": "Tipo do checklist",
          "descricao": "Colaborador ou Posto: define para quem o checklist será enviado."
        },
        {
          "grupo": "Criar um checklist",
          "termo": "Enviar para",
          "descricao": "Terminal, Aplicativo ou Ambos."
        },
        {
          "grupo": "Criar um checklist",
          "termo": "Enviar para todos os colaboradores ou postos ativos",
          "descricao": "Envia o checklist para todos os ativos."
        },
        {
          "grupo": "Criar um checklist",
          "termo": "Inicia em e Finaliza em",
          "descricao": "Período em que o checklist fica disponível."
        },
        {
          "grupo": "Tipos de resposta",
          "termo": "Resposta única",
          "descricao": "Apenas uma resposta, com opções que você define."
        },
        {
          "grupo": "Tipos de resposta",
          "termo": "Respostas múltiplas",
          "descricao": "Permite marcar mais de uma resposta, por exemplo os EPIs em uso."
        },
        {
          "grupo": "Tipos de resposta",
          "termo": "Resposta de texto",
          "descricao": "Abre uma caixa de texto para o colaborador escrever."
        },
        {
          "grupo": "Tipos de resposta",
          "termo": "Escala numérica",
          "descricao": "Uma nota dentro de uma faixa, por exemplo para medir a satisfação. Defina Escala de, Escala até e Passo da escala."
        },
        {
          "grupo": "Tipos de resposta",
          "termo": "Sim / Não",
          "descricao": "Apenas uma resposta: Sim ou Não."
        },
        {
          "grupo": "Pergunta",
          "termo": "E-mails",
          "descricao": "Quem recebe o aviso de Não Conforme. Separe os e-mails por ponto e vírgula."
        },
        {
          "grupo": "Pergunta",
          "termo": "Associar SLA",
          "descricao": "Associa um SLA à pergunta."
        },
        {
          "grupo": "Pergunta",
          "termo": "Desejada",
          "descricao": "Marca a resposta esperada. Uma resposta sem essa opção gera o e-mail de Não Conforme."
        },
        {
          "grupo": "Pergunta",
          "termo": "Observação",
          "descricao": "Quando essa resposta é escolhida, abre um campo de texto para comentário."
        },
        {
          "grupo": "Configurações adicionais",
          "termo": "Permissões de acesso",
          "descricao": "Aberto para todos os usuários com acesso ao checklist, Privado (só quem criou) ou Compartilhar com usuários específicos."
        }
      ],
      "checklist": [
        "Nome, tipo, destino e período foram preenchidos.",
        "Cada pergunta tem o tipo de resposta certo.",
        "As respostas desejadas estão marcadas e os e-mails de Não Conforme foram informados.",
        "A permissão de acesso às respostas está correta.",
        "A lista Colaboradores a Receber foi conferida antes de enviar."
      ],
      "faq": [],
      "materiais": [
        {
          "titulo": "Guia Rápido: Checklist (dados ocultados)",
          "url": "materiais/guia-rapido-checklist.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": [
        "ori-0017"
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Guia Checklist",
            "url": "https://nexti.octadesk.com/kb/article/guia-checklist",
            "arquivo": "Guia Checklist (14 páginas)",
            "dataArquivo": ""
          },
          {
            "titulo": "Guia RH Digital Completo",
            "url": "https://nexti.octadesk.com/kb/article/guia-rh-digital-completo",
            "arquivo": "Guia RH Digital Completo (38 páginas; páginas 13 a 24 têm o mesmo conteúdo)",
            "dataArquivo": ""
          }
        ],
        "atualizacaoFonte": "Não informada no artigo nem no arquivo PDF.",
        "importadoEm": "2026-11-16"
      }
    },
    {
      "id": "ori-0019",
      "slug": "como-configurar-e-atender-pelo-nexti-direct",
      "titulo": "Como configurar e atender pelo Nexti Direct?",
      "modulo": "nexti-direct",
      "submodulos": [
        "direct"
      ],
      "status": "publicado",
      "revisao": "2026-11-16",
      "resumo": "Configure grupos, assuntos e atendentes do Direct e atenda as solicitações que os colaboradores abrem pelo aplicativo Nexti.",
      "palavrasChave": [
        "Direct",
        "atendimento",
        "chat",
        "conversa",
        "grupo",
        "assunto",
        "atendente",
        "fila",
        "protocolo",
        "aplicativo",
        "avaliação"
      ],
      "finalidade": "O Direct é o canal de atendimento entre a empresa e os colaboradores. O colaborador abre a conversa pelo aplicativo Nexti, escolhendo um grupo e um assunto, e um atendente responde pela plataforma. A empresa também pode iniciar a conversa.",
      "preparacao": [
        "Defina os grupos (por exemplo, Departamento Pessoal) e os assuntos de cada grupo (por exemplo, Entrega de Atestados).",
        "Defina quem vai atender cada assunto. Nem todos os tipos de usuário têm acesso ao Direct.",
        "Você precisa de acesso ao menu Nexti Direct, nas opções Configuração e Atendimentos."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Abra a configuração",
          "texto": "Em Nexti Direct, clique em Configuração. A tela mostra as colunas Grupo, Assunto, Atendentes e Mensagens."
        },
        {
          "titulo": "Crie o grupo",
          "texto": "Clique em Cadastrar Novo Grupo, informe o nome que o colaborador verá no aplicativo, aplique os filtros desejados e salve."
        },
        {
          "titulo": "Crie os assuntos",
          "texto": "Selecione o grupo, clique em Cadastrar Novo Assunto, digite o nome do assunto e confirme."
        },
        {
          "titulo": "Escolha os atendentes",
          "texto": "Com o assunto selecionado, escolha em Atendentes quem vai responder a esse assunto."
        },
        {
          "titulo": "Atenda a fila",
          "texto": "Em Nexti Direct > Atendimentos, veja a fila Em espera e clique no nome do colaborador para iniciar a conversa."
        },
        {
          "titulo": "Conduza o atendimento",
          "texto": "Use as mensagens prontas, como Saudação e Finalização de Atendimento. Se precisar, devolva para a fila, direcione para outra pessoa ou encerre."
        },
        {
          "titulo": "Inicie uma conversa",
          "texto": "Para chamar um colaborador, clique em +, escolha grupo, assunto e colaborador, escreva a mensagem e clique em Requisitar."
        }
      ],
      "atencao": [
        "O ícone do Direct no topo da tela mostra quantos colaboradores aguardam atendimento. Clique nele para abrir a página de atendimentos.",
        "Quando a empresa inicia a conversa, o colaborador recebe um aviso no celular informando que há um atendimento.",
        "Todos os atendimentos ficam disponíveis na Mesa de operação e, para o colaborador, no aplicativo."
      ],
      "passos": [],
      "telas": [
        {
          "aba": "Configuração",
          "imagens": [
            {
              "src": "assets/telas/nexti-direct-01.jpg",
              "legenda": "Em Nexti Direct, clique em Configuração.",
              "alt": "Menu Nexti Direct com a opção Configuração destacada."
            },
            {
              "src": "assets/telas/nexti-direct-02.jpg",
              "legenda": "Veja os grupos ativos e inativos e clique em Cadastrar Novo Grupo.",
              "alt": "Coluna Grupo com as listas de ativos e inativos e o botão Cadastrar Novo Grupo."
            },
            {
              "src": "assets/telas/nexti-direct-03.jpg",
              "legenda": "Informe o nome do grupo que aparecerá no aplicativo e salve.",
              "alt": "Janela Criar novo grupo com o nome e os filtros."
            },
            {
              "src": "assets/telas/nexti-direct-04.jpg",
              "legenda": "Selecione o grupo, clique em Cadastrar Novo Assunto, digite o nome e confirme.",
              "alt": "Janela Novo Assunto com o nome Entrega de Atestados."
            },
            {
              "src": "assets/telas/nexti-direct-05.jpg",
              "legenda": "Escolha os atendentes do assunto selecionado.",
              "alt": "Coluna Atendentes destacada, com os nomes ocultados."
            }
          ]
        },
        {
          "aba": "Atendimento",
          "imagens": [
            {
              "src": "assets/telas/nexti-direct-06.jpg",
              "legenda": "O ícone no topo mostra quantos aguardam. Clique no nome em Em espera para atender.",
              "alt": "Página de atendimentos com o contador de espera e a fila Em espera."
            },
            {
              "src": "assets/telas/nexti-direct-07.jpg",
              "legenda": "Com o atendimento em andamento, use o menu para devolver, direcionar ou encerrar.",
              "alt": "Conversa em andamento com o menu de ações destacado."
            },
            {
              "src": "assets/telas/nexti-direct-08.jpg",
              "legenda": "Os atendimentos também ficam disponíveis na Mesa de operação.",
              "alt": "Mesa de operação com o histórico de atendimentos do Direct do colaborador."
            },
            {
              "src": "assets/telas/nexti-direct-09.jpg",
              "legenda": "Para iniciar uma conversa, clique em + e preencha Requisitar Atendimento.",
              "alt": "Janela Requisitar Atendimento com Grupo, Assunto, Colaborador e Mensagem."
            },
            {
              "src": "assets/telas/nexti-direct-10.jpg",
              "legenda": "Exemplo de conversa iniciada pela empresa.",
              "alt": "Conversa iniciada com o colaborador na plataforma."
            }
          ]
        },
        {
          "aba": "Aplicativo do colaborador",
          "imagens": [
            {
              "src": "assets/telas/nexti-direct-11.jpg",
              "legenda": "No aplicativo, o colaborador toca no ícone do Direct, escolhe o grupo e o assunto e aguarda.",
              "alt": "Telas do aplicativo para abrir um atendimento no Direct."
            },
            {
              "src": "assets/telas/nexti-direct-12.jpg",
              "legenda": "O aplicativo mostra os atendimentos em andamento e as mensagens não lidas.",
              "alt": "Telas do aplicativo com conversas não lidas e a conversa em andamento."
            },
            {
              "src": "assets/telas/nexti-direct-13.jpg",
              "legenda": "Para encerrar, o colaborador informa se foi atendido e avalia o atendimento.",
              "alt": "Telas do aplicativo com o encerramento e a avaliação por estrelas."
            }
          ]
        }
      ],
      "fonteTelas": "Guia Rápido Nexti Direct, da base de conhecimento Nexti no Octadesk, com nomes ocultados",
      "campos": [
        {
          "grupo": "Configuração",
          "termo": "Grupo",
          "descricao": "Nome que o colaborador procura no aplicativo. A lista de cima mostra os grupos ativos; a de baixo, os inativos."
        },
        {
          "grupo": "Configuração",
          "termo": "Assunto",
          "descricao": "Tema dentro do grupo, que o colaborador escolhe no aplicativo."
        },
        {
          "grupo": "Configuração",
          "termo": "Atendentes",
          "descricao": "Usuários que respondem ao assunto selecionado."
        },
        {
          "grupo": "Configuração",
          "termo": "Mensagens",
          "descricao": "Mensagens prontas usadas durante o atendimento."
        },
        {
          "grupo": "Atendimento",
          "termo": "Em espera e Em atendimento",
          "descricao": "Filas da página de atendimentos. Em espera mostra há quanto tempo cada colaborador aguarda e permite buscar por nome."
        },
        {
          "grupo": "Atendimento",
          "termo": "Devolver para a fila, Direcionar atendimento e Encerrar atendimento",
          "descricao": "Ações do menu da conversa em andamento."
        },
        {
          "grupo": "Requisitar Atendimento",
          "termo": "Grupo, Assunto, Colaborador e Mensagem",
          "descricao": "Campos obrigatórios para a empresa iniciar uma conversa com o colaborador."
        },
        {
          "grupo": "Aplicativo",
          "termo": "Encerrar",
          "descricao": "O colaborador pode encerrar a conversa sem esperar o atendente. Ele informa se a solicitação foi atendida e avalia o atendimento."
        }
      ],
      "checklist": [
        "Os grupos que os colaboradores devem ver estão ativos.",
        "Cada assunto tem pelo menos um atendente.",
        "As mensagens prontas foram cadastradas, se forem usadas.",
        "Um atendimento de teste foi aberto pelo aplicativo e respondido pela plataforma.",
        "Um atendimento de teste foi encerrado e avaliado."
      ],
      "faq": [
        {
          "pergunta": "O colaborador pode enviar documentos pelo Direct?",
          "resposta": "Sim. Na conversa, ele pode enviar documentos, fotos da câmera ou da galeria."
        },
        {
          "pergunta": "Onde vejo o histórico de atendimentos de um colaborador?",
          "resposta": "Na Mesa de operação, pelo ícone do Direct no colaborador."
        }
      ],
      "materiais": [
        {
          "titulo": "Guia Rápido: Nexti Direct (dados ocultados)",
          "url": "materiais/guia-rapido-nexti-direct.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": [
        "ori-0009",
        "ori-0017"
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Guia Rápido Nexti Direct",
            "url": "https://nexti.octadesk.com/kb/article/guia-rapido-nexti-direct",
            "arquivo": "Guia Rápido Nexti Direct (15 páginas)",
            "dataArquivo": ""
          },
          {
            "titulo": "Guia RH Digital Completo",
            "url": "https://nexti.octadesk.com/kb/article/guia-rh-digital-completo",
            "arquivo": "Guia RH Digital Completo (38 páginas; páginas 25 a 37 têm o mesmo conteúdo)",
            "dataArquivo": ""
          }
        ],
        "atualizacaoFonte": "Não informada no artigo nem no arquivo PDF.",
        "importadoEm": "2026-11-16"
      }
    },
    {
      "id": "ori-0020",
      "slug": "como-controlar-o-vencimento-de-documentos-no-nexti-docs",
      "titulo": "Como controlar o vencimento de documentos no Nexti Docs?",
      "modulo": "nexti-docs",
      "submodulos": [
        "modelo-de-documento",
        "documento"
      ],
      "status": "publicado",
      "revisao": "2026-11-16",
      "resumo": "Cadastre modelos de documento com prazos e avisos e vincule documentos aos colaboradores ou postos para ser avisado antes, no dia e depois do vencimento.",
      "palavrasChave": [
        "Nexti Docs",
        "documento",
        "vencimento",
        "modelo de documento",
        "ASO",
        "exame",
        "NR",
        "reciclagem",
        "notificação",
        "ocorrência",
        "anexo"
      ],
      "finalidade": "O Nexti Docs é um módulo para gestão de vencimento de documentos. Com ele, você cadastra modelos de documento e vincula um prazo a cada documento, para ser avisado perto do vencimento. Os documentos ficam centralizados em um único sistema.",
      "preparacao": [
        "Liste os documentos que precisam de controle (por exemplo, ASO, curso de NR ou exame psicotécnico).",
        "Defina se cada documento pertence ao colaborador ou ao posto e com quantos dias de antecedência você quer ser avisado.",
        "Tenha os e-mails de quem deve receber os avisos e os arquivos dos documentos, se for anexá-los.",
        "Para avisar o responsável ou o supervisor, eles precisam estar informados em Cadastros > Área.",
        "Você precisa de acesso ao menu Nexti Docs, nas opções Modelo de documento e Documentos."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Abra os modelos",
          "texto": "Em Nexti Docs > Modelo de documento, veja os modelos já cadastrados e clique em Novo."
        },
        {
          "titulo": "Identifique o modelo",
          "texto": "Informe o Nome (por exemplo, ASO), o Vínculo (Posto ou Colaborador) e o Tipo de documento."
        },
        {
          "titulo": "Configure os avisos",
          "texto": "Ligue Notificar responsável e Notificar supervisor, se quiser, informe os e-mails e os Dias para o vencimento."
        },
        {
          "titulo": "Escolha as ocorrências",
          "texto": "Ligue Enviar ocorrência por vencer, vencendo no dia ou vencido para gerar ocorrências na Mesa de operação. Salve."
        },
        {
          "titulo": "Vincule o documento",
          "texto": "Em Nexti Docs > Documentos, clique em Novo, escolha o vínculo, pesquise o colaborador ou o posto e selecione o modelo."
        },
        {
          "titulo": "Informe as datas e anexe",
          "texto": "Preencha Data de emissão e Vencimento, ligue Enviar ocorrência, anexe o arquivo, escreva uma observação se quiser e salve."
        }
      ],
      "atencao": [
        "Se Dias para o vencimento ficar em branco, o sistema não avisa sobre o vencimento.",
        "No documento, se Enviar ocorrência estiver desligada, nenhuma das ocorrências configuradas no modelo é gerada.",
        "Se o documento não tiver prazo, deixe a data de vencimento vazia.",
        "Quando o vínculo é Posto, as opções de notificar responsável e supervisor não aparecem."
      ],
      "passos": [],
      "telas": [
        {
          "aba": "Modelo de documento",
          "imagens": [
            {
              "src": "assets/telas/nexti-docs-01.jpg",
              "legenda": "Clique em Nexti Docs > Modelo de documento.",
              "alt": "Menu Nexti Docs com a opção Modelo de documento destacada."
            },
            {
              "src": "assets/telas/nexti-docs-02.jpg",
              "legenda": "Veja os modelos cadastrados e clique em Novo.",
              "alt": "Lista de modelos de documento com o botão Novo destacado."
            },
            {
              "src": "assets/telas/nexti-docs-03.jpg",
              "legenda": "Informe nome, vínculo e tipo e escolha quem será notificado.",
              "alt": "Tela Modelo de documento com Nome, Vínculo, Tipo e as opções de notificação."
            },
            {
              "src": "assets/telas/nexti-docs-04.jpg",
              "legenda": "Informe os e-mails, os dias para o vencimento e as ocorrências desejadas.",
              "alt": "Campos E-mails, Dias para o vencimento e as três opções de ocorrência destacados."
            }
          ]
        },
        {
          "aba": "Documento",
          "imagens": [
            {
              "src": "assets/telas/nexti-docs-05.jpg",
              "legenda": "Em Nexti Docs > Documentos, clique em Novo.",
              "alt": "Lista de documentos com o botão Novo destacado e nomes ocultados."
            },
            {
              "src": "assets/telas/nexti-docs-06.jpg",
              "legenda": "Escolha o vínculo, pesquise o colaborador ou posto e selecione o modelo.",
              "alt": "Tela Documento com Vínculo, Colaborador e Modelo de documento destacados."
            },
            {
              "src": "assets/telas/nexti-docs-07.jpg",
              "legenda": "Informe emissão e vencimento, anexe o arquivo e salve.",
              "alt": "Campos Data de emissão, Vencimento, Anexar arquivo e Observação destacados."
            }
          ]
        }
      ],
      "fonteTelas": "Guia Nexti Docs, da base de conhecimento Nexti no Octadesk, com nomes ocultados",
      "campos": [
        {
          "grupo": "Modelo de documento",
          "termo": "Nome",
          "descricao": "Identificação do modelo, por exemplo ASO, Curso NR ou Exame psicotécnico."
        },
        {
          "grupo": "Modelo de documento",
          "termo": "Vínculo",
          "descricao": "Define se o documento pertence a um colaborador ou a um posto."
        },
        {
          "grupo": "Modelo de documento",
          "termo": "Tipo de documento",
          "descricao": "Categoria do documento, por exemplo Documentos Gerais."
        },
        {
          "grupo": "Modelo de documento",
          "termo": "Notificar responsável",
          "descricao": "Avisa o responsável informado em Cadastros > Área sobre o documento a vencer."
        },
        {
          "grupo": "Modelo de documento",
          "termo": "Notificar supervisor",
          "descricao": "Avisa o supervisor informado em Cadastros > Área sobre o documento a vencer."
        },
        {
          "grupo": "Modelo de documento",
          "termo": "E-mails",
          "descricao": "Quem recebe os avisos das ocorrências. Separe vários e-mails por ponto e vírgula."
        },
        {
          "grupo": "Modelo de documento",
          "termo": "Dias para o vencimento",
          "descricao": "Quantos dias antes do vencimento o aviso deve ser enviado."
        },
        {
          "grupo": "Modelo de documento",
          "termo": "Enviar ocorrência por vencer",
          "descricao": "Gera uma ocorrência na Mesa de operação quando o documento entra no prazo definido em Dias para o vencimento."
        },
        {
          "grupo": "Modelo de documento",
          "termo": "Enviar ocorrência vencendo no dia",
          "descricao": "Gera uma ocorrência na data de vencimento do documento."
        },
        {
          "grupo": "Modelo de documento",
          "termo": "Enviar ocorrência vencido",
          "descricao": "Gera uma ocorrência depois que o documento vence."
        },
        {
          "grupo": "Documento",
          "termo": "Vínculo, Colaborador ou Posto e Modelo de documento",
          "descricao": "Indicam a quem o documento pertence e qual modelo ele segue."
        },
        {
          "grupo": "Documento",
          "termo": "Data de emissão e Vencimento",
          "descricao": "Período de validade do documento. Sem prazo, deixe o vencimento vazio."
        },
        {
          "grupo": "Documento",
          "termo": "Enviar ocorrência",
          "descricao": "Liga as ocorrências configuradas no modelo para esse documento."
        },
        {
          "grupo": "Documento",
          "termo": "Anexar arquivo e Observação",
          "descricao": "Guardam o arquivo do documento e um comentário sobre ele."
        }
      ],
      "checklist": [
        "O modelo tem nome, vínculo e tipo de documento.",
        "Os e-mails e os dias para o vencimento estão preenchidos.",
        "As ocorrências desejadas estão ligadas no modelo.",
        "O documento foi vinculado ao colaborador ou posto certo, com as datas corretas.",
        "Enviar ocorrência está ligada no documento e o arquivo foi anexado, se necessário."
      ],
      "faq": [],
      "materiais": [
        {
          "titulo": "Guia Rápido: Nexti Docs (dados ocultados)",
          "url": "materiais/guia-rapido-nexti-docs.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": [],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Nexti Docs",
            "url": "https://nexti.octadesk.com/kb/article/nexti-docs",
            "arquivo": "Nexti Docs (13 páginas)",
            "dataArquivo": "2024-05-18"
          }
        ],
        "atualizacaoFonte": "Não informada no artigo; data acima é a do arquivo PDF.",
        "importadoEm": "2026-11-16"
      }
    },
    {
      "id": "ori-0021",
      "slug": "como-usar-o-nexti-control",
      "titulo": "Como criar roteiros de visita no Nexti Control?",
      "modulo": "nexti-control",
      "submodulos": [
        "checklist-control",
        "roteiro",
        "qr-code",
        "painel-operacional",
        "nao-conformidade"
      ],
      "status": "publicado",
      "revisao": "2026-11-16",
      "resumo": "Crie checklists e roteiros de visita, agende as visitas, use QR Code e acompanhe as tarefas e as não conformidades no Nexti Control.",
      "palavrasChave": [
        "Nexti Control",
        "Control V1",
        "roteiro",
        "visita",
        "checklist",
        "agendamento",
        "QR Code",
        "painel operacional",
        "não conformidade",
        "rota",
        "supervisão"
      ],
      "finalidade": "Com o Nexti Control você faz roteiros de visitas, coletando fotos e aplicando checklists personalizados. Você acompanha as rotas e as não conformidades e gera relatórios completos. Ajuda no controle de visitas, na produtividade e no acompanhamento de atividades externas.",
      "preparacao": [
        "Defina as perguntas do checklist e quais respostas geram não conformidade.",
        "Saiba os postos ou locais externos que serão visitados e quem fará cada visita.",
        "Tenha os e-mails de quem deve ser avisado sobre não conformidades.",
        "Você precisa de acesso ao menu Nexti Control."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Crie o checklist",
          "texto": "Em Nexti Control > Checklist, clique em Novo checklist, informe o nome, as datas de início e fim e escolha os tipos de ocorrência das perguntas."
        },
        {
          "titulo": "Crie o roteiro",
          "texto": "Em Nexti Control > Roteiro, clique em Novo, informe o nome e a data de início, que não pode ser retroativa. A data final é opcional."
        },
        {
          "titulo": "Ligue as opções do roteiro",
          "texto": "Escolha se exige deslocamento, localização na tarefa, foto no deslocamento, na tarefa ou no checklist e se envia notificação de visita agendada."
        },
        {
          "titulo": "Agende as visitas",
          "texto": "Na aba Agendamentos, informe o posto, o checklist, o usuário, as datas e, se quiser, a recorrência."
        },
        {
          "titulo": "Gere o QR Code",
          "texto": "Em Nexti Control > QR Code, clique em Novo, escolha se terá logo, selecione o posto e o checklist e salve."
        },
        {
          "titulo": "Acompanhe as tarefas",
          "texto": "No Painel Operacional, filtre por data e usuário e veja as tarefas a realizar, em execução e realizadas. Clique em uma tarefa para ver tudo o que foi feito."
        },
        {
          "titulo": "Trate as não conformidades",
          "texto": "Em Não conformidade, veja os checklists que geraram não conformidade e trate cada uma, acompanhando pelas abas Pendente, Em execução e Realizadas."
        }
      ],
      "atencao": [
        "A data de início do roteiro é obrigatória e não aceita datas passadas: só do dia atual em diante.",
        "Com Enviar notificação de visita agendada ligada, o usuário recebe no aplicativo os dados de cada nova visita.",
        "Quando uma resposta está configurada para gerar não conformidade e há e-mail cadastrado, o responsável recebe um e-mail.",
        "No Painel Operacional, Nova visita cria uma tarefa para um posto ou para um local externo, mesmo que não seja cliente."
      ],
      "passos": [],
      "telas": [
        {
          "aba": "Checklist",
          "imagens": [
            {
              "src": "assets/telas/nexti-control-v1-01.jpg",
              "legenda": "Em Nexti Control > Checklist, clique em Novo checklist. As abas mostram a situação dos checklists.",
              "alt": "Lista Checklist Control com o menu, as abas e o botão Novo checklist destacados."
            },
            {
              "src": "assets/telas/nexti-control-v1-02.jpg",
              "legenda": "Informe o nome, as datas e escolha os tipos de ocorrência.",
              "alt": "Tela Checklist Control com o nome, as datas e os tipos de ocorrência."
            },
            {
              "src": "assets/telas/nexti-control-v1-03.jpg",
              "legenda": "Tipos de ocorrência: resposta única, múltiplas, texto, escala numérica e Sim/Não.",
              "alt": "Tipos de ocorrência do checklist com a explicação de cada um."
            }
          ]
        },
        {
          "aba": "Roteiro",
          "imagens": [
            {
              "src": "assets/telas/nexti-control-v1-04.jpg",
              "legenda": "Em Nexti Control > Roteiro, clique em Novo. A lista mostra os roteiros criados.",
              "alt": "Lista de roteiros com o menu e o botão Novo destacados."
            },
            {
              "src": "assets/telas/nexti-control-v1-05.jpg",
              "legenda": "Informe o nome e a data de início. A data fim é opcional.",
              "alt": "Tela Roteiro com Nome, Data início e Data fim destacados."
            },
            {
              "src": "assets/telas/nexti-control-v1-06.jpg",
              "legenda": "Ligue as opções de localização, foto e notificação de visita agendada.",
              "alt": "Opções do roteiro com a explicação de cada uma."
            },
            {
              "src": "assets/telas/nexti-control-v1-07.jpg",
              "legenda": "Em Agendamentos, informe posto, checklist, usuário, datas e recorrência.",
              "alt": "Aba Agendamentos com os campos destacados."
            },
            {
              "src": "assets/telas/nexti-control-v1-08.jpg",
              "legenda": "O usuário recebe a notificação de nova visita agendada.",
              "alt": "Notificação de visita agendada no celular."
            },
            {
              "src": "assets/telas/nexti-control-v1-09.jpg",
              "legenda": "No aplicativo, o usuário abre a tarefa, vê os detalhes e inicia.",
              "alt": "Telas do aplicativo com a lista de tarefas, os detalhes do posto e o deslocamento."
            },
            {
              "src": "assets/telas/nexti-control-v1-10.jpg",
              "legenda": "Resposta não conforme gera um e-mail para o responsável.",
              "alt": "E-mail de não conformidade com os dados ocultados."
            }
          ]
        },
        {
          "aba": "QR Code",
          "imagens": [
            {
              "src": "assets/telas/nexti-control-v1-11.jpg",
              "legenda": "Em Nexti Control > QR Code, clique em Novo.",
              "alt": "Lista de QR Codes com o menu e o botão Novo destacados."
            },
            {
              "src": "assets/telas/nexti-control-v1-12.jpg",
              "legenda": "Escolha com ou sem imagem e selecione o posto e o checklist.",
              "alt": "Tela de cadastro do QR Code com as opções de imagem, posto e checklist."
            },
            {
              "src": "assets/telas/nexti-control-v1-13.jpg",
              "legenda": "O QR Code gerado fica ligado ao posto e ao checklist.",
              "alt": "QR Code gerado com o posto e o checklist."
            },
            {
              "src": "assets/telas/nexti-control-v1-14.jpg",
              "legenda": "No aplicativo, o usuário lê o QR Code e vai direto para a tarefa.",
              "alt": "Telas do aplicativo com a leitura do QR Code e os detalhes da tarefa."
            }
          ]
        },
        {
          "aba": "Painel e não conformidade",
          "imagens": [
            {
              "src": "assets/telas/nexti-control-v1-15.jpg",
              "legenda": "No Painel Operacional, filtre e acompanhe as tarefas a realizar, em execução e realizadas.",
              "alt": "Painel Operacional com os filtros e as colunas de tarefas destacados."
            },
            {
              "src": "assets/telas/nexti-control-v1-16.jpg",
              "legenda": "Use o filtro e o botão Nova visita.",
              "alt": "Painel Operacional com os botões de filtro e Nova visita."
            },
            {
              "src": "assets/telas/nexti-control-v1-17.jpg",
              "legenda": "Nova visita por posto: informe posto, colaborador, checklist, data e motivo.",
              "alt": "Tela Tarefa de visita por posto com os campos destacados."
            },
            {
              "src": "assets/telas/nexti-control-v1-18.jpg",
              "legenda": "Nova visita por local externo segue o mesmo padrão.",
              "alt": "Tela Tarefa de visita para local externo."
            },
            {
              "src": "assets/telas/nexti-control-v1-19.jpg",
              "legenda": "Em Não conformidade, trate as ocorrências pelas abas de situação.",
              "alt": "Tela Não conformidades com as abas Pendente, Em execução e Realizadas."
            }
          ]
        }
      ],
      "fonteTelas": "Guia Rápido Nexti Control V1, da base de conhecimento Nexti no Octadesk, com nomes ocultados",
      "campos": [
        {
          "grupo": "Tipos de ocorrência do checklist",
          "termo": "Resposta única",
          "descricao": "Apenas uma resposta, que pode ser parametrizada."
        },
        {
          "grupo": "Tipos de ocorrência do checklist",
          "termo": "Respostas múltiplas",
          "descricao": "Mais de uma resposta, por exemplo os EPIs em uso."
        },
        {
          "grupo": "Tipos de ocorrência do checklist",
          "termo": "Texto",
          "descricao": "Caixa de texto para resposta livre, sem pergunta."
        },
        {
          "grupo": "Tipos de ocorrência do checklist",
          "termo": "Escala numérica",
          "descricao": "Nota numérica, por exemplo em pesquisas de satisfação."
        },
        {
          "grupo": "Tipos de ocorrência do checklist",
          "termo": "Sim / Não",
          "descricao": "Resposta Sim ou Não."
        },
        {
          "grupo": "Opções do roteiro",
          "termo": "Exigir deslocamento e Exigir localização na tarefa",
          "descricao": "Registram a localização atual do usuário no deslocamento e na tarefa."
        },
        {
          "grupo": "Opções do roteiro",
          "termo": "Solicitar foto no deslocamento, na tarefa e no checklist",
          "descricao": "Pedem uma foto no início do deslocamento, no início da tarefa e no checklist."
        },
        {
          "grupo": "Opções do roteiro",
          "termo": "Enviar notificação de visita agendada",
          "descricao": "Avisa o usuário no aplicativo quando uma visita é agendada para ele."
        },
        {
          "grupo": "Agendamentos",
          "termo": "Posto, Checklist e Usuário",
          "descricao": "Onde será a visita, qual checklist será respondido e quem vai responder."
        },
        {
          "grupo": "Agendamentos",
          "termo": "Data início, Data fim e Recorrência",
          "descricao": "Período da visita. A recorrência repete a visita na frequência escolhida até a data fim."
        },
        {
          "grupo": "QR Code",
          "termo": "Com ou sem imagem, Posto e Checklist",
          "descricao": "O QR Code pode ter o logo da empresa no centro e fica ligado a um posto e a um checklist."
        },
        {
          "grupo": "Nova visita",
          "termo": "Posto ou Local externo, Colaborador, Checklist, Data início e Motivo",
          "descricao": "Dados para criar uma tarefa de visita pelo Painel Operacional."
        }
      ],
      "checklist": [
        "O checklist tem nome, período e as perguntas com o tipo de ocorrência certo.",
        "O roteiro tem nome, data de início e as opções de foto e localização desejadas.",
        "As visitas foram agendadas com posto, checklist, usuário e datas.",
        "O QR Code foi gerado e impresso para o posto, quando usado.",
        "As tarefas aparecem no Painel Operacional."
      ],
      "faq": [
        {
          "pergunta": "Para que serve o QR Code?",
          "resposta": "Ao escanear o QR Code no posto, o usuário vai direto para a tarefa do checklist ligado a ele."
        }
      ],
      "materiais": [
        {
          "titulo": "Guia Rápido: Nexti Control V1 (dados ocultados)",
          "url": "materiais/guia-rapido-nexti-control-v1.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": [
        "ori-0022",
        "ori-0023"
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Manual Control V1",
            "url": "https://nexti.octadesk.com/kb/article/manual-control-v1",
            "arquivo": "Guia Rápido Nexti Control V1 (23 páginas)",
            "dataArquivo": ""
          }
        ],
        "atualizacaoFonte": "Não informada no artigo nem no arquivo PDF.",
        "importadoEm": "2026-11-16"
      }
    },
    {
      "id": "ori-0022",
      "slug": "como-programar-visitas-de-supervisao-no-nexti-control-2-0",
      "titulo": "Como programar visitas de supervisão no Nexti Control 2.0?",
      "modulo": "nexti-control-2-0",
      "submodulos": [
        "local",
        "checklist",
        "cronograma",
        "qr-code",
        "aplicativo"
      ],
      "status": "publicado",
      "revisao": "2026-11-16",
      "resumo": "Cadastre locais e checklists, monte o cronograma e o planejamento das visitas do supervisor e acompanhe a execução pelo aplicativo Nexti.",
      "palavrasChave": [
        "Nexti Control 2.0",
        "supervisor",
        "supervisão",
        "visita",
        "local",
        "checklist",
        "cronograma",
        "planejamento",
        "recorrência",
        "QR Code",
        "geolocalização",
        "assinatura",
        "relatório"
      ],
      "finalidade": "No Nexti Control 2.0, o cronograma de supervisão programa as visitas dentro do período e da frequência definidos e deixa a escolha da data de realização com o supervisor. Isso traz mais dinamismo à operação e melhor controle das visitas do mês, com geolocalização, QR Code e acompanhamento do deslocamento.",
      "preparacao": [
        "Liste os locais que serão visitados, com endereço, latitude e longitude (do Google Maps) e os postos de cada um.",
        "Prepare as perguntas do checklist da visita.",
        "Habilite no usuário do supervisor, em Cadastro > Usuário, a opção Acesso a tarefas do tipo supervisor - Control Mobile V2.",
        "Defina a recorrência, os dias de execução e a quantidade de visitas previstas no contrato."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Cadastre o local",
          "texto": "Em Cadastro > Local, preencha local, cliente, postos, endereço, latitude, longitude e o perímetro de confirmação."
        },
        {
          "titulo": "Crie o checklist",
          "texto": "Em Nexti Control 2.0 > Checklist, clique em Novo checklist e crie as perguntas. Você também pode clonar um checklist existente."
        },
        {
          "titulo": "Crie o cronograma",
          "texto": "Em Cronograma, informe o nome, as datas (até 365 dias), o tipo de tarefa Supervisor e as exigências de deslocamento, QR Code e geolocalização."
        },
        {
          "titulo": "Monte o planejamento",
          "texto": "Na aba Planejamento, vincule local, checklist e supervisor e informe recorrência, dias de execução, datas, quantidade de tarefas e tempo de execução."
        },
        {
          "titulo": "Imprima o QR Code",
          "texto": "O QR Code do local é gerado ao criar o local. Em QR Code, selecione os locais e imprima."
        },
        {
          "titulo": "Realize a visita",
          "texto": "No aplicativo, aba Control, o supervisor abre a tarefa, responde o checklist e conclui. Pode coletar a assinatura e compartilhar o comprovante ou o relatório."
        }
      ],
      "atencao": [
        "Todos os campos do cadastro de local são obrigatórios e cada local tem só um cliente. Se o cliente tiver vários postos no mesmo endereço, selecione todos no mesmo local.",
        "O supervisor só aparece na pesquisa do planejamento se o usuário dele tiver a opção de acesso a tarefas do tipo supervisor ligada.",
        "Ocultar exibição de assinatura e Exigir assinatura no app não podem ficar ligadas ao mesmo tempo. Por padrão, a assinatura é opcional.",
        "Tarefa não realizada no prazo exige justificativa. Visitas além das previstas podem ser feitas pelo botão Nova tarefa, e o + inclui uma tarefa avulsa.",
        "O planejamento só pode ser removido se ainda não tiver sido usado. O botão Remover ao lado de Salvar remove o cronograma inteiro."
      ],
      "passos": [],
      "telas": [
        {
          "aba": "Local e checklist",
          "imagens": [
            {
              "src": "assets/telas/nexti-control-2-supervisor-01.jpg",
              "legenda": "O local agrupa os postos que ficam no mesmo endereço.",
              "alt": "Cadastro de local com cliente, postos e endereço."
            },
            {
              "src": "assets/telas/nexti-control-2-supervisor-02.jpg",
              "legenda": "Todos os campos do local são obrigatórios.",
              "alt": "Tela Local com as regras de preenchimento."
            },
            {
              "src": "assets/telas/nexti-control-2-supervisor-03.jpg",
              "legenda": "O checklist reúne perguntas de vários tipos, com foto e observação.",
              "alt": "Exemplo de checklist do Control 2.0."
            },
            {
              "src": "assets/telas/nexti-control-2-supervisor-04.jpg",
              "legenda": "Em Nexti Control 2.0 > Checklist, clique em Novo checklist.",
              "alt": "Tela Checklist Control 2.0 com os tipos de ocorrência."
            },
            {
              "src": "assets/telas/nexti-control-2-supervisor-05.jpg",
              "legenda": "Você pode editar ou clonar um checklist existente.",
              "alt": "Lista de checklists com os botões Editar e Copiar."
            },
            {
              "src": "assets/telas/nexti-control-2-supervisor-06.jpg",
              "legenda": "O QR Code do local é gerado ao criar o local. Selecione e imprima.",
              "alt": "Lista QR Code - Localizações."
            }
          ]
        },
        {
          "aba": "Cronograma e planejamento",
          "imagens": [
            {
              "src": "assets/telas/nexti-control-2-supervisor-07.jpg",
              "legenda": "O cronograma programa as visitas no período e na frequência definidos.",
              "alt": "Tela de cronograma com os campos principais."
            },
            {
              "src": "assets/telas/nexti-control-2-supervisor-08.jpg",
              "legenda": "Informe nome, datas, tipo Supervisor e as exigências.",
              "alt": "Cronograma com tipo de tarefa e opções de check-in."
            },
            {
              "src": "assets/telas/nexti-control-2-supervisor-09.jpg",
              "legenda": "No Planejamento, vincule local, checklist e supervisor e defina a recorrência.",
              "alt": "Aba Planejamento com os campos principais."
            },
            {
              "src": "assets/telas/nexti-control-2-supervisor-10.jpg",
              "legenda": "Informe dias de execução, datas, quantidade de tarefas e tempo de execução.",
              "alt": "Campos complementares do planejamento."
            },
            {
              "src": "assets/telas/nexti-control-2-supervisor-11.jpg",
              "legenda": "Depois de criado, o planejamento pode ser editado ou encerrado.",
              "alt": "Lista de planejamentos com o botão Editar destacado."
            }
          ]
        },
        {
          "aba": "Visita no aplicativo",
          "imagens": [
            {
              "src": "assets/telas/nexti-control-2-supervisor-12.jpg",
              "legenda": "Na aba Control, veja as visitas Pendentes, A executar e Finalizadas.",
              "alt": "Telas do aplicativo com a lista de visitas e a busca por colaborador."
            },
            {
              "src": "assets/telas/nexti-control-2-supervisor-13.jpg",
              "legenda": "Abra a tarefa, responda o checklist e conclua.",
              "alt": "Telas do aplicativo com os detalhes da tarefa e o checklist."
            },
            {
              "src": "assets/telas/nexti-control-2-supervisor-14.jpg",
              "legenda": "Ao concluir, colete a assinatura, que aparece no relatório.",
              "alt": "Telas da coleta de assinatura e do relatório Nexti Control."
            },
            {
              "src": "assets/telas/nexti-control-2-supervisor-15.jpg",
              "legenda": "Compartilhe o comprovante ou o relatório detalhado por WhatsApp ou e-mail.",
              "alt": "Telas de compartilhamento do comprovante e do relatório."
            },
            {
              "src": "assets/telas/nexti-control-2-supervisor-16.jpg",
              "legenda": "Tarefa fora do prazo exige justificativa. Use Nova tarefa ou + para visitas extras.",
              "alt": "Telas de justificativa, nova tarefa e tarefa avulsa."
            }
          ]
        }
      ],
      "fonteTelas": "Guia Rápido Nexti Control 2.0 – Supervisor, da base de conhecimento Nexti no Octadesk, com nomes ocultados",
      "campos": [
        {
          "grupo": "Local",
          "termo": "Local, Cliente e Postos",
          "descricao": "O local agrupa os postos do mesmo endereço físico, de um único cliente."
        },
        {
          "grupo": "Local",
          "termo": "Latitude e Longitude",
          "descricao": "Obtidas no Google Maps, usadas para o check-in por geolocalização."
        },
        {
          "grupo": "Local",
          "termo": "Perímetro de confirmação",
          "descricao": "Distância aceita para confirmar o check-in da visita."
        },
        {
          "grupo": "Cronograma",
          "termo": "Nome, Data início e Data fim",
          "descricao": "Identificação e período do cronograma, com limite de 365 dias."
        },
        {
          "grupo": "Cronograma",
          "termo": "Tipo de tarefa",
          "descricao": "Supervisor, para visitas de supervisão."
        },
        {
          "grupo": "Cronograma",
          "termo": "Exigir deslocamento",
          "descricao": "Mede o tempo de deslocamento de um posto para o outro."
        },
        {
          "grupo": "Cronograma",
          "termo": "Check-in QR Code",
          "descricao": "Exige a leitura do QR Code antes da visita."
        },
        {
          "grupo": "Cronograma",
          "termo": "Check-in Geolocalização",
          "descricao": "Confere a localização na hora da visita com a latitude e a longitude do local."
        },
        {
          "grupo": "Planejamento",
          "termo": "Recorrência",
          "descricao": "Periodicidade da visita: todos os dias, semanal, mensal e outras."
        },
        {
          "grupo": "Planejamento",
          "termo": "Dias de execução",
          "descricao": "Dias em que a visita pode ser feita, por exemplo dias úteis."
        },
        {
          "grupo": "Planejamento",
          "termo": "Quantidade de tarefas",
          "descricao": "Quantas visitas devem ser feitas em cada recorrência, por exemplo 1 vez no mês."
        },
        {
          "grupo": "Planejamento",
          "termo": "Tempo de execução",
          "descricao": "Tempo máximo para realizar a visita."
        }
      ],
      "checklist": [
        "O local tem cliente, postos, endereço, coordenadas e perímetro.",
        "O checklist da visita foi criado.",
        "O usuário do supervisor tem a opção de tarefas do tipo supervisor ligada.",
        "O cronograma tem tipo Supervisor e as exigências corretas.",
        "O planejamento tem local, checklist, supervisor, recorrência e quantidade de tarefas.",
        "O QR Code foi impresso e colocado no local, se o check-in por QR Code for usado."
      ],
      "faq": [
        {
          "pergunta": "Outro colaborador pode fazer a visita no lugar do supervisor?",
          "resposta": "Sim. No aplicativo, o campo Busca colaborador permite fazer as atividades de outro colaborador, por exemplo quando um reserva técnica faz a cobertura do contrato."
        }
      ],
      "materiais": [
        {
          "titulo": "Guia Rápido: Nexti Control 2.0 – Supervisor (dados ocultados)",
          "url": "materiais/guia-rapido-nexti-control-2-supervisor.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": [
        "ori-0023",
        "ori-0021"
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Nexti Control 2.0 - Supervisor",
            "url": "https://nexti.octadesk.com/kb/article/nexti-control-2-0-supervisor",
            "arquivo": "Guia Rápido Nexti Control 2.0 - Supervisor (19 páginas)",
            "dataArquivo": ""
          }
        ],
        "atualizacaoFonte": "Não informada no artigo nem no arquivo PDF.",
        "importadoEm": "2026-11-16"
      }
    },
    {
      "id": "ori-0023",
      "slug": "como-programar-rondas-operacionais-no-nexti-control-2-0",
      "titulo": "Como programar rondas operacionais no Nexti Control 2.0?",
      "modulo": "nexti-control-2-0",
      "submodulos": [
        "local",
        "ponto-de-atividade",
        "atividade",
        "checklist",
        "cronograma",
        "qr-code",
        "aplicativo"
      ],
      "status": "publicado",
      "revisao": "2026-11-16",
      "resumo": "Cadastre locais e pontos de atividade, crie a atividade da ronda e o cronograma operacional e acompanhe a execução pelo aplicativo Nexti.",
      "palavrasChave": [
        "Nexti Control 2.0",
        "operacional",
        "ronda",
        "ponto de atividade",
        "checkpoint",
        "atividade",
        "cronograma",
        "bastão de ronda",
        "QR Code",
        "geolocalização",
        "tarefa incompleta"
      ],
      "finalidade": "No Nexti Control 2.0 você faz roteiros de visitas, coleta fotos, aplica checklists, acompanha as não conformidades e gera relatórios e dashboards. No uso operacional, a atividade representa a ronda do contrato: ela passa por pontos de atividade (checkpoints), como um bastão de ronda.",
      "preparacao": [
        "Liste os locais e os pontos de passagem da ronda (por exemplo, Prédio A e Prédio B), com latitude e longitude se for usar check-in por geolocalização.",
        "Prepare os checklists que serão respondidos em cada ponto.",
        "Habilite o módulo Control V2 Operacional, em Cadastro > Usuários, para os colaboradores que farão a ronda.",
        "Defina os horários e quantas rondas por dia serão feitas."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Cadastre o local",
          "texto": "Em Cadastro > Local, preencha local, cliente, postos, endereço, coordenadas e perímetro de confirmação."
        },
        {
          "titulo": "Cadastre os pontos de atividade",
          "texto": "Em Cadastro > Ponto Atividade, informe o nome, o cliente e o local e, se quiser, latitude, longitude e perímetro."
        },
        {
          "titulo": "Crie o checklist",
          "texto": "Em Nexti Control 2.0 > Checklist, clique em Novo checklist. Você também pode editar ou clonar um checklist."
        },
        {
          "titulo": "Crie a atividade",
          "texto": "Em Atividade, informe o nome, o tempo máximo de execução e a tolerância de início. Depois, indique local, pontos de atividade e checklists."
        },
        {
          "titulo": "Crie o cronograma",
          "texto": "Em Cronograma, informe nome, datas e o tipo Operacional. Escolha a atividade, o posto, os colaboradores e a recorrência."
        },
        {
          "titulo": "Execute a ronda",
          "texto": "No aplicativo, aba Control, o colaborador abre a atividade, inicia e registra cada ponto. Ao concluir, pode compartilhar o comprovante ou o relatório."
        }
      ],
      "atencao": [
        "Sem latitude e longitude no ponto de atividade, o check-in por localização não fica disponível.",
        "Não é possível escolher locais de um cliente diferente do informado no ponto de atividade.",
        "Os checklists são respondidos em cada ponto. Exemplo: 4 pontos e 2 checklists significam 2 checklists em cada um dos 4 pontos.",
        "No cronograma, só é possível selecionar um posto por vez.",
        "Rondas sem horário específico podem ser lançadas de uma vez (por exemplo, 4 tarefas). Com horários específicos, cada tarefa é lançada separadamente.",
        "Se o colaborador tentar finalizar antes de passar por todos os pontos, o sistema avisa que a tarefa está incompleta e pede uma justificativa."
      ],
      "passos": [],
      "telas": [
        {
          "aba": "Local e pontos",
          "imagens": [
            {
              "src": "assets/telas/nexti-control-2-operacional-01.jpg",
              "legenda": "Em Cadastro > Local, preencha todos os campos.",
              "alt": "Tela Local com as regras de preenchimento."
            },
            {
              "src": "assets/telas/nexti-control-2-operacional-02.jpg",
              "legenda": "Em Cadastro > Ponto Atividade, informe o ponto, o cliente e o local.",
              "alt": "Tela Ponto de Atividade com os campos."
            },
            {
              "src": "assets/telas/nexti-control-2-operacional-03.jpg",
              "legenda": "Em Nexti Control 2.0 > Checklist, clique em Novo checklist.",
              "alt": "Tela Checklist Control 2.0 com os tipos de ocorrência."
            },
            {
              "src": "assets/telas/nexti-control-2-operacional-04.jpg",
              "legenda": "Você pode editar ou clonar um checklist existente.",
              "alt": "Lista de checklists com os botões Editar e Copiar."
            }
          ]
        },
        {
          "aba": "Atividade e cronograma",
          "imagens": [
            {
              "src": "assets/telas/nexti-control-2-operacional-05.jpg",
              "legenda": "A atividade é a programação da ronda, ligada aos pontos de atividade.",
              "alt": "Tela Nova atividade."
            },
            {
              "src": "assets/telas/nexti-control-2-operacional-06.jpg",
              "legenda": "Informe o nome, o tempo máximo e a tolerância de início.",
              "alt": "Campos da nova atividade."
            },
            {
              "src": "assets/telas/nexti-control-2-operacional-07.jpg",
              "legenda": "Indique o local, os pontos de atividade e os checklists.",
              "alt": "Vínculo de local, ponto de atividade e checklist na atividade."
            },
            {
              "src": "assets/telas/nexti-control-2-operacional-08.jpg",
              "legenda": "No cronograma, informe nome, datas e o tipo Operacional.",
              "alt": "Tela de cronograma operacional."
            },
            {
              "src": "assets/telas/nexti-control-2-operacional-09.jpg",
              "legenda": "Escolha a atividade, o posto, os colaboradores e a recorrência.",
              "alt": "Planejamento do cronograma operacional."
            },
            {
              "src": "assets/telas/nexti-control-2-operacional-10.jpg",
              "legenda": "O QR Code é gerado ao criar o local. Selecione e imprima.",
              "alt": "Lista QR Code - Localizações."
            }
          ]
        },
        {
          "aba": "Ronda no aplicativo",
          "imagens": [
            {
              "src": "assets/telas/nexti-control-2-operacional-11.jpg",
              "legenda": "Na aba Control, veja as atividades e busque outro colaborador, se preciso.",
              "alt": "Telas do aplicativo com a lista de atividades."
            },
            {
              "src": "assets/telas/nexti-control-2-operacional-12.jpg",
              "legenda": "Abra a atividade para ver os pontos e o tempo máximo.",
              "alt": "Telas do aplicativo com os detalhes da tarefa."
            },
            {
              "src": "assets/telas/nexti-control-2-operacional-13.jpg",
              "legenda": "Ao iniciar, o tempo começa a contar e os pontos mostram o percentual.",
              "alt": "Telas com a lista de pontos e a validação do ponto."
            },
            {
              "src": "assets/telas/nexti-control-2-operacional-14.jpg",
              "legenda": "Finalizar antes de todos os pontos pede confirmação e justificativa.",
              "alt": "Telas com o aviso de tarefa incompleta."
            },
            {
              "src": "assets/telas/nexti-control-2-operacional-15.jpg",
              "legenda": "Ao concluir, compartilhe o comprovante ou o relatório.",
              "alt": "Telas de compartilhamento da tarefa."
            },
            {
              "src": "assets/telas/nexti-control-2-operacional-16.jpg",
              "legenda": "O relatório detalhado é gerado e pode ser compartilhado.",
              "alt": "Telas da fila de relatórios e do relatório detalhado."
            },
            {
              "src": "assets/telas/nexti-control-2-operacional-17.jpg",
              "legenda": "Tarefa fora do prazo exige justificativa. Use Nova tarefa para visitas extras.",
              "alt": "Telas de justificativa e de nova tarefa."
            }
          ]
        }
      ],
      "fonteTelas": "Guia Rápido Nexti Control 2.0 – Operacional, da base de conhecimento Nexti no Octadesk, com nomes ocultados",
      "campos": [
        {
          "grupo": "Ponto de atividade",
          "termo": "Nome do ponto de atividade",
          "descricao": "Ponto de passagem que o colaborador registra na ronda."
        },
        {
          "grupo": "Ponto de atividade",
          "termo": "Latitude, Longitude e Perímetro de confirmação",
          "descricao": "Opcionais, mas necessários para a trava de check-in por geolocalização."
        },
        {
          "grupo": "Ponto de atividade",
          "termo": "Cliente e Local",
          "descricao": "A quem o ponto pertence."
        },
        {
          "grupo": "Atividade",
          "termo": "Nome da atividade",
          "descricao": "Identificação da ronda, por exemplo Ronda Contrato Nexti."
        },
        {
          "grupo": "Atividade",
          "termo": "Tempo máximo de execução",
          "descricao": "Em minutos, prazo para concluir a atividade inteira. Opcional."
        },
        {
          "grupo": "Atividade",
          "termo": "Tolerância de início",
          "descricao": "Prazo, a partir do horário previsto no cronograma, em que ainda é possível iniciar. Opcional."
        },
        {
          "grupo": "Atividade",
          "termo": "Local, Ponto de atividade e Checklist",
          "descricao": "Onde a ronda passa e o que deve ser respondido em cada ponto."
        },
        {
          "grupo": "Cronograma",
          "termo": "Tipo de tarefa",
          "descricao": "Operacional, para rondas."
        },
        {
          "grupo": "Cronograma",
          "termo": "Atividade, Posto e Colaboradores",
          "descricao": "Qual atividade, de qual posto e quem pode executar."
        },
        {
          "grupo": "Cronograma",
          "termo": "Dias de execução, datas, quantidade de tarefas e Horário de início",
          "descricao": "Seguem o mesmo conceito do cronograma de supervisão."
        }
      ],
      "checklist": [
        "O local e os pontos de atividade foram cadastrados com o cliente certo.",
        "As coordenadas foram informadas onde houver check-in por localização.",
        "A atividade tem os pontos e os checklists corretos.",
        "Os colaboradores têm o módulo Control V2 Operacional habilitado.",
        "O cronograma tem tipo Operacional, posto, colaboradores e horários corretos.",
        "Uma ronda de teste foi iniciada e concluída no aplicativo."
      ],
      "faq": [
        {
          "pergunta": "Quando o botão de iniciar a atividade fica disponível?",
          "resposta": "Se a tarefa tiver horário definido, o botão só fica clicável quando chega o horário."
        }
      ],
      "materiais": [
        {
          "titulo": "Guia Rápido: Nexti Control 2.0 – Operacional (dados ocultados)",
          "url": "materiais/guia-rapido-nexti-control-2-operacional.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": [
        "ori-0022",
        "ori-0021"
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Nexti Control 2.0 - Operacional",
            "url": "https://nexti.octadesk.com/kb/article/nexti-control-2-0-operacional",
            "arquivo": "Guia Rápido Nexti Control 2.0 - Operacional (22 páginas)",
            "dataArquivo": ""
          }
        ],
        "atualizacaoFonte": "Não informada no artigo nem no arquivo PDF.",
        "importadoEm": "2026-11-16"
      }
    },
    {
      "status": "publicado",
      "revisao": "2026-11-16",
      "passos": [],
      "id": "ori-0024",
      "slug": "como-configurar-a-internet-do-terminal",
      "titulo": "Como conectar o terminal à internet por Wi-Fi ou chip (APN)?",
      "modulo": "cadastros",
      "submodulos": [
        "terminais"
      ],
      "resumo": "Gere o código de acesso administrativo na Mesa de operação e, no terminal, configure a rede Wi-Fi ou a APN do chip da operadora.",
      "palavrasChave": [
        "terminal",
        "TBI",
        "BP4",
        "wi-fi",
        "wifi",
        "APN",
        "chip",
        "operadora",
        "internet",
        "rede",
        "código administrativo",
        "gerar código",
        "comandos remotos"
      ],
      "finalidade": "O terminal biométrico precisa de internet para enviar as marcações ao Nexti. Ele pode usar uma rede Wi-Fi ou um chip de operadora (APN). As duas configurações são feitas na área administrativa do próprio terminal, liberada por um código gerado na Mesa de operação.",
      "preparacao": [
        "Saiba o código do terminal (fica na etiqueta e na Mesa de operação).",
        "Tenha acesso à Mesa de operação, ou uma digital com acesso administrativo no terminal.",
        "Para Wi-Fi: o nome da rede e a senha.",
        "Para chip: o chip já ativado e os dados de APN da operadora (servidor, usuário e senha)."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Encontre o terminal",
          "texto": "Na Mesa de operação, abra o filtro, digite o código do terminal no campo de terminais e clique em Filtrar. Você é levado ao posto em que ele está vinculado."
        },
        {
          "titulo": "Abra os comandos remotos",
          "texto": "Clique no ícone de terminal no canto superior direito do posto, localize o terminal pelo código e clique na engrenagem."
        },
        {
          "titulo": "Gere o código",
          "texto": "Em Comandos remotos, clique em Executar ao lado de Gerar código e anote o código gerado."
        },
        {
          "titulo": "Entre na área administrativa",
          "texto": "No terminal, toque na engrenagem do canto superior esquerdo, toque em Usar senha e digite o código."
        },
        {
          "titulo": "Configure Wi-Fi",
          "texto": "Toque em Configurar Wi-Fi, escolha a rede, informe a senha, se houver, e toque em Conectar. O terminal reinicia já conectado."
        },
        {
          "titulo": "Ou configure a APN",
          "texto": "Insira o chip na parte traseira e segure o botão de ligar por cerca de 10 segundos para reiniciar. Gere o código e entre na área administrativa, toque em Configurar APN, preencha servidor, usuário e senha da operadora e toque em Salvar."
        }
      ],
      "atencao": [
        "O código de acesso administrativo muda de hora em hora. Gere um novo se o anterior não funcionar.",
        "Depois de trocar o chip, reinicie o terminal para que ele reconheça o chip novo.",
        "Os dados de APN dependem da operadora do chip. Confira com a operadora antes de salvar."
      ],
      "telas": [
        {
          "aba": "Código de acesso",
          "imagens": [
            {
              "src": "assets/telas/terminal-internet-01.jpg",
              "legenda": "Na Mesa de operação, abra o filtro.",
              "alt": "Mesa de operação com o ícone de filtro destacado e os nomes de clientes ocultados."
            },
            {
              "src": "assets/telas/terminal-internet-02.jpg",
              "legenda": "Digite o código do terminal no campo de terminais e clique em Filtrar.",
              "alt": "Janela de filtro geral com o campo de terminais destacado e o código ocultado."
            },
            {
              "src": "assets/telas/terminal-internet-03.jpg",
              "legenda": "No posto em que o terminal está vinculado, clique no ícone de terminal.",
              "alt": "Posto na Mesa de operação com o ícone de terminal destacado e os nomes ocultados."
            },
            {
              "src": "assets/telas/terminal-internet-04.jpg",
              "legenda": "Clique na engrenagem do terminal e, em Comandos remotos, em Executar ao lado de Gerar código.",
              "alt": "Painel do terminal com o comando Gerar código destacado e os números do aparelho ocultados."
            },
            {
              "src": "assets/telas/terminal-internet-05.jpg",
              "legenda": "No terminal, toque na engrenagem, depois em Usar senha, e digite o código gerado.",
              "alt": "Tela inicial do terminal com a engrenagem destacada e teclado para a senha administrativa."
            }
          ]
        },
        {
          "aba": "Wi-Fi",
          "imagens": [
            {
              "src": "assets/telas/terminal-internet-06.jpg",
              "legenda": "Na área administrativa, toque em Configurar Wi-Fi, escolha a rede e toque em Conectar.",
              "alt": "Menu de configurações do terminal com a opção Configurar Wifi destacada."
            }
          ]
        },
        {
          "aba": "Chip (APN)",
          "imagens": [
            {
              "src": "assets/telas/terminal-internet-07.jpg",
              "legenda": "Insira o chip na parte traseira e segure o botão de ligar por cerca de 10 segundos.",
              "alt": "Parte traseira do terminal com o compartimento do chip e lateral com o botão de ligar."
            },
            {
              "src": "assets/telas/terminal-internet-08.jpg",
              "legenda": "Toque em Configurar APN, preencha os dados da operadora e toque em Salvar.",
              "alt": "Menu com Configurar APN destacado, exemplo de dados das operadoras e tela de configuração da APN."
            }
          ]
        }
      ],
      "fonteTelas": "Manuais “Configuração APN” e “Configuração WIFI”, da base de conhecimento Nexti no Octadesk, com nomes e números dos aparelhos ocultados",
      "campos": [
        {
          "grupo": "Comandos remotos",
          "termo": "Gerar código",
          "descricao": "Cria o código temporário que libera a área administrativa do terminal."
        },
        {
          "grupo": "Comandos remotos",
          "termo": "Atualizar colaboradores, Reiniciar e Atualizar data",
          "descricao": "Outros comandos enviados ao terminal pela Mesa de operação."
        },
        {
          "grupo": "Configuração de APN",
          "termo": "Servidor, Usuário e Senha",
          "descricao": "Dados de acesso à internet informados pela operadora do chip."
        },
        {
          "grupo": "Configuração de APN",
          "termo": "Rede",
          "descricao": "Tipo de rede móvel usado pelo chip, por exemplo automática (2G/3G)."
        }
      ],
      "checklist": [
        "O código do terminal foi localizado na Mesa de operação.",
        "O código de acesso foi gerado e usado dentro da mesma hora.",
        "A rede Wi-Fi ou a APN foi salva e o terminal reiniciou.",
        "Depois de reiniciar, o terminal mostra sinal de rede."
      ],
      "faq": [
        {
          "pergunta": "Preciso gerar o código se tiver uma digital com acesso administrativo?",
          "resposta": "Não. Com essa digital, você entra na área administrativa direto no terminal."
        },
        {
          "pergunta": "Onde encontro os dados de APN?",
          "resposta": "Com a operadora do chip. O manual traz exemplos de Vivo, Claro e TIM, mas confirme com a operadora."
        }
      ],
      "materiais": [
        {
          "titulo": "Guia Rápido: Internet do terminal — Wi-Fi e APN (dados ocultados)",
          "url": "materiais/guia-rapido-terminal-internet.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": [
        "ori-0003",
        "ori-0025",
        "ori-0027"
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Manual Configuração APN",
            "url": "https://nexti.octadesk.com/kb/article/manual-configuracao-apn",
            "arquivo": "MANUAL DE COMO CONFIGURAR A APN (5 páginas)",
            "dataArquivo": "2019-04-30"
          },
          {
            "titulo": "Manual Configuração WIFI",
            "url": "https://nexti.octadesk.com/kb/article/manual-configuracao-wifi",
            "arquivo": "MANUAL DE COMO CONFIGURAR A WIFI (4 páginas, mesmas telas do código administrativo)",
            "dataArquivo": "2020-07-22"
          }
        ],
        "atualizacaoFonte": "Não informada no artigo; datas acima são as dos arquivos PDF.",
        "importadoEm": "2026-11-16"
      }
    },
    {
      "status": "publicado",
      "revisao": "2026-11-16",
      "passos": [],
      "id": "ori-0025",
      "slug": "como-sincronizar-o-terminal-pelo-bluetooth",
      "titulo": "Como enviar as marcações do terminal pelo Bluetooth?",
      "modulo": "cadastros",
      "submodulos": [
        "terminais"
      ],
      "resumo": "Em locais sem internet, o supervisor lê o QR Code do terminal pelo aplicativo Nexti e envia as marcações guardadas no terminal para o sistema.",
      "palavrasChave": [
        "terminal",
        "BP4",
        "bluetooth",
        "sincronizar",
        "sincronismo offline",
        "QR Code",
        "sem internet",
        "aplicativo Nexti",
        "supervisor"
      ],
      "finalidade": "Terminais instalados em locais com pouca cobertura de rede guardam as marcações. Com a sincronização via Bluetooth, o supervisor captura esses dados com o celular e, quando o celular tiver internet, eles chegam ao Nexti para serem tratados pela Mesa de operação.",
      "preparacao": [
        "Celular do supervisor com o aplicativo Nexti instalado e Bluetooth e câmera liberados.",
        "Acesso à área administrativa do terminal (veja a orientação de internet do terminal)."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Abra as configurações do terminal",
          "texto": "Toque na engrenagem no canto superior esquerdo e depois em Outras configurações."
        },
        {
          "titulo": "Mostre o QR Code",
          "texto": "Toque em Sincronizar via Bluetooth. O terminal mostra um QR Code."
        },
        {
          "titulo": "Abra a sincronização no aplicativo",
          "texto": "No aplicativo Nexti, abra as configurações da conta e toque em Sincronizar com BP4."
        },
        {
          "titulo": "Conecte",
          "texto": "Toque em Conectar e aponte a câmera para o QR Code da tela do terminal."
        },
        {
          "titulo": "Confira o envio",
          "texto": "Ao final, o celular mostra Conectado e Sincronizado com sucesso. Quando o celular tiver internet, os dados são enviados ao Nexti automaticamente."
        }
      ],
      "atencao": [
        "O QR Code é do terminal que está à sua frente. Não fotografe nem compartilhe esse código.",
        "Os dados só chegam ao Nexti quando o celular se conectar à internet.",
        "Se o terminal mostrar Não há dados para sincronizar, não há marcações pendentes."
      ],
      "telas": [
        {
          "aba": "No terminal",
          "imagens": [
            {
              "src": "assets/telas/terminal-bluetooth-01.jpg",
              "legenda": "Toque na engrenagem e depois em Outras configurações.",
              "alt": "Tela inicial do terminal com a engrenagem destacada e menu com Outras configurações."
            },
            {
              "src": "assets/telas/terminal-bluetooth-02.jpg",
              "legenda": "Toque em Sincronizar via Bluetooth. O terminal mostra o QR Code.",
              "alt": "Lista de outras configurações e tela de sincronismo com o QR Code ocultado."
            }
          ]
        },
        {
          "aba": "No aplicativo",
          "imagens": [
            {
              "src": "assets/telas/terminal-bluetooth-03.jpg",
              "legenda": "No aplicativo, toque em Sincronizar com BP4, depois em Conectar, e aponte a câmera para o QR Code.",
              "alt": "Telas do aplicativo Nexti com Sincronizar com BP4, o botão Conectar e a câmera."
            },
            {
              "src": "assets/telas/terminal-bluetooth-04.jpg",
              "legenda": "Ao final, o celular mostra Sincronizado com sucesso.",
              "alt": "Aplicativo com Conectado e Sincronizado com sucesso e terminal sem dados pendentes."
            }
          ]
        }
      ],
      "fonteTelas": "Manual “Sincronização via Bluetooth”, da base de conhecimento Nexti no Octadesk, com o QR Code e o código do terminal ocultados",
      "campos": [
        {
          "grupo": "Aplicativo Nexti",
          "termo": "Sincronismo com BP4",
          "descricao": "Mostra se o celular conectou ao terminal e se os dados foram copiados."
        },
        {
          "grupo": "Aplicativo Nexti",
          "termo": "Sincronismo com nuvem",
          "descricao": "Mostra se ainda há arquivos no celular esperando internet para ir ao servidor."
        }
      ],
      "checklist": [
        "O terminal mostra o QR Code de sincronismo.",
        "O aplicativo mostra Conectado e Sincronizado com sucesso.",
        "Em Sincronismo com nuvem, não há arquivos pendentes depois que o celular teve internet."
      ],
      "faq": [
        {
          "pergunta": "Quem faz essa sincronização?",
          "resposta": "O supervisor, pelo aplicativo Nexti no celular."
        }
      ],
      "materiais": [
        {
          "titulo": "Guia Rápido: Sincronização via Bluetooth (dados ocultados)",
          "url": "materiais/guia-rapido-terminal-bluetooth.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": [
        "ori-0024",
        "ori-0027"
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Manual Sincronização via Bluetooth",
            "url": "https://nexti.octadesk.com/kb/article/manual-sincronizacao-via-bluetooth",
            "arquivo": "Sincronização via Bluetooth (5 páginas)",
            "dataArquivo": "2019-10-23"
          }
        ],
        "atualizacaoFonte": "Não informada no artigo; datas acima são as dos arquivos PDF.",
        "importadoEm": "2026-11-16"
      }
    },
    {
      "status": "publicado",
      "revisao": "2026-11-16",
      "passos": [],
      "id": "ori-0026",
      "slug": "como-fixar-o-terminal",
      "titulo": "Como fixar o terminal na parede?",
      "modulo": "cadastros",
      "submodulos": [
        "terminais"
      ],
      "resumo": "Fixe o terminal biométrico com fita dupla face ou com o suporte de metal parafusado, perto de uma tomada e a cerca de 1,50 m do chão.",
      "palavrasChave": [
        "terminal",
        "TBI",
        "fixação",
        "instalação",
        "parede",
        "suporte",
        "fita dupla face",
        "altura",
        "tomada"
      ],
      "finalidade": "Orienta a instalação física do Terminal Biométrico Inteligente Nexti no posto, com os dois modos de fixação recomendados.",
      "preparacao": [
        "Com fita: fita dupla face 3M (de boa qualidade) e tesoura.",
        "Com suporte: suporte de metal (vem no kit), 3 parafusos de 5 mm com bucha e furadeira.",
        "Um local perto de tomada, com rede Wi-Fi ou sinal de celular e fácil acesso para os colaboradores."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Com fita dupla face",
          "texto": "Aplique dois ou três pedaços de fita na parte traseira do terminal e fixe-o no local escolhido."
        },
        {
          "titulo": "Escolha a altura",
          "texto": "A altura aconselhada é de cerca de 1,50 m, perto de uma tomada."
        },
        {
          "titulo": "Com suporte: marque e fure",
          "texto": "Use o suporte como gabarito para marcar os furos, fure, coloque as buchas e parafuse o suporte na parede."
        },
        {
          "titulo": "Encaixe o terminal",
          "texto": "Encaixe o terminal no suporte, observando os encaixes, até ficar firme."
        }
      ],
      "atencao": [
        "Outras formas de fixação ficam sob total responsabilidade do instalador.",
        "Considere tomada próxima, conexão com a rede, ergonomia e acesso antes de furar a parede."
      ],
      "telas": [
        {
          "aba": "Fita dupla face",
          "imagens": [
            {
              "src": "assets/telas/terminal-fixacao-01.jpg",
              "legenda": "Aplique dois ou três pedaços de fita dupla face na parte traseira do terminal.",
              "alt": "Parte traseira do terminal com duas faixas de fita dupla face e a etiqueta de identificação ocultada."
            },
            {
              "src": "assets/telas/terminal-fixacao-02.jpg",
              "legenda": "Fixe o terminal perto de uma tomada, a cerca de 1,50 m do chão.",
              "alt": "Terminal fixado na parede ao lado de uma tomada."
            }
          ]
        },
        {
          "aba": "Suporte de metal",
          "imagens": [
            {
              "src": "assets/telas/terminal-fixacao-03.jpg",
              "legenda": "Parafuse o suporte na parede e encaixe o terminal nele.",
              "alt": "Suporte de metal com os pontos de fixação e terminal encaixado no suporte."
            },
            {
              "src": "assets/telas/terminal-fixacao-04.jpg",
              "legenda": "Assim fica o suporte encaixado na posição correta.",
              "alt": "Suporte encaixado corretamente na parte traseira do terminal."
            }
          ]
        }
      ],
      "fonteTelas": "“Manual de Fixação dos Terminais”, da base de conhecimento Nexti no Octadesk, com a etiqueta de identificação do aparelho ocultada",
      "campos": [],
      "checklist": [
        "O terminal ficou firme na parede.",
        "Há uma tomada próxima.",
        "O terminal está a uma altura confortável para a maioria dos colaboradores.",
        "O local tem Wi-Fi ou sinal de celular."
      ],
      "faq": [],
      "materiais": [
        {
          "titulo": "Manual de Fixação dos Terminais (dados ocultados)",
          "url": "materiais/manual-fixacao-dos-terminais.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": [
        "ori-0027",
        "ori-0024"
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Manual de Fixação dos Terminais",
            "url": "https://nexti.octadesk.com/kb/article/manual-de-fixacao-dos-terminais",
            "arquivo": "MANUAL DE FIXAÇÃO DOS TERMINAIS (5 páginas)",
            "dataArquivo": "2018-12-06"
          }
        ],
        "atualizacaoFonte": "Não informada no artigo; datas acima são as dos arquivos PDF.",
        "importadoEm": "2026-11-16"
      }
    },
    {
      "status": "publicado",
      "revisao": "2026-11-16",
      "passos": [],
      "id": "ori-0027",
      "slug": "como-resolver-problemas-no-terminal",
      "titulo": "O que fazer quando o terminal está desligado?",
      "modulo": "cadastros",
      "submodulos": [
        "terminais"
      ],
      "resumo": "Religue o terminal pelo botão, confira a tomada e, se ainda não funcionar, force o reinício pelo botão de boot.",
      "palavrasChave": [
        "terminal",
        "TBI",
        "problema",
        "desligado",
        "não liga",
        "tomada",
        "boot",
        "reiniciar",
        "religar",
        "suporte"
      ],
      "finalidade": "Reúne as soluções fáceis para falhas comuns do Terminal Biométrico Nexti, que o colaborador do posto ou o supervisor podem fazer no local.",
      "preparacao": [
        "Um clipe de papel, para o botão de boot.",
        "Outro aparelho eletrônico para testar a tomada."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Religue o terminal",
          "texto": "Segure o botão da parte inferior direita do terminal por cerca de 20 segundos."
        },
        {
          "titulo": "Confira a tomada",
          "texto": "Se não ligar, teste a tomada com outro aparelho para ver se ela está funcionando."
        },
        {
          "titulo": "Force o boot",
          "texto": "Se houver energia, pressione com um clipe o botão de boot, dentro do pequeno orifício da parte inferior esquerda."
        },
        {
          "titulo": "Procure o suporte",
          "texto": "Se o problema continuar, fale com o Suporte e Implantação Nexti."
        }
      ],
      "atencao": [
        "Faça os passos nesta ordem: religar, conferir a tomada e só então forçar o boot."
      ],
      "telas": [
        {
          "aba": "Soluções fáceis",
          "imagens": [
            {
              "src": "assets/telas/terminal-problemas-01.jpg",
              "legenda": "Segure o botão da parte inferior direita por cerca de 20 segundos.",
              "alt": "Lateral inferior do terminal com o botão de ligar destacado."
            },
            {
              "src": "assets/telas/terminal-problemas-02.jpg",
              "legenda": "Confira a tomada e, se houver energia, pressione o botão de boot com um clipe.",
              "alt": "Terminal ligado à tomada e orifício do botão de boot destacado."
            }
          ]
        }
      ],
      "fonteTelas": "Manual “Resolvendo Problemas nos Terminais”, da base de conhecimento Nexti no Octadesk",
      "campos": [],
      "checklist": [
        "O terminal foi religado pelo botão.",
        "A tomada foi testada com outro aparelho.",
        "O boot foi forçado com um clipe, se necessário."
      ],
      "faq": [
        {
          "pergunta": "Quanto tempo devo segurar o botão para religar?",
          "resposta": "Cerca de 20 segundos."
        }
      ],
      "materiais": [
        {
          "titulo": "Resolvendo Problemas nos Terminais",
          "url": "materiais/resolvendo-problemas-nos-terminais.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": [
        "ori-0026",
        "ori-0024"
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Resolvendo Problemas nos Terminais",
            "url": "https://nexti.octadesk.com/kb/article/resolvendo-problemas-nos-terminais",
            "arquivo": "RESOLVENDO PROBLEMAS NOS TERMINAIS (3 páginas)",
            "dataArquivo": "2018-12-06"
          }
        ],
        "atualizacaoFonte": "Não informada no artigo; datas acima são as dos arquivos PDF.",
        "importadoEm": "2026-11-16"
      }
    },
    {
      "status": "publicado",
      "revisao": "2026-11-16",
      "passos": [],
      "id": "ori-0028",
      "slug": "como-usar-o-aplicativo-do-colaborador",
      "titulo": "Como o colaborador usa o aplicativo Nexti?",
      "modulo": "rh-digital",
      "submodulos": [
        "aplicativo-do-colaborador"
      ],
      "resumo": "Baixe o aplicativo, entre com a empresa e o CPF e use as abas Notificações, Contracheque, Ponto, Direct e Configurações.",
      "palavrasChave": [
        "aplicativo",
        "app",
        "colaborador",
        "Nexti",
        "download",
        "login",
        "CPF",
        "notificações",
        "contracheque",
        "ponto",
        "registrar ponto",
        "Direct",
        "configurações",
        "perfil",
        "banco de horas"
      ],
      "finalidade": "Pelo aplicativo Nexti, o colaborador acompanha o cartão de ponto, registra o ponto, vê o contracheque, responde a avisos e convocações e fala com a empresa pelo Direct.",
      "preparacao": [
        "Celular Android ou iPhone com acesso à Google Play ou à Apple Store.",
        "Nome da empresa no Nexti.",
        "CPF do colaborador: ele é o login, e a senha inicial são os 4 primeiros dígitos do CPF."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Baixe o aplicativo",
          "texto": "Na Google Play ou na Apple Store, procure por Nexti, toque em Instalar e depois em Abrir."
        },
        {
          "titulo": "Entre",
          "texto": "Informe o nome da empresa e, em seguida, o login (CPF) e a senha (4 primeiros dígitos do CPF)."
        },
        {
          "titulo": "Notificações",
          "texto": "Veja informações do ponto, avisos e convocações. Para avisos e convocações, toque em Aceitar ou Recusar; isso registra a leitura e a assinatura."
        },
        {
          "titulo": "Contracheque",
          "texto": "Escolha o mês para ver salário líquido, proventos e descontos. Toque no ícone de download para baixar."
        },
        {
          "titulo": "Ponto",
          "texto": "Acompanhe as marcações, a escala e o saldo do banco de horas. Para registrar, toque em +, depois em Tirar foto e em Registrar."
        },
        {
          "titulo": "Direct e Configurações",
          "texto": "No ícone de conversa, escolha o grupo e o assunto para falar com a empresa. Em Configurar perfil, atualize e-mail, senha, telefone e foto."
        }
      ],
      "atencao": [
        "A exigência de localização e de foto no registro do ponto depende da configuração feita pelo administrador.",
        "Com o e-mail cadastrado no perfil, o colaborador recebe o comprovante de cada registro de ponto.",
        "Cores das marcações: fundo cinza é folga ou DSR; texto cinza é registro de acordo; fundo laranja é inconsistência; texto laranja é horário ajustado."
      ],
      "telas": [
        {
          "aba": "Instalação e acesso",
          "imagens": [
            {
              "src": "assets/telas/aplicativo-colaborador-01.jpg",
              "legenda": "O aplicativo permite acompanhar o ponto, ver o contracheque e falar com a empresa.",
              "alt": "Apresentação do aplicativo Nexti."
            },
            {
              "src": "assets/telas/aplicativo-colaborador-02.jpg",
              "legenda": "Procure por Nexti na loja do celular e toque em Instalar.",
              "alt": "Página do aplicativo Nexti na loja de aplicativos."
            },
            {
              "src": "assets/telas/aplicativo-colaborador-03.jpg",
              "legenda": "Informe a empresa e, depois, o CPF e a senha.",
              "alt": "Telas de entrada do aplicativo com os campos de empresa, usuário e senha."
            },
            {
              "src": "assets/telas/aplicativo-colaborador-04.jpg",
              "legenda": "Depois de entrar, você tem as abas Notificações, Contracheque, Ponto, Direct e Configurações.",
              "alt": "Lista das abas do aplicativo."
            }
          ]
        },
        {
          "aba": "Notificações e contracheque",
          "imagens": [
            {
              "src": "assets/telas/aplicativo-colaborador-05.jpg",
              "legenda": "Em avisos e convocações, toque em Aceitar ou Recusar.",
              "alt": "Aviso aberto no aplicativo com os botões Recusar e Aceitar e o endereço ocultado."
            },
            {
              "src": "assets/telas/aplicativo-colaborador-06.jpg",
              "legenda": "Escolha o mês do contracheque e toque no ícone de download para baixar.",
              "alt": "Contracheque no aplicativo com salário líquido e proventos."
            }
          ]
        },
        {
          "aba": "Ponto",
          "imagens": [
            {
              "src": "assets/telas/aplicativo-colaborador-07.jpg",
              "legenda": "Acompanhe as marcações, a escala e o saldo do banco de horas.",
              "alt": "Tela Meu ponto com marcações por dia e legenda de cores."
            },
            {
              "src": "assets/telas/aplicativo-colaborador-08.jpg",
              "legenda": "Toque em +, depois em Tirar foto e em Registrar.",
              "alt": "Tela Registrar ponto com a localização ocultada e o botão Tirar foto."
            }
          ]
        },
        {
          "aba": "Direct e configurações",
          "imagens": [
            {
              "src": "assets/telas/aplicativo-colaborador-09.jpg",
              "legenda": "No Direct, converse com a empresa e envie PDF ou imagens.",
              "alt": "Conversa no Direct com os nomes ocultados e um atestado anexado."
            },
            {
              "src": "assets/telas/aplicativo-colaborador-10.jpg",
              "legenda": "Escolha o grupo e o assunto para iniciar um atendimento.",
              "alt": "Lista de grupos e assuntos do Direct."
            },
            {
              "src": "assets/telas/aplicativo-colaborador-11.jpg",
              "legenda": "Em Configurar perfil, atualize e-mail, senha, telefone e foto.",
              "alt": "Menu e tela Configurar conta com nome, CPF e e-mail ocultados."
            }
          ]
        }
      ],
      "fonteTelas": "Guia Rápido “Manual do colaborador — Aplicativo”, da base de conhecimento Nexti no Octadesk, com nomes, CPF, e-mail, endereço e localização ocultados",
      "campos": [
        {
          "grupo": "Acesso",
          "termo": "Empresa",
          "descricao": "Nome da empresa no Nexti, pedido no primeiro acesso."
        },
        {
          "grupo": "Acesso",
          "termo": "Usuário e Senha",
          "descricao": "O usuário é o CPF; a senha inicial são os 4 primeiros dígitos do CPF."
        },
        {
          "grupo": "Ponto",
          "termo": "Saldo total e Escala",
          "descricao": "Saldo do banco de horas e horário da escala do colaborador."
        },
        {
          "grupo": "Configurações",
          "termo": "E-mail",
          "descricao": "Quando cadastrado, recebe o comprovante de cada registro de ponto."
        },
        {
          "grupo": "Configurações",
          "termo": "Permissões",
          "descricao": "Mostra se o aplicativo tem acesso a localização, câmera e armazenamento."
        }
      ],
      "checklist": [
        "O aplicativo foi instalado e o colaborador entrou com o CPF.",
        "Os avisos e convocações pendentes foram aceitos ou recusados.",
        "O colaborador sabe registrar o ponto e ler as cores das marcações.",
        "O e-mail foi cadastrado no perfil para receber os comprovantes."
      ],
      "faq": [
        {
          "pergunta": "Qual é a senha do primeiro acesso?",
          "resposta": "Os 4 primeiros dígitos do CPF. Depois ela pode ser trocada em Configurar perfil."
        },
        {
          "pergunta": "O aplicativo sempre pede foto e localização?",
          "resposta": "Não. Isso depende da configuração feita pelo administrador do sistema."
        }
      ],
      "materiais": [
        {
          "titulo": "Guia Rápido: Aplicativo do colaborador (dados ocultados)",
          "url": "materiais/guia-rapido-aplicativo-colaborador.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": [
        "ori-0029",
        "ori-0017",
        "ori-0019"
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Guia Aplicativo Colaborador",
            "url": "https://nexti.octadesk.com/kb/article/guia-aplicativo-colaborador",
            "arquivo": "Manual Aplicativo Colaborador (14 páginas)",
            "dataArquivo": ""
          }
        ],
        "atualizacaoFonte": "Não informada no artigo nem no arquivo PDF.",
        "importadoEm": "2026-11-16"
      }
    },
    {
      "status": "publicado",
      "revisao": "2026-11-16",
      "passos": [],
      "id": "ori-0029",
      "slug": "como-solicitar-e-validar-ajuste-de-ponto-pelo-aplicativo",
      "titulo": "Como o colaborador pede ajuste de ponto pelo aplicativo e como o gestor valida?",
      "modulo": "rh-digital",
      "submodulos": [
        "aplicativo-do-colaborador"
      ],
      "resumo": "Libere a solicitação no cadastro, deixe um motivo de ajuste visível no aplicativo e valide os pedidos pela web ou pelo aplicativo, um a um ou em lote.",
      "palavrasChave": [
        "ajuste de ponto",
        "solicitação de ajuste",
        "aplicativo",
        "colaborador",
        "esquecimento",
        "marcação avulsa",
        "motivo de ajuste",
        "validar",
        "aceitar",
        "recusar",
        "lote",
        "inconsistências",
        "gestor",
        "supervisor"
      ],
      "finalidade": "O colaborador pode pedir pelo aplicativo o ajuste de uma marcação esquecida ou incluir uma marcação que falta. O gestor recebe os pedidos, aceita ou recusa, e o colaborador é avisado no aplicativo.",
      "preparacao": [
        "Acesso a Cadastros > Usuário, Posto ou Cliente para liberar a solicitação.",
        "Pelo menos um motivo de ajuste com Mostrar no aplicativo ligado, em Cadastros > Motivo de ajuste.",
        "Usuário validador do tipo Administrador, Responsável, Supervisor ou Gestor, com Permite ajustar marcação ligado."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Libere a solicitação",
          "texto": "Em Cadastros > Usuário (ou no Posto ou no Cliente), ligue Permite solicitar ajuste de ponto pelo aplicativo."
        },
        {
          "titulo": "Configure o motivo",
          "texto": "Em Cadastros > Motivo de ajuste, ligue Mostrar no aplicativo. Se ligar Exigir anexo na solicitação, o colaborador terá de anexar um documento."
        },
        {
          "titulo": "Colaborador: pede o ajuste",
          "texto": "Para esquecimento, toque na inconsistência e em Solicitar ajuste. Para marcação que falta, toque no dia e em Adicionar marcação. Informe motivo, horário e observações e toque em Confirmar."
        },
        {
          "titulo": "Gestor: valida pela web",
          "texto": "Clique no ícone Ajustar ponto e abra a aba Solicitações de ajuste. Clique no colaborador e no horário destacado, revise justificativa e observação e clique em Aceitar ou Recusar. Para vários pedidos, use Ajuste em lote."
        },
        {
          "titulo": "Gestor: valida pelo aplicativo",
          "texto": "Com Permite analisar as solicitações de ajuste de ponto pelo aplicativo ligado, abra Solicitações de ajuste no menu, escolha um ou todos os pedidos e toque em Aceitar ou Recusar."
        },
        {
          "titulo": "Acompanhe",
          "texto": "O colaborador é notificado do aceite ou da recusa. Em Histórico, o gestor consulta os pedidos aprovados e recusados, com filtros por data, colaborador e motivo."
        }
      ],
      "atencao": [
        "Sem um motivo de ajuste com Mostrar no aplicativo ligado, o colaborador não consegue fazer a solicitação.",
        "Em solicitações noturnas, altere a referência para o dia de início da escala antes de aceitar.",
        "Na web, um horário com fundo branco e borda laranja indica que há uma solicitação enviada pelo colaborador."
      ],
      "telas": [
        {
          "aba": "Liberação",
          "imagens": [
            {
              "src": "assets/telas/ajuste-ponto-app-01.jpg",
              "legenda": "Ligue Permite solicitar ajuste de ponto pelo aplicativo no cadastro do usuário, do posto ou do cliente.",
              "alt": "Cadastro de usuário com a opção de solicitar ajuste pelo aplicativo destacada e o login ocultado."
            },
            {
              "src": "assets/telas/ajuste-ponto-app-02.jpg",
              "legenda": "No motivo de ajuste, ligue Mostrar no aplicativo e, se quiser, Exigir anexo na solicitação.",
              "alt": "Cadastro de motivo de ajuste com as opções Mostrar no aplicativo e Exigir anexo destacadas."
            },
            {
              "src": "assets/telas/ajuste-ponto-app-05.jpg",
              "legenda": "Os tipos de usuário que validam os pedidos são Administrador, Responsável, Supervisor e Gestor, com Permite ajustar marcação ligado.",
              "alt": "Cadastro de usuário com o campo Tipo aberto e a opção Permite ajustar marcação destacada."
            }
          ]
        },
        {
          "aba": "Pedido do colaborador",
          "imagens": [
            {
              "src": "assets/telas/ajuste-ponto-app-03.jpg",
              "legenda": "Esquecimento: toque na inconsistência, em Solicitar ajuste, preencha e confirme.",
              "alt": "Sequência de telas do aplicativo para solicitar ajuste de uma marcação esquecida."
            },
            {
              "src": "assets/telas/ajuste-ponto-app-04.jpg",
              "legenda": "Marcação que falta: toque no dia, em Adicionar marcação, preencha e confirme.",
              "alt": "Sequência de telas do aplicativo para incluir uma marcação avulsa."
            },
            {
              "src": "assets/telas/ajuste-ponto-app-12.jpg",
              "legenda": "Depois da validação, o colaborador recebe a notificação de aceite ou recusa.",
              "alt": "Notificação de ajuste aceito e detalhes da solicitação no aplicativo."
            }
          ]
        },
        {
          "aba": "Validação na web",
          "imagens": [
            {
              "src": "assets/telas/ajuste-ponto-app-06.jpg",
              "legenda": "Clique no ícone Ajustar ponto.",
              "alt": "Tela inicial da web com o ícone Ajustar ponto destacado e os nomes ocultados."
            },
            {
              "src": "assets/telas/ajuste-ponto-app-07.jpg",
              "legenda": "Abra a aba Solicitações de ajuste.",
              "alt": "Inconsistências de ponto com a aba Solicitações de ajuste destacada."
            },
            {
              "src": "assets/telas/ajuste-ponto-app-08.jpg",
              "legenda": "Clique no colaborador e no horário destacado da solicitação.",
              "alt": "Lista de solicitações e marcações do colaborador com o horário da solicitação destacado."
            },
            {
              "src": "assets/telas/ajuste-ponto-app-09.jpg",
              "legenda": "Revise justificativa e observação, ajuste a referência se for noturno, e clique em Aceitar ou Recusar.",
              "alt": "Janela Ajuste de marcação com os botões Aceitar e Recusar e o nome ocultado."
            },
            {
              "src": "assets/telas/ajuste-ponto-app-10.jpg",
              "legenda": "Para vários pedidos, selecione-os e use Ajuste em lote.",
              "alt": "Lista de solicitações selecionadas e janela Ajuste em lote, com nomes e matrículas ocultados."
            },
            {
              "src": "assets/telas/ajuste-ponto-app-11.jpg",
              "legenda": "No histórico da marcação, confira quem validou a solicitação.",
              "alt": "Detalhes da marcação mostrando quem validou o ajuste."
            }
          ]
        },
        {
          "aba": "Validação no aplicativo",
          "imagens": [
            {
              "src": "assets/telas/ajuste-ponto-app-13.jpg",
              "legenda": "Ligue Permite analisar as solicitações de ajuste de ponto pelo aplicativo e Permite ajustar marcação.",
              "alt": "Cadastro de usuário com as duas opções de validação pelo aplicativo destacadas."
            },
            {
              "src": "assets/telas/ajuste-ponto-app-14.jpg",
              "legenda": "No menu do aplicativo, abra Solicitações de ajuste, escolha o pedido e toque em Aceitar ou Recusar.",
              "alt": "Telas do aplicativo do gestor com a lista de solicitações e os botões Recusar e Aceitar."
            },
            {
              "src": "assets/telas/ajuste-ponto-app-15.jpg",
              "legenda": "Marque Todas para aceitar ou recusar vários pedidos de uma vez.",
              "alt": "Solicitações selecionadas no aplicativo e confirmação para aceitar todas."
            },
            {
              "src": "assets/telas/ajuste-ponto-app-16.jpg",
              "legenda": "Em Histórico, consulte os pedidos aprovados e recusados e use o filtro.",
              "alt": "Histórico de solicitações no aplicativo e tela de filtro por data, colaborador e motivo."
            }
          ]
        }
      ],
      "fonteTelas": "Guia Rápido “Solicitação ajuste de ponto pelo Colaborador”, da base de conhecimento Nexti no Octadesk, com nomes, logins, matrículas, telefones e clientes ocultados",
      "campos": [
        {
          "grupo": "Cadastro de usuário",
          "termo": "Permite solicitar ajuste de ponto pelo aplicativo",
          "descricao": "Libera o colaborador para pedir ajustes pelo aplicativo."
        },
        {
          "grupo": "Cadastro de usuário",
          "termo": "Permite ajustar marcação",
          "descricao": "Necessária para o usuário validar as solicitações."
        },
        {
          "grupo": "Cadastro de usuário",
          "termo": "Permite analisar as solicitações de ajuste de ponto pelo aplicativo",
          "descricao": "Libera a validação dos pedidos pelo celular."
        },
        {
          "grupo": "Motivo de ajuste",
          "termo": "Mostrar no aplicativo",
          "descricao": "Mostra o motivo para o colaborador escolher no pedido."
        },
        {
          "grupo": "Motivo de ajuste",
          "termo": "Exigir anexo na solicitação",
          "descricao": "Obriga o colaborador a anexar um documento; o gestor pode baixá-lo na validação."
        },
        {
          "grupo": "Validação",
          "termo": "Referência",
          "descricao": "Dia de referência da marcação; em turnos noturnos, use o dia de início da escala."
        }
      ],
      "checklist": [
        "A solicitação pelo aplicativo está liberada para o colaborador.",
        "Há pelo menos um motivo de ajuste com Mostrar no aplicativo ligado.",
        "O validador tem Permite ajustar marcação ligado.",
        "Os pedidos pendentes foram aceitos ou recusados.",
        "O colaborador recebeu a notificação do resultado."
      ],
      "faq": [
        {
          "pergunta": "Quem pode validar as solicitações?",
          "resposta": "Usuários dos tipos Administrador, Responsável, Supervisor e Gestor com Permite ajustar marcação ligado."
        },
        {
          "pergunta": "Dá para validar vários pedidos de uma vez?",
          "resposta": "Sim. Na web, use Ajuste em lote; no aplicativo, marque Todas e toque em Aceitar ou Recusar."
        }
      ],
      "materiais": [
        {
          "titulo": "Guia Rápido: Solicitação de ajuste de ponto pelo colaborador (dados ocultados)",
          "url": "materiais/guia-rapido-solicitacao-ajuste-de-ponto.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": [
        "ori-0028",
        "ori-0013",
        "ori-0012"
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Solicitação Ajuste ponto Colaborador",
            "url": "https://nexti.octadesk.com/kb/article/solicitacao-ajuste-ponto-colaborador",
            "arquivo": "Solicitação Ajuste de ponto Completo (18 páginas)",
            "dataArquivo": ""
          }
        ],
        "atualizacaoFonte": "Não informada no artigo nem no arquivo PDF.",
        "importadoEm": "2026-11-16"
      }
    },
    {
      "status": "publicado",
      "revisao": "2026-11-16",
      "passos": [],
      "modulo": "talent",
      "fonteTelas": "Guia de uso Nexti Talent, da base de conhecimento Nexti no Octadesk, com nomes, e-mails, telefones, CNPJ e dados de candidatos ocultados",
      "materiais": [
        {
          "titulo": "Guia de uso Nexti Talent — telas resumidas (dados ocultados)",
          "url": "materiais/guia-de-uso-nexti-talent.pdf",
          "tipo": "PDF"
        }
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Guia de uso Nexti Talent",
            "url": "https://nexti.octadesk.com/kb/article/guia-de-uso-nexti-talent",
            "arquivo": "Atual Guia de Uso - Nexti Talent (157 páginas)",
            "dataArquivo": ""
          }
        ],
        "atualizacaoFonte": "Não informada no artigo nem no arquivo PDF.",
        "importadoEm": "2026-11-16"
      },
      "campos": [
        {
          "grupo": "Informações",
          "termo": "Site",
          "descricao": "Endereço para onde o candidato vai ao clicar na logo da empresa."
        },
        {
          "grupo": "Endereços",
          "termo": "Favoritar Endereço",
          "descricao": "Deixa o endereço sempre no topo da lista."
        }
      ],
      "faq": [],
      "id": "ori-0030",
      "slug": "talent-configuracao-inicial",
      "submodulos": [
        "talent-configuracao"
      ],
      "titulo": "Como fazer a configuração inicial da empresa no Nexti Talent?",
      "resumo": "Preencha as informações da empresa, personalize logo e cores e cadastre os endereços de trabalho usados nas vagas.",
      "palavrasChave": [
        "talent",
        "configuração inicial",
        "informações da empresa",
        "logo",
        "cores",
        "endereço",
        "local de trabalho",
        "CEP",
        "favoritar endereço"
      ],
      "finalidade": "Deixar o Nexti Talent alinhado à operação da empresa antes de divulgar vagas: dados obrigatórios da conta, identidade visual e endereços, que são obrigatórios em toda vaga.",
      "preparacao": [
        "Tenha um usuário com perfil Administrador ou Master.",
        "Separe CNPJ, número de colaboradores, site, logo, imagens de topo, links de redes sociais e as cores da marca.",
        "Tenha os endereços dos locais de trabalho com CEP."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Abra as informações",
          "texto": "No menu lateral, clique em Configurações e depois em Informações."
        },
        {
          "titulo": "Preencha os dados",
          "texto": "Informe nome, CNPJ, número de colaboradores, site e descrição. Depois, se quiser, envie logo, imagens de topo, links de redes sociais e as cores."
        },
        {
          "titulo": "Escolha as cores",
          "texto": "Clique no campo de cor e use o conta-gotas para copiar a cor de uma imagem, como a sua logo."
        },
        {
          "titulo": "Salve",
          "texto": "Clique em Salvar Dados da Empresa no final da página."
        },
        {
          "titulo": "Cadastre endereços",
          "texto": "Em Configurações > Endereços, clique em + Novo Endereço, escolha o país, informe o CEP, complete os dados e clique em Salvar Endereço. Também é possível criar um endereço na própria vaga, em Local de Trabalho."
        }
      ],
      "atencao": [
        "O endereço é obrigatório na vaga, mesmo quando ela é marcada como Trabalho remoto.",
        "Alterar um endereço atualiza também as vagas já divulgadas.",
        "O LinkedIn pode levar até 48 horas para publicar ou atualizar uma vaga.",
        "Depois de marcar um endereço como favorito, clique em Salvar Endereço antes de sair."
      ],
      "telas": [
        {
          "aba": "Empresa e endereços",
          "imagens": [
            {
              "src": "assets/telas/talent-config-01.jpg",
              "legenda": "Informações da empresa: nome, CNPJ, número de colaboradores, site e descrição.",
              "alt": "Informações da empresa: nome, CNPJ, número de colaboradores, site e descrição."
            },
            {
              "src": "assets/telas/talent-config-02.jpg",
              "legenda": "Logo, imagens de topo, links de redes sociais e cores.",
              "alt": "Logo, imagens de topo, links de redes sociais e cores."
            },
            {
              "src": "assets/telas/talent-config-03.jpg",
              "legenda": "Use o conta-gotas para copiar a cor de uma imagem.",
              "alt": "Use o conta-gotas para copiar a cor de uma imagem."
            },
            {
              "src": "assets/telas/talent-config-04.jpg",
              "legenda": "Na vaga, em Local de Trabalho, clique em + Novo Endereço.",
              "alt": "Na vaga, em Local de Trabalho, clique em + Novo Endereço."
            },
            {
              "src": "assets/telas/talent-config-05.jpg",
              "legenda": "Preencha o novo endereço; o CEP completa rua, bairro, cidade e estado.",
              "alt": "Preencha o novo endereço; o CEP completa rua, bairro, cidade e estado."
            }
          ]
        }
      ],
      "checklist": [
        "Os dados obrigatórios da empresa foram salvos.",
        "Logo e cores foram conferidas.",
        "Todos os locais de trabalho estão cadastrados."
      ],
      "relacionadas": [
        "ori-0031",
        "ori-0032"
      ]
    },
    {
      "status": "publicado",
      "revisao": "2026-11-16",
      "passos": [],
      "modulo": "talent",
      "fonteTelas": "Guia de uso Nexti Talent, da base de conhecimento Nexti no Octadesk, com nomes, e-mails, telefones, CNPJ e dados de candidatos ocultados",
      "materiais": [
        {
          "titulo": "Guia de uso Nexti Talent — telas resumidas (dados ocultados)",
          "url": "materiais/guia-de-uso-nexti-talent.pdf",
          "tipo": "PDF"
        }
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Guia de uso Nexti Talent",
            "url": "https://nexti.octadesk.com/kb/article/guia-de-uso-nexti-talent",
            "arquivo": "Atual Guia de Uso - Nexti Talent (157 páginas)",
            "dataArquivo": ""
          }
        ],
        "atualizacaoFonte": "Não informada no artigo nem no arquivo PDF.",
        "importadoEm": "2026-11-16"
      },
      "campos": [
        {
          "grupo": "Perfis padrão",
          "termo": "Administrador",
          "descricao": "Acesso total; não pode ser editado."
        },
        {
          "grupo": "Perfis padrão",
          "termo": "Master",
          "descricao": "Acesso total, com permissões que podem ser ajustadas."
        },
        {
          "grupo": "Perfis padrão",
          "termo": "Gestor",
          "descricao": "Abre vagas por requisição, vê vagas e avaliações e aprova ou rejeita vagas."
        },
        {
          "grupo": "Perfis padrão",
          "termo": "Recursos Humanos",
          "descricao": "Abre vagas por requisição e administra vagas, candidatos, automações, avaliações, áreas e cargos."
        }
      ],
      "faq": [],
      "id": "ori-0031",
      "slug": "talent-usuarios-e-perfis",
      "submodulos": [
        "talent-configuracao"
      ],
      "titulo": "Como convidar usuários e definir perfis de permissão no Nexti Talent?",
      "resumo": "Convide recrutadores por e-mail e escolha o perfil de permissão de cada um; sem perfil, o usuário não acessa nada.",
      "palavrasChave": [
        "talent",
        "usuários",
        "convidar",
        "recrutador",
        "perfil de permissão",
        "administrador",
        "master",
        "gestor",
        "recursos humanos",
        "bloquear acesso"
      ],
      "finalidade": "Controlar quem usa o Nexti Talent e o que cada pessoa pode ver, fazer e configurar.",
      "preparacao": [
        "Tenha o e-mail de quem será convidado.",
        "Defina qual perfil de permissão a pessoa deve receber."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Convide",
          "texto": "No menu lateral, clique em Usuários > Gerenciar Usuários, desça até o final, digite o e-mail e clique em Convidar."
        },
        {
          "titulo": "Acompanhe o convite",
          "texto": "Enquanto a pessoa não se cadastra, o convite fica pendente e pode ser reenviado ou cancelado."
        },
        {
          "titulo": "Escolha o perfil",
          "texto": "Depois do cadastro, escolha o Perfil de Permissão do usuário em Gerenciar Usuários."
        },
        {
          "titulo": "Crie ou edite perfis",
          "texto": "Em Usuários > Perfis de Permissão, clique em + Novo Perfil de Permissão ou em Editar, marque as ações liberadas e clique em Salvar."
        },
        {
          "titulo": "Bloqueie quem saiu",
          "texto": "Mude o perfil do usuário para Sem Perfil de Permissão. O acesso é removido na hora."
        }
      ],
      "atencao": [
        "Todo usuário novo começa com Sem perfil de permissão, por segurança.",
        "O perfil Administrador não pode ser editado.",
        "Usuários não podem ser excluídos, para manter o histórico das ações.",
        "A permissão Criar e publicar vagas sem fluxo de requisição define se o grupo publica vagas direto ou precisa de requisição aprovada."
      ],
      "telas": [
        {
          "aba": "Usuários",
          "imagens": [
            {
              "src": "assets/telas/talent-usuarios-01.jpg",
              "legenda": "Em Gerenciar Usuários, digite o e-mail e clique em Convidar.",
              "alt": "Em Gerenciar Usuários, digite o e-mail e clique em Convidar."
            },
            {
              "src": "assets/telas/talent-usuarios-02.jpg",
              "legenda": "Convites pendentes podem ser reenviados ou cancelados.",
              "alt": "Convites pendentes podem ser reenviados ou cancelados."
            },
            {
              "src": "assets/telas/talent-usuarios-03.jpg",
              "legenda": "Perfis de permissão e o botão + Novo Perfil de Permissão.",
              "alt": "Perfis de permissão e o botão + Novo Perfil de Permissão."
            },
            {
              "src": "assets/telas/talent-usuarios-04.jpg",
              "legenda": "Escolha o perfil de permissão de cada usuário.",
              "alt": "Escolha o perfil de permissão de cada usuário."
            }
          ]
        }
      ],
      "checklist": [
        "O convite foi aceito.",
        "O usuário tem o perfil de permissão correto.",
        "Quem saiu da empresa está com Sem Perfil de Permissão."
      ],
      "relacionadas": [
        "ori-0045",
        "ori-0044"
      ]
    },
    {
      "status": "publicado",
      "revisao": "2026-11-16",
      "passos": [],
      "modulo": "talent",
      "fonteTelas": "Guia de uso Nexti Talent, da base de conhecimento Nexti no Octadesk, com nomes, e-mails, telefones, CNPJ e dados de candidatos ocultados",
      "materiais": [
        {
          "titulo": "Guia de uso Nexti Talent — telas resumidas (dados ocultados)",
          "url": "materiais/guia-de-uso-nexti-talent.pdf",
          "tipo": "PDF"
        }
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Guia de uso Nexti Talent",
            "url": "https://nexti.octadesk.com/kb/article/guia-de-uso-nexti-talent",
            "arquivo": "Atual Guia de Uso - Nexti Talent (157 páginas)",
            "dataArquivo": ""
          }
        ],
        "atualizacaoFonte": "Não informada no artigo nem no arquivo PDF.",
        "importadoEm": "2026-11-16"
      },
      "campos": [
        {
          "grupo": "Etapas padrão",
          "termo": "Desistentes",
          "descricao": "Candidatos que desistiram; os recrutadores recebem e-mail."
        },
        {
          "grupo": "Etapas padrão",
          "termo": "Desqualificados",
          "descricao": "Desclassificados manualmente ou por critério, como nota de corte."
        },
        {
          "grupo": "Etapas padrão",
          "termo": "Qualificados",
          "descricao": "Para onde vão candidatos incluídos de outro processo ou do banco de talentos."
        }
      ],
      "faq": [],
      "id": "ori-0032",
      "slug": "talent-funis-e-etapas",
      "submodulos": [
        "talent-configuracao"
      ],
      "titulo": "Como criar funis e etapas do processo seletivo no Nexti Talent?",
      "resumo": "Use o Funil Padrão ou crie funis com etapas próprias, na ordem em que o processo acontece.",
      "palavrasChave": [
        "talent",
        "funil",
        "etapas",
        "pipeline",
        "desistentes",
        "desqualificados",
        "interessados",
        "qualificados",
        "contratados",
        "nova etapa",
        "desativar funil"
      ],
      "finalidade": "Estruturar as fases da seleção, da inscrição até a contratação, e gerar métricas corretas de conversão.",
      "preparacao": [
        "Liste as etapas do seu processo seletivo na ordem em que acontecem."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Abra os funis",
          "texto": "No menu lateral, clique em Configurações > Funis e Etapas."
        },
        {
          "titulo": "Crie um funil, se precisar",
          "texto": "Clique em + Novo Funil e defina o nome. O nome pode ser editado depois pelo lápis."
        },
        {
          "titulo": "Adicione etapas",
          "texto": "Clique no + à direita do funil, informe nome e tipo da etapa e clique em Salvar."
        },
        {
          "titulo": "Ordene",
          "texto": "Clique na etapa e arraste até a posição correta."
        },
        {
          "titulo": "Desative o que não usa",
          "texto": "Use o botão mais à direita para desativar o funil; ele pode ser reativado depois."
        }
      ],
      "atencao": [
        "As 5 etapas padrão (Desistentes, Desqualificados, Interessados, Qualificados e Contratados) não podem ser excluídas.",
        "Crie outro funil só quando o fluxo for realmente diferente: as automações são criadas por funil.",
        "Mantenha as etapas em ordem cronológica para que o funil de conversão fique correto."
      ],
      "telas": [
        {
          "aba": "Funis",
          "imagens": [
            {
              "src": "assets/telas/talent-funis-01.jpg",
              "legenda": "Funil Padrão com as etapas padrão e o lápis para editar o nome.",
              "alt": "Funil Padrão com as etapas padrão e o lápis para editar o nome."
            },
            {
              "src": "assets/telas/talent-funis-02.jpg",
              "legenda": "Clique no + à direita do funil para criar uma etapa.",
              "alt": "Clique no + à direita do funil para criar uma etapa."
            },
            {
              "src": "assets/telas/talent-funis-03.jpg",
              "legenda": "Informe o nome e o tipo da etapa e clique em Salvar.",
              "alt": "Informe o nome e o tipo da etapa e clique em Salvar."
            },
            {
              "src": "assets/telas/talent-funis-04.jpg",
              "legenda": "A etapa criada pode ser editada ou excluída.",
              "alt": "A etapa criada pode ser editada ou excluída."
            },
            {
              "src": "assets/telas/talent-funis-05.jpg",
              "legenda": "Botão para desativar o funil.",
              "alt": "Botão para desativar o funil."
            }
          ]
        }
      ],
      "checklist": [
        "As etapas estão na ordem do processo.",
        "Só existem funis com fluxos realmente diferentes."
      ],
      "relacionadas": [
        "ori-0042",
        "ori-0035"
      ]
    },
    {
      "status": "publicado",
      "revisao": "2026-11-16",
      "passos": [],
      "modulo": "talent",
      "fonteTelas": "Guia de uso Nexti Talent, da base de conhecimento Nexti no Octadesk, com nomes, e-mails, telefones, CNPJ e dados de candidatos ocultados",
      "materiais": [
        {
          "titulo": "Guia de uso Nexti Talent — telas resumidas (dados ocultados)",
          "url": "materiais/guia-de-uso-nexti-talent.pdf",
          "tipo": "PDF"
        }
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Guia de uso Nexti Talent",
            "url": "https://nexti.octadesk.com/kb/article/guia-de-uso-nexti-talent",
            "arquivo": "Atual Guia de Uso - Nexti Talent (157 páginas)",
            "dataArquivo": ""
          }
        ],
        "atualizacaoFonte": "Não informada no artigo nem no arquivo PDF.",
        "importadoEm": "2026-11-16"
      },
      "campos": [],
      "faq": [],
      "id": "ori-0033",
      "slug": "talent-modelos-de-cargo",
      "submodulos": [
        "talent-configuracao"
      ],
      "titulo": "Como criar cargos e modelos de cargo no Nexti Talent?",
      "resumo": "Cadastre o cargo, preencha o modelo com as informações padrão e importe-o ao abrir vaga ou requisição.",
      "palavrasChave": [
        "talent",
        "cargo",
        "modelo de cargo",
        "template",
        "importar template",
        "descrição de vaga",
        "padronizar"
      ],
      "finalidade": "Agilizar e padronizar a divulgação de vagas, deixando salvas responsabilidades, requisitos, benefícios, salário, formulários e avaliações.",
      "preparacao": [
        "Tenha a descrição padrão do cargo."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Abra os cargos",
          "texto": "No menu lateral, clique em Áreas e Cargos > Cargos."
        },
        {
          "titulo": "Crie o cargo",
          "texto": "Clique em + Novo cargo, defina o nome e um cargo padrão similar e clique em Salvar."
        },
        {
          "titulo": "Preencha o modelo",
          "texto": "Localize o cargo pela pesquisa, clique no botão vermelho à direita e preencha as informações padrão. Nenhum campo é obrigatório."
        },
        {
          "titulo": "Use o modelo",
          "texto": "Em Nova Vaga ou Nova Requisição, clique em Importar template e escolha o cargo."
        }
      ],
      "atencao": [
        "O que não estiver no modelo precisa ser preenchido na divulgação da vaga.",
        "O cargo similar ajuda os candidatos a encontrar a vaga."
      ],
      "telas": [
        {
          "aba": "Cargos",
          "imagens": [
            {
              "src": "assets/telas/talent-cargos-01.jpg",
              "legenda": "Lista de cargos e o botão + Novo cargo.",
              "alt": "Lista de cargos e o botão + Novo cargo."
            },
            {
              "src": "assets/telas/talent-cargos-02.jpg",
              "legenda": "Informe o nome e o cargo similar.",
              "alt": "Informe o nome e o cargo similar."
            },
            {
              "src": "assets/telas/talent-cargos-03.jpg",
              "legenda": "Pesquise o cargo e use o botão vermelho para preencher o modelo.",
              "alt": "Pesquise o cargo e use o botão vermelho para preencher o modelo."
            },
            {
              "src": "assets/telas/talent-cargos-04.jpg",
              "legenda": "Ao importar, escolha o modelo de cargo.",
              "alt": "Ao importar, escolha o modelo de cargo."
            }
          ]
        }
      ],
      "checklist": [
        "O cargo tem modelo com as informações padrão.",
        "O modelo foi testado em uma nova vaga."
      ],
      "relacionadas": [
        "ori-0034",
        "ori-0044"
      ]
    },
    {
      "status": "publicado",
      "revisao": "2026-11-16",
      "passos": [],
      "modulo": "talent",
      "fonteTelas": "Guia de uso Nexti Talent, da base de conhecimento Nexti no Octadesk, com nomes, e-mails, telefones, CNPJ e dados de candidatos ocultados",
      "materiais": [
        {
          "titulo": "Guia de uso Nexti Talent — telas resumidas (dados ocultados)",
          "url": "materiais/guia-de-uso-nexti-talent.pdf",
          "tipo": "PDF"
        }
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Guia de uso Nexti Talent",
            "url": "https://nexti.octadesk.com/kb/article/guia-de-uso-nexti-talent",
            "arquivo": "Atual Guia de Uso - Nexti Talent (157 páginas)",
            "dataArquivo": ""
          }
        ],
        "atualizacaoFonte": "Não informada no artigo nem no arquivo PDF.",
        "importadoEm": "2026-11-16"
      },
      "campos": [],
      "faq": [],
      "id": "ori-0034",
      "slug": "talent-divulgar-uma-vaga",
      "submodulos": [
        "talent-vagas"
      ],
      "titulo": "Como divulgar uma vaga no Nexti Talent?",
      "resumo": "Em Vagas > Nova Vaga, preencha detalhes, descrição, etapas e canais de divulgação e clique em Finalizar.",
      "palavrasChave": [
        "talent",
        "nova vaga",
        "divulgar vaga",
        "publicar",
        "PcD",
        "confidencial",
        "não listada",
        "rascunho",
        "canais de divulgação",
        "Indeed",
        "LinkedIn",
        "Catho",
        "recrutamento",
        "seleção",
        "contratação"
      ],
      "finalidade": "Publicar a oportunidade e começar a receber candidatos, usando ou não um modelo de cargo.",
      "preparacao": [
        "Tenha o endereço do local de trabalho cadastrado.",
        "Se existir, use o modelo do cargo.",
        "Se o seu perfil exigir, abra uma requisição de vaga em vez de publicar direto."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Abra a nova vaga",
          "texto": "No menu lateral, clique em Vaga > Nova Vaga. Se quiser, clique em Importar template."
        },
        {
          "titulo": "Detalhes",
          "texto": "Informe nome, cargo, área e local de trabalho e marque se a vaga é remota, exclusiva PcD, confidencial ou não listada."
        },
        {
          "titulo": "Etapas",
          "texto": "Escolha o funil do processo seletivo."
        },
        {
          "titulo": "Canais",
          "texto": "Ative os canais de divulgação integrados que deseja usar."
        },
        {
          "titulo": "Publique",
          "texto": "Clique em Finalizar. Você vai para a página da vaga, onde pode compartilhá-la."
        }
      ],
      "atencao": [
        "Vaga confidencial remove as informações da empresa; nomes escritos por extenso nas mensagens não são trocados.",
        "Vaga não listada só pode ser acessada pelo link.",
        "Para terminar depois, salve como rascunho e retome em Vagas > Rascunhos."
      ],
      "telas": [
        {
          "aba": "Nova vaga",
          "imagens": [
            {
              "src": "assets/telas/talent-divulgar-01.jpg",
              "legenda": "Nova vaga com o botão Importar template.",
              "alt": "Nova vaga com o botão Importar template."
            },
            {
              "src": "assets/telas/talent-divulgar-02.jpg",
              "legenda": "Opções da vaga e o local de trabalho.",
              "alt": "Opções da vaga e o local de trabalho."
            },
            {
              "src": "assets/telas/talent-divulgar-03.jpg",
              "legenda": "Escolha o funil nas etapas do processo.",
              "alt": "Escolha o funil nas etapas do processo."
            },
            {
              "src": "assets/telas/talent-divulgar-04.jpg",
              "legenda": "Canais de divulgação.",
              "alt": "Canais de divulgação."
            },
            {
              "src": "assets/telas/talent-divulgar-05.jpg",
              "legenda": "Na publicação, compartilhe a vaga e clique em Finalizar.",
              "alt": "Na publicação, compartilhe a vaga e clique em Finalizar."
            },
            {
              "src": "assets/telas/talent-divulgar-06.jpg",
              "legenda": "Integrações com o Indeed.",
              "alt": "Integrações com o Indeed."
            }
          ]
        }
      ],
      "checklist": [
        "Endereço, cargo e área estão corretos.",
        "O funil escolhido é o do processo.",
        "Os canais desejados estão ativos."
      ],
      "relacionadas": [
        "ori-0033",
        "ori-0035",
        "ori-0044"
      ]
    },
    {
      "status": "publicado",
      "revisao": "2026-11-16",
      "passos": [],
      "modulo": "talent",
      "fonteTelas": "Guia de uso Nexti Talent, da base de conhecimento Nexti no Octadesk, com nomes, e-mails, telefones, CNPJ e dados de candidatos ocultados",
      "materiais": [
        {
          "titulo": "Guia de uso Nexti Talent — telas resumidas (dados ocultados)",
          "url": "materiais/guia-de-uso-nexti-talent.pdf",
          "tipo": "PDF"
        }
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Guia de uso Nexti Talent",
            "url": "https://nexti.octadesk.com/kb/article/guia-de-uso-nexti-talent",
            "arquivo": "Atual Guia de Uso - Nexti Talent (157 páginas)",
            "dataArquivo": ""
          }
        ],
        "atualizacaoFonte": "Não informada no artigo nem no arquivo PDF.",
        "importadoEm": "2026-11-16"
      },
      "campos": [],
      "faq": [],
      "id": "ori-0035",
      "slug": "talent-gerenciar-vagas",
      "submodulos": [
        "talent-vagas"
      ],
      "titulo": "Como pausar, editar e fechar vagas no Nexti Talent?",
      "resumo": "Na página da vaga, no painel de candidatos ou na lista de vagas, altere o status, edite pelo lápis ou feche a vaga.",
      "palavrasChave": [
        "talent",
        "vagas",
        "minhas vagas",
        "todas as vagas",
        "status",
        "pausar",
        "fechar vaga",
        "editar vaga",
        "UTM",
        "links rastreáveis",
        "filtros"
      ],
      "finalidade": "Manter cada processo seletivo com o status certo e acessar suas páginas.",
      "preparacao": [
        "Tenha permissão sobre a vaga."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Encontre a vaga",
          "texto": "No menu lateral, clique em Vagas > Minhas Vagas ou Todas as Vagas. Use os filtros se precisar."
        },
        {
          "titulo": "Mude o status",
          "texto": "Escolha o novo status da vaga. Ao pausar, os inscritos recebem e-mail."
        },
        {
          "titulo": "Edite",
          "texto": "Clique no lápis. Vagas publicadas sem fluxo de aprovação permitem editar quase tudo."
        },
        {
          "titulo": "Feche",
          "texto": "Clique em Fechar, confirme com Sim, continuar!, informe o motivo e clique em Confirmar."
        }
      ],
      "atencao": [
        "Depois de fechada, a vaga não volta a outro status e sai dos sites onde foi divulgada.",
        "Os ícones da vaga levam à visualização como candidato, edição, painel de candidatos, métricas, links rastreáveis e requisição vinculada."
      ],
      "telas": [
        {
          "aba": "Vagas",
          "imagens": [
            {
              "src": "assets/telas/talent-vagas-01.jpg",
              "legenda": "Página da vaga com o status e os ícones.",
              "alt": "Página da vaga com o status e os ícones."
            },
            {
              "src": "assets/telas/talent-vagas-02.jpg",
              "legenda": "Painel de candidatos com status e Fechar.",
              "alt": "Painel de candidatos com status e Fechar."
            },
            {
              "src": "assets/telas/talent-vagas-03.jpg",
              "legenda": "Confirme o fechamento.",
              "alt": "Confirme o fechamento."
            },
            {
              "src": "assets/telas/talent-vagas-04.jpg",
              "legenda": "Informe o motivo do fechamento.",
              "alt": "Informe o motivo do fechamento."
            },
            {
              "src": "assets/telas/talent-vagas-05.jpg",
              "legenda": "Vaga fechada.",
              "alt": "Vaga fechada."
            },
            {
              "src": "assets/telas/talent-vagas-06.jpg",
              "legenda": "Filtros da lista de vagas.",
              "alt": "Filtros da lista de vagas."
            }
          ]
        }
      ],
      "checklist": [
        "As vagas sem processo ativo foram fechadas com motivo.",
        "As vagas pausadas foram revisadas."
      ],
      "relacionadas": [
        "ori-0034",
        "ori-0036",
        "ori-0046"
      ]
    },
    {
      "status": "publicado",
      "revisao": "2026-11-16",
      "passos": [],
      "modulo": "talent",
      "fonteTelas": "Guia de uso Nexti Talent, da base de conhecimento Nexti no Octadesk, com nomes, e-mails, telefones, CNPJ e dados de candidatos ocultados",
      "materiais": [
        {
          "titulo": "Guia de uso Nexti Talent — telas resumidas (dados ocultados)",
          "url": "materiais/guia-de-uso-nexti-talent.pdf",
          "tipo": "PDF"
        }
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Guia de uso Nexti Talent",
            "url": "https://nexti.octadesk.com/kb/article/guia-de-uso-nexti-talent",
            "arquivo": "Atual Guia de Uso - Nexti Talent (157 páginas)",
            "dataArquivo": ""
          }
        ],
        "atualizacaoFonte": "Não informada no artigo nem no arquivo PDF.",
        "importadoEm": "2026-11-16"
      },
      "campos": [],
      "faq": [],
      "id": "ori-0036",
      "slug": "talent-processo-seletivo",
      "submodulos": [
        "talent-candidatos"
      ],
      "titulo": "Como conduzir o processo seletivo no painel de candidatos do Nexti Talent?",
      "resumo": "No painel da vaga, veja os candidatos por etapa, mova-os, use ações em massa, ative automações e inclua candidatos manuais.",
      "palavrasChave": [
        "talent",
        "painel de candidatos",
        "triagem",
        "mover candidato",
        "ações em massa",
        "mudar status",
        "candidato manual",
        "qualificar",
        "exportar candidatos",
        "automações da vaga"
      ],
      "finalidade": "Fazer a triagem e a seleção dos candidatos de uma vaga, mantendo as etapas atualizadas para as métricas.",
      "preparacao": [
        "Tenha uma vaga publicada."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Abra o painel",
          "texto": "Na vaga, clique no ícone do painel de candidatos e clique na etapa que deseja ver."
        },
        {
          "titulo": "Mova um candidato",
          "texto": "Expanda o card e clique na etapa para onde ele vai."
        },
        {
          "titulo": "Mova vários",
          "texto": "Em Ações em Massa, selecione os candidatos, escolha a etapa, clique em Mudar Status e confirme com Sim."
        },
        {
          "titulo": "Ative automações",
          "texto": "Clique em Automações no topo do painel e ligue as que deseja vincular à vaga."
        },
        {
          "titulo": "Inclua manualmente",
          "texto": "Clique em Adicionar e informe ao menos nome, sobrenome e origem do candidato."
        },
        {
          "titulo": "Qualifique para outra vaga",
          "texto": "Clique em Qualificar, escolha a vaga e decida se o candidato recebe e-mail."
        }
      ],
      "atencao": [
        "Candidato manual não é usuário do sistema; serve para organizar o processo.",
        "Pelo ícone de exportação, é possível baixar a planilha de inscritos e candidatos manuais."
      ],
      "telas": [
        {
          "aba": "Painel",
          "imagens": [
            {
              "src": "assets/telas/talent-processo-01.jpg",
              "legenda": "Painel de candidatos com as etapas da vaga.",
              "alt": "Painel de candidatos com as etapas da vaga."
            },
            {
              "src": "assets/telas/talent-processo-02.jpg",
              "legenda": "Vincule automações à vaga.",
              "alt": "Vincule automações à vaga."
            },
            {
              "src": "assets/telas/talent-processo-03.jpg",
              "legenda": "Inclusão manual de candidato.",
              "alt": "Inclusão manual de candidato."
            },
            {
              "src": "assets/telas/talent-processo-04.jpg",
              "legenda": "Ações em massa: escolha a etapa e clique em Mudar Status.",
              "alt": "Ações em massa: escolha a etapa e clique em Mudar Status."
            },
            {
              "src": "assets/telas/talent-processo-05.jpg",
              "legenda": "Confirme a mudança de status.",
              "alt": "Confirme a mudança de status."
            },
            {
              "src": "assets/telas/talent-processo-06.jpg",
              "legenda": "Qualifique o candidato para outra vaga.",
              "alt": "Qualifique o candidato para outra vaga."
            }
          ]
        }
      ],
      "checklist": [
        "Todos os candidatos estão na etapa correta.",
        "Os contratados foram movidos para Contratados."
      ],
      "relacionadas": [
        "ori-0037",
        "ori-0038",
        "ori-0043"
      ]
    },
    {
      "status": "publicado",
      "revisao": "2026-11-16",
      "passos": [],
      "modulo": "talent",
      "fonteTelas": "Guia de uso Nexti Talent, da base de conhecimento Nexti no Octadesk, com nomes, e-mails, telefones, CNPJ e dados de candidatos ocultados",
      "materiais": [
        {
          "titulo": "Guia de uso Nexti Talent — telas resumidas (dados ocultados)",
          "url": "materiais/guia-de-uso-nexti-talent.pdf",
          "tipo": "PDF"
        }
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Guia de uso Nexti Talent",
            "url": "https://nexti.octadesk.com/kb/article/guia-de-uso-nexti-talent",
            "arquivo": "Atual Guia de Uso - Nexti Talent (157 páginas)",
            "dataArquivo": ""
          }
        ],
        "atualizacaoFonte": "Não informada no artigo nem no arquivo PDF.",
        "importadoEm": "2026-11-16"
      },
      "campos": [],
      "faq": [],
      "id": "ori-0037",
      "slug": "talent-contato-com-candidatos",
      "submodulos": [
        "talent-candidatos"
      ],
      "titulo": "Como falar com candidatos e agendar entrevistas no Nexti Talent?",
      "resumo": "Use os modelos de WhatsApp, o chat, o feedback e o agendamento pelo Google Agenda ou Outlook direto do card do candidato.",
      "palavrasChave": [
        "talent",
        "WhatsApp",
        "chat",
        "feedback",
        "retorno",
        "agendar entrevista",
        "Google Agenda",
        "Outlook",
        "candidato"
      ],
      "finalidade": "Agilizar a comunicação com os candidatos sem sair do processo seletivo.",
      "preparacao": [
        "Crie os modelos de mensagem (veja Modelos de mensagens).",
        "Para WhatsApp, o candidato precisa ter telefone no perfil."
      ],
      "resumoProcedimento": [
        {
          "titulo": "WhatsApp",
          "texto": "No card do candidato, clique no botão do WhatsApp, escolha o modelo, ajuste se quiser e inicie a conversa."
        },
        {
          "titulo": "Chat",
          "texto": "Clique em Chat para conversar pela própria plataforma."
        },
        {
          "titulo": "Feedback",
          "texto": "Escolha o modelo de desclassificação e envie. Para vários, confirme o envio a todas as etapas."
        },
        {
          "titulo": "Entrevista",
          "texto": "Em Agendar entrevista, informe data e hora de início e fim e escolha Google Agenda ou Outlook Calendário. O convite abre já preenchido."
        }
      ],
      "atencao": [
        "Candidatos que já receberam feedback ou estão em Contratados e Desistentes não recebem novo feedback em massa."
      ],
      "telas": [
        {
          "aba": "Contato",
          "imagens": [
            {
              "src": "assets/telas/talent-contato-01.jpg",
              "legenda": "Modelos de WhatsApp disponíveis no card do candidato.",
              "alt": "Modelos de WhatsApp disponíveis no card do candidato."
            },
            {
              "src": "assets/telas/talent-contato-02.jpg",
              "legenda": "Inicie a conversa pelo WhatsApp.",
              "alt": "Inicie a conversa pelo WhatsApp."
            },
            {
              "src": "assets/telas/talent-contato-03.jpg",
              "legenda": "Modelo de desclassificação no card.",
              "alt": "Modelo de desclassificação no card."
            },
            {
              "src": "assets/telas/talent-contato-04.jpg",
              "legenda": "Confirme o envio do feedback.",
              "alt": "Confirme o envio do feedback."
            },
            {
              "src": "assets/telas/talent-contato-05.jpg",
              "legenda": "Informe data e hora da entrevista.",
              "alt": "Informe data e hora da entrevista."
            },
            {
              "src": "assets/telas/talent-contato-06.jpg",
              "legenda": "Escolha Google Agenda ou Outlook Calendário.",
              "alt": "Escolha Google Agenda ou Outlook Calendário."
            }
          ]
        }
      ],
      "checklist": [
        "Os candidatos desclassificados receberam retorno.",
        "As entrevistas têm convite enviado."
      ],
      "relacionadas": [
        "ori-0041",
        "ori-0036"
      ]
    },
    {
      "status": "publicado",
      "revisao": "2026-11-16",
      "passos": [],
      "modulo": "talent",
      "fonteTelas": "Guia de uso Nexti Talent, da base de conhecimento Nexti no Octadesk, com nomes, e-mails, telefones, CNPJ e dados de candidatos ocultados",
      "materiais": [
        {
          "titulo": "Guia de uso Nexti Talent — telas resumidas (dados ocultados)",
          "url": "materiais/guia-de-uso-nexti-talent.pdf",
          "tipo": "PDF"
        }
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Guia de uso Nexti Talent",
            "url": "https://nexti.octadesk.com/kb/article/guia-de-uso-nexti-talent",
            "arquivo": "Atual Guia de Uso - Nexti Talent (157 páginas)",
            "dataArquivo": ""
          }
        ],
        "atualizacaoFonte": "Não informada no artigo nem no arquivo PDF.",
        "importadoEm": "2026-11-16"
      },
      "campos": [],
      "faq": [],
      "id": "ori-0038",
      "slug": "talent-avaliar-candidatos",
      "submodulos": [
        "talent-candidatos"
      ],
      "titulo": "Como registrar comentários, anotações e avaliações de candidatos no Nexti Talent?",
      "resumo": "No card do candidato, registre comentários internos e anotações, veja as respostas dos testes e faça a avaliação interna.",
      "palavrasChave": [
        "talent",
        "comentário",
        "anotação",
        "lista pública",
        "avaliação interna",
        "estrelas",
        "imprimir",
        "download",
        "anexos",
        "upload de arquivo"
      ],
      "finalidade": "Centralizar a opinião da equipe sobre cada candidato.",
      "preparacao": [
        "Abra o painel de candidatos da vaga."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Expanda o card",
          "texto": "Clique para expandir o card do candidato."
        },
        {
          "titulo": "Comente",
          "texto": "Use Comentário da empresa para observações internas e clique em Salvar Comentário."
        },
        {
          "titulo": "Anote",
          "texto": "Use Anotação para informações que podem ser compartilhadas na Lista Pública com pessoas sem acesso ao sistema."
        },
        {
          "titulo": "Veja respostas",
          "texto": "Clique nos ícones de pré-questionário ou avaliação. Use Imprimir/Download para gerar PDF."
        },
        {
          "titulo": "Avalie",
          "texto": "Em testes dissertativos ou por arquivo, clique em Avaliar e dê a nota em estrelas."
        },
        {
          "titulo": "Anexe arquivos",
          "texto": "Envie arquivos como relatórios de entrevista em PDF, PNG, JPEG ou GIF."
        }
      ],
      "atencao": [
        "Comentários e anotações nunca aparecem para o candidato.",
        "As anotações aparecem no link da Lista Pública."
      ],
      "telas": [
        {
          "aba": "Avaliação",
          "imagens": [
            {
              "src": "assets/telas/talent-avaliar-01.jpg",
              "legenda": "Comentário, anotação e motivo de desqualificação no card.",
              "alt": "Comentário, anotação e motivo de desqualificação no card."
            },
            {
              "src": "assets/telas/talent-avaliar-02.jpg",
              "legenda": "Respostas do candidato com Imprimir/Download.",
              "alt": "Respostas do candidato com Imprimir/Download."
            },
            {
              "src": "assets/telas/talent-avaliar-03.jpg",
              "legenda": "Avaliação interna em estrelas.",
              "alt": "Avaliação interna em estrelas."
            },
            {
              "src": "assets/telas/talent-avaliar-04.jpg",
              "legenda": "Envio de arquivo para o candidato.",
              "alt": "Envio de arquivo para o candidato."
            }
          ]
        }
      ],
      "checklist": [
        "Os candidatos entrevistados têm comentário.",
        "Testes dissertativos foram avaliados."
      ],
      "relacionadas": [
        "ori-0036",
        "ori-0040"
      ]
    },
    {
      "status": "publicado",
      "revisao": "2026-11-16",
      "passos": [],
      "modulo": "talent",
      "fonteTelas": "Guia de uso Nexti Talent, da base de conhecimento Nexti no Octadesk, com nomes, e-mails, telefones, CNPJ e dados de candidatos ocultados",
      "materiais": [
        {
          "titulo": "Guia de uso Nexti Talent — telas resumidas (dados ocultados)",
          "url": "materiais/guia-de-uso-nexti-talent.pdf",
          "tipo": "PDF"
        }
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Guia de uso Nexti Talent",
            "url": "https://nexti.octadesk.com/kb/article/guia-de-uso-nexti-talent",
            "arquivo": "Atual Guia de Uso - Nexti Talent (157 páginas)",
            "dataArquivo": ""
          }
        ],
        "atualizacaoFonte": "Não informada no artigo nem no arquivo PDF.",
        "importadoEm": "2026-11-16"
      },
      "campos": [],
      "faq": [],
      "id": "ori-0039",
      "slug": "talent-banco-de-candidatos",
      "submodulos": [
        "talent-candidatos"
      ],
      "titulo": "Como usar o banco de candidatos do Nexti Talent?",
      "resumo": "Em Candidatos > Meus Inscritos, filtre e ordene a base, veja o histórico, favorite, qualifique para vagas e bloqueie candidatos.",
      "palavrasChave": [
        "talent",
        "banco de candidatos",
        "meus inscritos",
        "filtros",
        "distância",
        "tags",
        "favoritos",
        "histórico",
        "bloqueio de candidatos",
        "qualificar"
      ],
      "finalidade": "Reaproveitar candidatos que já se inscreveram em processos da empresa.",
      "preparacao": [
        "Tenha tags e endereços cadastrados para aproveitar os filtros."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Abra o banco",
          "texto": "No menu lateral, clique em Candidatos > Meus Inscritos."
        },
        {
          "titulo": "Filtre",
          "texto": "Abra os filtros, escolha os critérios, como distância do endereço ou tags, e clique em Filtrar. Use Limpar antes de um novo filtro."
        },
        {
          "titulo": "Ordene",
          "texto": "Em Ordenar por, escolha salário, login mais recente ou nota de avaliação."
        },
        {
          "titulo": "Qualifique",
          "texto": "Clique em Qualificar e escolha a vaga ativa."
        },
        {
          "titulo": "Favorite e consulte",
          "texto": "Favorite candidatos nos processos; eles aparecem por área em Candidatos Favoritos. O ícone de histórico mostra cada movimentação."
        },
        {
          "titulo": "Bloqueie, se necessário",
          "texto": "Em Bloqueio de candidatos, clique em Adicionar, informe os dados e o motivo e clique em Salvar."
        }
      ],
      "atencao": [
        "O filtro de distância usa os endereços cadastrados.",
        "A etiqueta cinza no card mostra todos os processos em que o candidato está."
      ],
      "telas": [
        {
          "aba": "Banco",
          "imagens": [
            {
              "src": "assets/telas/talent-banco-01.jpg",
              "legenda": "Filtros do banco de candidatos.",
              "alt": "Filtros do banco de candidatos."
            },
            {
              "src": "assets/telas/talent-banco-02.jpg",
              "legenda": "Opções de ordenação.",
              "alt": "Opções de ordenação."
            },
            {
              "src": "assets/telas/talent-banco-03.jpg",
              "legenda": "Qualificar candidato para uma vaga.",
              "alt": "Qualificar candidato para uma vaga."
            },
            {
              "src": "assets/telas/talent-banco-04.jpg",
              "legenda": "Candidatos favoritos por área.",
              "alt": "Candidatos favoritos por área."
            },
            {
              "src": "assets/telas/talent-banco-05.jpg",
              "legenda": "Lista de candidatos bloqueados.",
              "alt": "Lista de candidatos bloqueados."
            },
            {
              "src": "assets/telas/talent-banco-06.jpg",
              "legenda": "Novo bloqueio de candidato.",
              "alt": "Novo bloqueio de candidato."
            }
          ]
        }
      ],
      "checklist": [
        "Os filtros foram limpos antes de uma nova busca.",
        "Os bloqueios têm motivo registrado."
      ],
      "relacionadas": [
        "ori-0036",
        "ori-0045"
      ]
    },
    {
      "status": "publicado",
      "revisao": "2026-11-16",
      "passos": [],
      "modulo": "talent",
      "fonteTelas": "Guia de uso Nexti Talent, da base de conhecimento Nexti no Octadesk, com nomes, e-mails, telefones, CNPJ e dados de candidatos ocultados",
      "materiais": [
        {
          "titulo": "Guia de uso Nexti Talent — telas resumidas (dados ocultados)",
          "url": "materiais/guia-de-uso-nexti-talent.pdf",
          "tipo": "PDF"
        }
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Guia de uso Nexti Talent",
            "url": "https://nexti.octadesk.com/kb/article/guia-de-uso-nexti-talent",
            "arquivo": "Atual Guia de Uso - Nexti Talent (157 páginas)",
            "dataArquivo": ""
          }
        ],
        "atualizacaoFonte": "Não informada no artigo nem no arquivo PDF.",
        "importadoEm": "2026-11-16"
      },
      "campos": [],
      "faq": [],
      "id": "ori-0040",
      "slug": "talent-avaliacoes-e-pre-questionarios",
      "submodulos": [
        "talent-avaliacoes"
      ],
      "titulo": "Como criar avaliações e pré-questionários no Nexti Talent?",
      "resumo": "Em Avaliações e Pré Questionários, crie o teste, monte as perguntas, defina alternativas e pontos, lógica e cronômetro.",
      "palavrasChave": [
        "talent",
        "avaliação",
        "pré-questionário",
        "formulário",
        "teste",
        "nota de corte",
        "pontuação",
        "pergunta",
        "lógica",
        "cronômetro",
        "quiz"
      ],
      "finalidade": "Aplicar testes e formulários aos candidatos e, quando possível, pontuá-los automaticamente.",
      "preparacao": [
        "Tenha as perguntas e as respostas corretas."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Abra",
          "texto": "No menu lateral, clique em Avaliações e Pré Questionários > Avaliações e depois em + Nova Avaliação."
        },
        {
          "titulo": "Configure",
          "texto": "Defina nome, pontuação total e se o resultado aparece para o candidato, em porcentagem, se bloqueia copiar e colar e se é avaliação interna."
        },
        {
          "titulo": "Monte as perguntas",
          "texto": "Arraste os tipos de pergunta, como texto, checkbox, dropdown ou arquivo, e edite cada uma."
        },
        {
          "titulo": "Pontue",
          "texto": "Em Opções, cadastre as alternativas com valor e score e indique a correta."
        },
        {
          "titulo": "Lógica e tempo",
          "texto": "Use Visível se para exibir perguntas conforme respostas e o Cronômetro/Quiz para limitar o tempo."
        },
        {
          "titulo": "Salve",
          "texto": "Clique em Guardar Questionário."
        }
      ],
      "atencao": [
        "Avaliação interna serve para testes sem nota automática, como redação ou envio de arquivo.",
        "Com nota de corte, automações podem mover os candidatos aprovados ou reprovados."
      ],
      "telas": [
        {
          "aba": "Avaliações",
          "imagens": [
            {
              "src": "assets/telas/talent-questionarios-01.jpg",
              "legenda": "Lista de avaliações e + Nova Avaliação.",
              "alt": "Lista de avaliações e + Nova Avaliação."
            },
            {
              "src": "assets/telas/talent-questionarios-02.jpg",
              "legenda": "Configurações da nova avaliação.",
              "alt": "Configurações da nova avaliação."
            },
            {
              "src": "assets/telas/talent-questionarios-03.jpg",
              "legenda": "Tipos de pergunta disponíveis.",
              "alt": "Tipos de pergunta disponíveis."
            },
            {
              "src": "assets/telas/talent-questionarios-04.jpg",
              "legenda": "Alternativas com valor e score.",
              "alt": "Alternativas com valor e score."
            },
            {
              "src": "assets/telas/talent-questionarios-05.jpg",
              "legenda": "Lógica Visível se.",
              "alt": "Lógica Visível se."
            },
            {
              "src": "assets/telas/talent-questionarios-06.jpg",
              "legenda": "Respostas certas e erradas.",
              "alt": "Respostas certas e erradas."
            },
            {
              "src": "assets/telas/talent-questionarios-07.jpg",
              "legenda": "Cronômetro do questionário.",
              "alt": "Cronômetro do questionário."
            }
          ]
        }
      ],
      "checklist": [
        "As respostas corretas estão marcadas.",
        "A pontuação total confere.",
        "O teste foi revisado antes de ser vinculado à vaga."
      ],
      "relacionadas": [
        "ori-0038",
        "ori-0042"
      ]
    },
    {
      "status": "publicado",
      "revisao": "2026-11-16",
      "passos": [],
      "modulo": "talent",
      "fonteTelas": "Guia de uso Nexti Talent, da base de conhecimento Nexti no Octadesk, com nomes, e-mails, telefones, CNPJ e dados de candidatos ocultados",
      "materiais": [
        {
          "titulo": "Guia de uso Nexti Talent — telas resumidas (dados ocultados)",
          "url": "materiais/guia-de-uso-nexti-talent.pdf",
          "tipo": "PDF"
        }
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Guia de uso Nexti Talent",
            "url": "https://nexti.octadesk.com/kb/article/guia-de-uso-nexti-talent",
            "arquivo": "Atual Guia de Uso - Nexti Talent (157 páginas)",
            "dataArquivo": ""
          }
        ],
        "atualizacaoFonte": "Não informada no artigo nem no arquivo PDF.",
        "importadoEm": "2026-11-16"
      },
      "campos": [
        {
          "grupo": "Variáveis",
          "termo": "{{nome_do_candidato}}",
          "descricao": "Nome do candidato."
        },
        {
          "grupo": "Variáveis",
          "termo": "{{nome_do_recrutador}}",
          "descricao": "Usuário que envia a mensagem."
        },
        {
          "grupo": "Variáveis",
          "termo": "{{link_pag_carreiras}}",
          "descricao": "Link da página de carreiras."
        }
      ],
      "faq": [],
      "id": "ori-0041",
      "slug": "talent-modelos-de-mensagens",
      "submodulos": [
        "talent-comunicacao"
      ],
      "titulo": "Como criar modelos de mensagens de feedback, WhatsApp e e-mail no Nexti Talent?",
      "resumo": "Em Configurações > Templates, crie modelos com variáveis que são trocadas pelos dados do candidato, da vaga e da empresa.",
      "palavrasChave": [
        "talent",
        "templates",
        "modelos de mensagem",
        "feedback",
        "WhatsApp",
        "e-mail",
        "variáveis",
        "nome do candidato"
      ],
      "finalidade": "Padronizar e agilizar a comunicação com os candidatos.",
      "preparacao": [
        "Defina os textos de retorno para cada etapa do processo."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Abra",
          "texto": "No menu lateral, clique em Configurações > Templates."
        },
        {
          "titulo": "Escolha o tipo",
          "texto": "Clique em + Novo Template e escolha Feedback, WhatsApp ou Email."
        },
        {
          "titulo": "Escreva",
          "texto": "Informe o título e o texto. Clique em uma variável para copiá-la e cole no texto."
        },
        {
          "titulo": "Salve",
          "texto": "Clique em Salvar Template."
        }
      ],
      "atencao": [
        "Use variáveis em vez de escrever nomes por extenso; assim a vaga confidencial também esconde a empresa.",
        "Se um modelo usado em automação for excluído, a automação pode parar."
      ],
      "telas": [
        {
          "aba": "Templates",
          "imagens": [
            {
              "src": "assets/telas/talent-mensagens-01.jpg",
              "legenda": "Variáveis disponíveis nos modelos.",
              "alt": "Variáveis disponíveis nos modelos."
            },
            {
              "src": "assets/telas/talent-mensagens-02.jpg",
              "legenda": "+ Novo Template e os tipos de modelo.",
              "alt": "+ Novo Template e os tipos de modelo."
            },
            {
              "src": "assets/telas/talent-mensagens-03.jpg",
              "legenda": "Título e texto do modelo.",
              "alt": "Título e texto do modelo."
            },
            {
              "src": "assets/telas/talent-mensagens-04.jpg",
              "legenda": "Modelos cadastrados com editar e excluir.",
              "alt": "Modelos cadastrados com editar e excluir."
            }
          ]
        }
      ],
      "checklist": [
        "Há modelo de feedback para cada etapa de desclassificação.",
        "Os modelos usam variáveis."
      ],
      "relacionadas": [
        "ori-0037",
        "ori-0042"
      ]
    },
    {
      "status": "publicado",
      "revisao": "2026-11-16",
      "passos": [],
      "modulo": "talent",
      "fonteTelas": "Guia de uso Nexti Talent, da base de conhecimento Nexti no Octadesk, com nomes, e-mails, telefones, CNPJ e dados de candidatos ocultados",
      "materiais": [
        {
          "titulo": "Guia de uso Nexti Talent — telas resumidas (dados ocultados)",
          "url": "materiais/guia-de-uso-nexti-talent.pdf",
          "tipo": "PDF"
        }
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Guia de uso Nexti Talent",
            "url": "https://nexti.octadesk.com/kb/article/guia-de-uso-nexti-talent",
            "arquivo": "Atual Guia de Uso - Nexti Talent (157 páginas)",
            "dataArquivo": ""
          }
        ],
        "atualizacaoFonte": "Não informada no artigo nem no arquivo PDF.",
        "importadoEm": "2026-11-16"
      },
      "campos": [
        {
          "grupo": "Ações",
          "termo": "Mover candidato de etapa do funil",
          "descricao": "Move o candidato automaticamente."
        },
        {
          "grupo": "Ações",
          "termo": "Disparar email para candidato ou recrutador",
          "descricao": "Envia um modelo de e-mail."
        },
        {
          "grupo": "Ações",
          "termo": "Define Tags para candidato",
          "descricao": "Aplica tags usadas nos filtros."
        }
      ],
      "faq": [],
      "id": "ori-0042",
      "slug": "talent-automacoes",
      "submodulos": [
        "talent-comunicacao"
      ],
      "titulo": "Como criar automações no funil do Nexti Talent?",
      "resumo": "Em Funis e Etapas, crie automações com uma ação e gatilhos e depois ative-as em cada vaga.",
      "palavrasChave": [
        "talent",
        "automação",
        "gatilho",
        "mover candidato",
        "disparar e-mail",
        "feedback automático",
        "tags",
        "nota de corte",
        "pipeline"
      ],
      "finalidade": "Fazer o sistema executar tarefas repetitivas, como mover candidatos, enviar e-mails e feedbacks e aplicar tags.",
      "preparacao": [
        "Tenha o funil, os modelos de mensagem e, se for usar nota, a avaliação criados."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Abra",
          "texto": "No menu lateral, clique em Configurações > Funis e Etapas e abra as automações do funil."
        },
        {
          "titulo": "Crie",
          "texto": "Clique em + Nova automação, ative-a e informe descrição, ação automatizada e etapa."
        },
        {
          "titulo": "Defina gatilhos",
          "texto": "Clique em + Adicionar gatilho e escolha a condição, como nota de corte, resposta de avaliação ou entrada em etapa."
        },
        {
          "titulo": "Salve e ative",
          "texto": "Clique em Salvar. Na vaga, clique em Automações e ligue a automação."
        }
      ],
      "atencao": [
        "Automações são criadas por funil; quanto mais funis, mais automações para manter.",
        "Se o modelo de mensagem usado for excluído, a automação pode parar."
      ],
      "telas": [
        {
          "aba": "Automações",
          "imagens": [
            {
              "src": "assets/telas/talent-automacoes-01.jpg",
              "legenda": "Ações automatizadas disponíveis.",
              "alt": "Ações automatizadas disponíveis."
            },
            {
              "src": "assets/telas/talent-automacoes-02.jpg",
              "legenda": "Gatilhos disponíveis.",
              "alt": "Gatilhos disponíveis."
            },
            {
              "src": "assets/telas/talent-automacoes-03.jpg",
              "legenda": "Automações do funil e + Nova automação.",
              "alt": "Automações do funil e + Nova automação."
            },
            {
              "src": "assets/telas/talent-automacoes-04.jpg",
              "legenda": "Nova automação.",
              "alt": "Nova automação."
            },
            {
              "src": "assets/telas/talent-automacoes-05.jpg",
              "legenda": "Adicione gatilhos.",
              "alt": "Adicione gatilhos."
            },
            {
              "src": "assets/telas/talent-automacoes-06.jpg",
              "legenda": "Ative a automação na vaga.",
              "alt": "Ative a automação na vaga."
            }
          ]
        }
      ],
      "checklist": [
        "A automação está ativa no funil e na vaga.",
        "O modelo de mensagem existe."
      ],
      "relacionadas": [
        "ori-0032",
        "ori-0041",
        "ori-0040"
      ]
    },
    {
      "status": "publicado",
      "revisao": "2026-11-16",
      "passos": [],
      "modulo": "talent",
      "fonteTelas": "Guia de uso Nexti Talent, da base de conhecimento Nexti no Octadesk, com nomes, e-mails, telefones, CNPJ e dados de candidatos ocultados",
      "materiais": [
        {
          "titulo": "Guia de uso Nexti Talent — telas resumidas (dados ocultados)",
          "url": "materiais/guia-de-uso-nexti-talent.pdf",
          "tipo": "PDF"
        }
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Guia de uso Nexti Talent",
            "url": "https://nexti.octadesk.com/kb/article/guia-de-uso-nexti-talent",
            "arquivo": "Atual Guia de Uso - Nexti Talent (157 páginas)",
            "dataArquivo": ""
          }
        ],
        "atualizacaoFonte": "Não informada no artigo nem no arquivo PDF.",
        "importadoEm": "2026-11-16"
      },
      "campos": [],
      "faq": [],
      "id": "ori-0043",
      "slug": "talent-pagina-de-carreiras",
      "submodulos": [
        "talent-vagas"
      ],
      "titulo": "Como montar a página de carreiras no Nexti Talent?",
      "resumo": "Em Configurações > Página de Carreiras, monte blocos de texto, imagem e vídeo, ordene-os e use o link no Trabalhe Conosco do site.",
      "palavrasChave": [
        "talent",
        "página de carreiras",
        "trabalhe conosco",
        "blocos",
        "cultura",
        "HTML",
        "imagem",
        "vídeo"
      ],
      "finalidade": "Mostrar as vagas e a cultura da empresa em uma página própria.",
      "preparacao": [
        "Tenha textos, imagens e vídeos da empresa."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Abra",
          "texto": "No menu lateral, clique em Configurações > Página de Carreiras."
        },
        {
          "titulo": "Crie um bloco",
          "texto": "Clique em + Novo Bloco, informe o título e clique em Salvar Bloco de Conteúdo."
        },
        {
          "titulo": "Preencha",
          "texto": "Escolha Texto, Imagem ou Vídeo. No texto, o ícone <> abre o editor HTML. Clique em Salvar."
        },
        {
          "titulo": "Ordene",
          "texto": "Use Editar Ordem para reposicionar os blocos."
        },
        {
          "titulo": "Divulgue",
          "texto": "Coloque o link da página no Trabalhe Conosco do site."
        }
      ],
      "atencao": [
        "Em blocos com várias colunas, salve cada coluna antes de editar a próxima.",
        "Toda página tem um bloco padrão com as vagas ativas."
      ],
      "telas": [
        {
          "aba": "Carreiras",
          "imagens": [
            {
              "src": "assets/telas/talent-carreiras-01.jpg",
              "legenda": "Blocos da página e + Novo Bloco.",
              "alt": "Blocos da página e + Novo Bloco."
            },
            {
              "src": "assets/telas/talent-carreiras-02.jpg",
              "legenda": "Título do bloco e Salvar Bloco de Conteúdo.",
              "alt": "Título do bloco e Salvar Bloco de Conteúdo."
            },
            {
              "src": "assets/telas/talent-carreiras-03.jpg",
              "legenda": "Editor de texto, imagem e vídeo.",
              "alt": "Editor de texto, imagem e vídeo."
            },
            {
              "src": "assets/telas/talent-carreiras-04.jpg",
              "legenda": "Edite os blocos.",
              "alt": "Edite os blocos."
            },
            {
              "src": "assets/telas/talent-carreiras-05.jpg",
              "legenda": "Editar Ordem.",
              "alt": "Editar Ordem."
            }
          ]
        }
      ],
      "checklist": [
        "A página mostra as vagas ativas.",
        "O link está no Trabalhe Conosco."
      ],
      "relacionadas": [
        "ori-0034",
        "ori-0030"
      ]
    },
    {
      "status": "publicado",
      "revisao": "2026-11-16",
      "passos": [],
      "modulo": "talent",
      "fonteTelas": "Guia de uso Nexti Talent, da base de conhecimento Nexti no Octadesk, com nomes, e-mails, telefones, CNPJ e dados de candidatos ocultados",
      "materiais": [
        {
          "titulo": "Guia de uso Nexti Talent — telas resumidas (dados ocultados)",
          "url": "materiais/guia-de-uso-nexti-talent.pdf",
          "tipo": "PDF"
        }
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Guia de uso Nexti Talent",
            "url": "https://nexti.octadesk.com/kb/article/guia-de-uso-nexti-talent",
            "arquivo": "Atual Guia de Uso - Nexti Talent (157 páginas)",
            "dataArquivo": ""
          }
        ],
        "atualizacaoFonte": "Não informada no artigo nem no arquivo PDF.",
        "importadoEm": "2026-11-16"
      },
      "campos": [],
      "faq": [],
      "id": "ori-0044",
      "slug": "talent-requisicao-e-aprovacao",
      "submodulos": [
        "talent-vagas"
      ],
      "titulo": "Como configurar requisições e aprovações de vagas no Nexti Talent?",
      "resumo": "Crie fluxos de aprovação sequenciais ou simultâneos, um formulário de requisição e acompanhe aprovações e rejeições.",
      "palavrasChave": [
        "talent",
        "requisição",
        "aprovação",
        "fluxo de aprovação",
        "sequencial",
        "simultâneo",
        "perfil de aprovação",
        "formulário de requisição",
        "rejeitar"
      ],
      "finalidade": "Garantir que vagas só sejam divulgadas depois da aprovação das pessoas responsáveis.",
      "preparacao": [
        "Defina quem aprova e em que ordem."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Crie o fluxo",
          "texto": "Em Requisições e Aprovações > Fluxos de Aprovação, clique em Novo, escolha Sequencial ou Simultâneo, clique em + Adicionar usuário e em Salvar."
        },
        {
          "titulo": "Perfis de aprovação",
          "texto": "Em Perfis de Aprovação, clique em + Novo perfil de aprovação, inclua os usuários e salve."
        },
        {
          "titulo": "Formulário",
          "texto": "Monte o formulário de requisição com campos extras e clique em Salvar."
        },
        {
          "titulo": "Abra a requisição",
          "texto": "Em Nova Requisição, importe o modelo de cargo, preencha e envie."
        },
        {
          "titulo": "Aprove ou rejeite",
          "texto": "O aprovador aprova ou rejeita informando o motivo; o requisitante recebe e-mail."
        }
      ],
      "atencao": [
        "A vaga só pode ser divulgada depois da aprovação de todos os usuários do fluxo.",
        "Da requisição, Visualizar Vaga abre a vaga criada."
      ],
      "telas": [
        {
          "aba": "Requisições",
          "imagens": [
            {
              "src": "assets/telas/talent-requisicao-01.jpg",
              "legenda": "Fluxos de aprovação.",
              "alt": "Fluxos de aprovação."
            },
            {
              "src": "assets/telas/talent-requisicao-02.jpg",
              "legenda": "Fluxo com os aprovadores e Salvar.",
              "alt": "Fluxo com os aprovadores e Salvar."
            },
            {
              "src": "assets/telas/talent-requisicao-03.jpg",
              "legenda": "Campos do formulário de requisição.",
              "alt": "Campos do formulário de requisição."
            },
            {
              "src": "assets/telas/talent-requisicao-04.jpg",
              "legenda": "Nova requisição com Importar template.",
              "alt": "Nova requisição com Importar template."
            },
            {
              "src": "assets/telas/talent-requisicao-05.jpg",
              "legenda": "Rejeite informando o motivo.",
              "alt": "Rejeite informando o motivo."
            },
            {
              "src": "assets/telas/talent-requisicao-06.jpg",
              "legenda": "E-mail de rejeição com o motivo.",
              "alt": "E-mail de rejeição com o motivo."
            }
          ]
        }
      ],
      "checklist": [
        "Cada área tem fluxo de aprovação.",
        "Os perfis sem permissão de publicar usam requisição."
      ],
      "relacionadas": [
        "ori-0031",
        "ori-0033",
        "ori-0034"
      ]
    },
    {
      "status": "publicado",
      "revisao": "2026-11-16",
      "passos": [],
      "modulo": "talent",
      "fonteTelas": "Guia de uso Nexti Talent, da base de conhecimento Nexti no Octadesk, com nomes, e-mails, telefones, CNPJ e dados de candidatos ocultados",
      "materiais": [
        {
          "titulo": "Guia de uso Nexti Talent — telas resumidas (dados ocultados)",
          "url": "materiais/guia-de-uso-nexti-talent.pdf",
          "tipo": "PDF"
        }
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Guia de uso Nexti Talent",
            "url": "https://nexti.octadesk.com/kb/article/guia-de-uso-nexti-talent",
            "arquivo": "Atual Guia de Uso - Nexti Talent (157 páginas)",
            "dataArquivo": ""
          }
        ],
        "atualizacaoFonte": "Não informada no artigo nem no arquivo PDF.",
        "importadoEm": "2026-11-16"
      },
      "campos": [],
      "faq": [],
      "id": "ori-0045",
      "slug": "talent-areas-equipes-e-tags",
      "submodulos": [
        "talent-configuracao"
      ],
      "titulo": "Como criar áreas, equipes e tags no Nexti Talent?",
      "resumo": "Cadastre áreas e equipes para organizar vagas e acessos e categorias de tags para classificar candidatos e vagas.",
      "palavrasChave": [
        "talent",
        "áreas",
        "equipes",
        "tags",
        "categoria de tag",
        "minhas vagas",
        "permissões de vagas"
      ],
      "finalidade": "Organizar vagas e usuários e facilitar buscas no banco de candidatos.",
      "preparacao": [
        "Liste as áreas, equipes e tags da empresa."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Áreas",
          "texto": "Em Áreas e Cargos > Áreas, clique em Nova Área, informe nome, área similar e descrição e salve."
        },
        {
          "titulo": "Equipes",
          "texto": "Em Usuários > Equipes, clique em Nova Equipe, informe o nome, marque os usuários e clique em Salvar."
        },
        {
          "titulo": "Tags",
          "texto": "Crie a categoria de tag, adicione as tags com Nova Tag e salve a categoria."
        },
        {
          "titulo": "Pesquise por tags",
          "texto": "Nos filtros, escolha vagas ou candidatos com todas ou qualquer uma das tags."
        }
      ],
      "atencao": [
        "Editar uma equipe atualiza na hora as permissões das vagas vinculadas.",
        "Usuários vinculados à vaga a veem em Vagas > Minhas Vagas."
      ],
      "telas": [
        {
          "aba": "Organização",
          "imagens": [
            {
              "src": "assets/telas/talent-organizacao-01.jpg",
              "legenda": "Áreas e Nova Área.",
              "alt": "Áreas e Nova Área."
            },
            {
              "src": "assets/telas/talent-organizacao-02.jpg",
              "legenda": "Nova área.",
              "alt": "Nova área."
            },
            {
              "src": "assets/telas/talent-organizacao-03.jpg",
              "legenda": "Nova equipe com seleção de usuários.",
              "alt": "Nova equipe com seleção de usuários."
            },
            {
              "src": "assets/telas/talent-organizacao-04.jpg",
              "legenda": "Categorias de tags.",
              "alt": "Categorias de tags."
            },
            {
              "src": "assets/telas/talent-organizacao-05.jpg",
              "legenda": "Editar categoria de tag.",
              "alt": "Editar categoria de tag."
            },
            {
              "src": "assets/telas/talent-organizacao-06.jpg",
              "legenda": "Pesquisar com todas ou qualquer uma das tags.",
              "alt": "Pesquisar com todas ou qualquer uma das tags."
            }
          ]
        }
      ],
      "checklist": [
        "As equipes têm os usuários corretos.",
        "As tags estão agrupadas em categorias."
      ],
      "relacionadas": [
        "ori-0031",
        "ori-0039"
      ]
    },
    {
      "status": "publicado",
      "revisao": "2026-11-16",
      "passos": [],
      "modulo": "talent",
      "fonteTelas": "Guia de uso Nexti Talent, da base de conhecimento Nexti no Octadesk, com nomes, e-mails, telefones, CNPJ e dados de candidatos ocultados",
      "materiais": [
        {
          "titulo": "Guia de uso Nexti Talent — telas resumidas (dados ocultados)",
          "url": "materiais/guia-de-uso-nexti-talent.pdf",
          "tipo": "PDF"
        }
      ],
      "origem": {
        "fonte": "Base de conhecimento Nexti (Octadesk)",
        "artigos": [
          {
            "titulo": "Guia de uso Nexti Talent",
            "url": "https://nexti.octadesk.com/kb/article/guia-de-uso-nexti-talent",
            "arquivo": "Atual Guia de Uso - Nexti Talent (157 páginas)",
            "dataArquivo": ""
          }
        ],
        "atualizacaoFonte": "Não informada no artigo nem no arquivo PDF.",
        "importadoEm": "2026-11-16"
      },
      "campos": [],
      "faq": [],
      "id": "ori-0046",
      "slug": "talent-metricas-e-relatorios",
      "submodulos": [
        "talent-metricas"
      ],
      "titulo": "Como acompanhar métricas das vagas e da empresa no Nexti Talent?",
      "resumo": "Use as métricas da vaga (funil, inscrições, fontes, SLA) e as métricas da empresa, filtrando por período.",
      "palavrasChave": [
        "talent",
        "métricas",
        "relatórios",
        "funil por etapas",
        "fontes",
        "inscrições",
        "SLA",
        "dashboard",
        "UTM",
        "conversão"
      ],
      "finalidade": "Acompanhar a eficiência dos processos seletivos e das fontes de candidatos.",
      "preparacao": [
        "Mantenha as etapas atualizadas e em ordem cronológica."
      ],
      "resumoProcedimento": [
        {
          "titulo": "Métricas da vaga",
          "texto": "Na página da vaga ou em Minhas Vagas, clique no ícone de métricas."
        },
        {
          "titulo": "Filtre o período",
          "texto": "Selecione as datas e clique em Filtrar Intervalo. Use Remover Intervalo para voltar."
        },
        {
          "titulo": "Leia os gráficos",
          "texto": "Confira o funil por etapas, as inscrições diárias, as fontes e o SLA."
        },
        {
          "titulo": "Métricas da empresa",
          "texto": "No menu lateral, clique em Métricas para ver vagas abertas, fechadas e indicadores gerais."
        }
      ],
      "atencao": [
        "O filtro de período não muda o Funil por Etapas nem as tabelas Resumo do Processo e Inscrições.",
        "O funil considera que quem chegou a uma etapa passou pelas anteriores.",
        "Use os links rastreáveis (UTM) para saber de onde vêm os candidatos."
      ],
      "telas": [
        {
          "aba": "Métricas",
          "imagens": [
            {
              "src": "assets/telas/talent-metricas-01.jpg",
              "legenda": "Ícone de métricas na vaga.",
              "alt": "Ícone de métricas na vaga."
            },
            {
              "src": "assets/telas/talent-metricas-02.jpg",
              "legenda": "Funil por etapas.",
              "alt": "Funil por etapas."
            },
            {
              "src": "assets/telas/talent-metricas-03.jpg",
              "legenda": "Inscrições diárias.",
              "alt": "Inscrições diárias."
            },
            {
              "src": "assets/telas/talent-metricas-04.jpg",
              "legenda": "Fontes de candidatos.",
              "alt": "Fontes de candidatos."
            },
            {
              "src": "assets/telas/talent-metricas-05.jpg",
              "legenda": "SLA da vaga.",
              "alt": "SLA da vaga."
            },
            {
              "src": "assets/telas/talent-metricas-06.jpg",
              "legenda": "Resumo de vagas da empresa.",
              "alt": "Resumo de vagas da empresa."
            },
            {
              "src": "assets/telas/talent-metricas-07.jpg",
              "legenda": "Dashboard inicial.",
              "alt": "Dashboard inicial."
            }
          ]
        }
      ],
      "checklist": [
        "As etapas estão em ordem.",
        "As fontes foram acompanhadas pelos links rastreáveis."
      ],
      "relacionadas": [
        "ori-0035",
        "ori-0032"
      ]
    },
    {
      "id": "ori-0048",
      "slug": "nexti-time-guia-pratico-nexti-time",
      "titulo": "Como usar o Nexti Time? (Guia prático)",
      "modulo": "nexti-time",
      "submodulos": [
        "visao-geral"
      ],
      "status": "publicado",
      "revisao": "2026-11-27",
      "resumo": "Guia Prático Nexti Time, apresentado página a página (84 páginas), como no material original.",
      "palavrasChave": [
        "nexti time",
        "nexti time",
        "apuração",
        "guia prático",
        "ponto",
        "horas trabalhadas",
        "jornada",
        "folha de pagamento"
      ],
      "finalidade": "",
      "preparacao": [],
      "resumoProcedimento": [],
      "passos": [],
      "telas": [
        {
          "aba": "Visão geral",
          "imagens": [
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-1.jpg",
              "legenda": "Página 1 de 84. Guia Prático Nexti Time",
              "alt": "Página 1 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-2.jpg",
              "legenda": "Página 2 de 84. Menu Perﬁl de Apuração Dados Gerais Horas Noturnas Banco de Horas Dsr Hora Extra Exportação Fopag Ausência Justiﬁcada Ausência Banco de horas - Não Agrupar Horista Horista Período de Apuração Lançamento Manual Gestão de Apuração",
              "alt": "Página 2 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-3.jpg",
              "legenda": "Página 3 de 84. MENU Nexti Time O que é? Pontos Positivos Como Conﬁgurar?",
              "alt": "Página 3 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-4.jpg",
              "legenda": "Página 4 de 84. MENU O que é Nexti Time? É um módulo que pode-se realizar cálculo de horas trabalhadas a partir das marcações do cartão ponto, integrando com o seu sistema de folha! Hora Extra ou Banco de Horas? Na Nexti você pode calcular os dois, tudo em um só lugar!",
              "alt": "Página 4 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-5.jpg",
              "legenda": "Página 5 de 84. MENU Pontos Positivos Integra com Softwares de Folha de Pagamento Controle de Banco de Horas Cálculo de Horas Trabalhadas Relatórios Simpliﬁcados",
              "alt": "Página 5 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-6.jpg",
              "legenda": "Página 6 de 84. MENU Nexti Time O Nexti Time é dividido em 4 partes; Perﬁl de Apuração - Responsável por toda conﬁguração dos eventos da folha de pagamento Período de Apuração - Responsável pela criação dos períodos Lançamento Manual - Possibilita a inserção de Crédito ou Débito para um determinado colaborador Gestão de Apuração - Possibilidade de substituição de eventos Crédito para Hora Extra ou visse e versa.",
              "alt": "Página 6 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-7.jpg",
              "legenda": "Página 7 de 84. MENU Perﬁl de Apuração Todos os colaboradores cadastrados na plataforma serão vinculados a este perﬁl, de forma automática e obrigatória. Mesmo com o Perﬁl Global cadastrado, podemos criar um perﬁl de exceção para que em determinado posto haja um cálculo diferenciado.",
              "alt": "Página 7 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-8.jpg",
              "legenda": "Página 8 de 84. Dados Gerais MENU Deﬁnir data início e ﬁm da vigência. Obs: Não é obrigatório informar a data ﬁm Deﬁnir nome do perﬁl de apuração Parametrizar início da semana, irá inﬂuenciar diretamente no DSR Realizar o rateio das horas do colaborador, ou seja, vincular ao \"posto\" que ele iniciou e ﬁnalizou o plantão no dia.",
              "alt": "Página 8 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-9.jpg",
              "legenda": "Página 9 de 84. Dados Gerais MENU Quando habilitado esta ﬂag a apuração irá diferenciar os dias trabalhados em feriado e também dois novos campos irão aparecer. Conseguimos conﬁgurar se queremos considerar o feriado até o ﬁm da jornada, ou seja, colaboradores que iniciam em um dia e terminam no outro. As horas de intrajornada serão reduzidas das horas extras quando em feriado. Exemplo - Reduz o valor de intrajornada das horas extra geradas.",
              "alt": "Página 9 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-10.jpg",
              "legenda": "Página 10 de 84. MENU Dados Gerais Caso o colaborador inicie o plantão em um Sábado e o feriado seja no Domingo, sem a ﬂag o colaborador irá receber o feriado após 00:00 e com a ﬂag ativa irá desconsiderar.",
              "alt": "Página 10 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-11.jpg",
              "legenda": "Página 11 de 84. MENU Dados Gerais A forma de cálculo será alterada para o tipo ﬂexível, englobando todos os colaboradores vinculados ao perﬁl considerando apenas a Carga Horária Diária na apuração.",
              "alt": "Página 11 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-12.jpg",
              "legenda": "Página 12 de 84. MENU Dados Gerais Com a ﬂag ativa irá considerar a Carga Diária sem intervalo na apuração ignorando o intervalo realizado.",
              "alt": "Página 12 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-13.jpg",
              "legenda": "Página 13 de 84. Dados Gerais MENU Em casos de colaborador possuir uma ausência justiﬁcada e seja realizado hora extra, irá descontar as horas da ausência. (Flexível, Intermitente e Horista).",
              "alt": "Página 13 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-14.jpg",
              "legenda": "Página 14 de 84. MENU Dados Gerais Quando habilitado desconsidera a tolerância cadastrada no sistema.",
              "alt": "Página 14 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-15.jpg",
              "legenda": "Página 15 de 84. MENU Dados Gerais Regra criada para gerar um relatório especíﬁco e apresentar a quantidade de dias trabalhados.",
              "alt": "Página 15 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-16.jpg",
              "legenda": "Página 16 de 84. MENU Dados Gerais Quando ativa os dias de folga vão gerar o evento de folga compensada.",
              "alt": "Página 16 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-17.jpg",
              "legenda": "Página 17 de 84. Dados Gerais MENU Por padrão do sistema a apuração é feita com base nas marcações pares, ou seja, as marcações que estão tratadas para que seja feita a apuração. E com a ﬂag ativa possibilita realizar a apuração com marcações ímpares, você irá deﬁnir se quer desconsiderar marcação Inicial ou Final e assim realizando a apuração de um período. Exemplo Colaborador possui marcação às 08:00-12:00/13:00 não possuindo a saída as 18:00, se for selecionado para desconsiderar marcação “Final” ele irá apurar somente os dois primeiros registros 08:00-12:00 e assim gerando possíveis descontos de meio perío",
              "alt": "Página 17 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-18.jpg",
              "legenda": "Página 18 de 84. MENU Dados Gerais Controlar um possível atraso diferenciado onde não há necessidade de descontar do colaborador, podendo ser parametrizado para que seja descontado também.",
              "alt": "Página 18 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-19.jpg",
              "legenda": "Página 19 de 84. MENU Dados Gerais Será aberto um novo campo onde deverá ser preenchido as horas necessárias de descanso para que não seja gerado a interjornada.",
              "alt": "Página 19 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-20.jpg",
              "legenda": "Página 20 de 84. Dados Gerais MENU Aqui podemos deﬁnir o horário mínimo trabalhado que será gerado o evento de intrajornada.",
              "alt": "Página 20 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-21.jpg",
              "legenda": "Página 21 de 84. MENU Dados Gerais Irá transformar o evento de desconto quando há marcação ímpar para “Evento Marcação Ímpar\", ou seja, uma forma de controle que também pode ser parametrizado para desconto.",
              "alt": "Página 21 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-22.jpg",
              "legenda": "Página 22 de 84. MENU Dados Gerais Quando é feito o cadastro na escala no campo Carga Horária Diária e ativamos esta ﬂag, mesmo que trabalhado um período menor, o sistema irá considerar o que está cadastrado na Carga Horária Diária na escala.",
              "alt": "Página 22 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-23.jpg",
              "legenda": "Página 23 de 84. MENU Dados Gerais Em caso de banco de horas onde o colaborador não possui registro de marcação ele irá converter o Débito de Banco em Falta e assim não descontado do saldo de Banco de Horas, descontado a Falta diretamente na folha.",
              "alt": "Página 23 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-24.jpg",
              "legenda": "Página 24 de 84. Dados Gerais MENU Quando for lançada uma \"Ausência\" em um dia de folga e a flag estiver ativa, será considerado os eventos que foram lançados mesmo que seja dia de folga.",
              "alt": "Página 24 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-25.jpg",
              "legenda": "Página 25 de 84. Horas Noturnas MENU Ativar a regra de Adicional Noturno.",
              "alt": "Página 25 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-26.jpg",
              "legenda": "Página 26 de 84. MENU Horas Noturnas Ativar a regra de Horas Noturnas Reduzidas.",
              "alt": "Página 26 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-27.jpg",
              "legenda": "Página 27 de 84. MENU Horas Noturnas Quando ativa contabiliza o intervalo como Adicional Noturno, por regra o adicional noturno paga apenas as horas trabalhadas, porém existem empresas que pagam o Intervalo também como Adicional Noturno, irá depender de empresa para empresa.",
              "alt": "Página 27 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-28.jpg",
              "legenda": "Página 28 de 84. MENU Horas Noturnas Quando realizado hora extra e a ﬂag estiver ativa, não será calculado Adicional Noturno nas horas extras.",
              "alt": "Página 28 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-29.jpg",
              "legenda": "Página 29 de 84. Horas Noturnas MENU Diferenciar o intervalo de Diurno ou Noturno.",
              "alt": "Página 29 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-30.jpg",
              "legenda": "Página 30 de 84. MENU Horas Noturnas Quando ativa a ﬂag, além das Horas Noturnas Reduzidas, será acrescentado o valor do Adicional Noturno mas horas.",
              "alt": "Página 30 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-31.jpg",
              "legenda": "Página 31 de 84. MENU Horas Noturnas Exclusivo para registros que forem realizados em Horas Regulares Noturnas, irá desconsiderar a tolerância do sistema.",
              "alt": "Página 31 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-32.jpg",
              "legenda": "Página 32 de 84. Horas Noturnas MENU Deﬁnir o Início e Final do Adicional Noturno. Exemplo Início do Adicional Noturno - 22:00 Final do Adicional Noturno - 05:00",
              "alt": "Página 32 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-33.jpg",
              "legenda": "Página 33 de 84. Horas Noturnas MENU Será desconsiderado o horário ﬁnal que foi cadastrado em \"Diferenciar Horas Noturnas\" e irá considerar horas noturnas até o ﬁm da jornada do colaborador.",
              "alt": "Página 33 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-34.jpg",
              "legenda": "Página 34 de 84. Horas Noturnas MENU Deﬁnir a quantidade de horas que será preciso trabalhar para que seja gerado Intrajornada Noturna. Exemplo 11:00 O sistema só irá considerar Intrajornada Noturna após 11 horas trabalhadas.",
              "alt": "Página 34 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-35.jpg",
              "legenda": "Página 35 de 84. Banco de Horas MENU Os dias trabalhados no Feriado serão creditados como Banco de Horas.",
              "alt": "Página 35 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-36.jpg",
              "legenda": "Página 36 de 84. MENU Banco de Horas Você poderá selecionar uma ausência que será convertida a um evento de apuração. Exemplo Foi feita a parametrização para que sempre que lançado uma Ausência de Falta que converta em Débito Falta Diurna e assim irá contabilizar no banco de horas.",
              "alt": "Página 36 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-37.jpg",
              "legenda": "Página 37 de 84. MENU Banco de Horas Exemplo Parametrizado para os dias da semana determinando que o cálculo de apuração de banco de horas aos Sábados seja de 50%, Domingo e Feriado 100%. Possibilita parametrizar o percentual de Crédito de Banco, por dia da semana e aplicar percentuais diferentes.",
              "alt": "Página 37 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-38.jpg",
              "legenda": "Página 38 de 84. Banco de Horas MENU A intrajornada será desconsiderada e irá virar banco de horas.",
              "alt": "Página 38 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-39.jpg",
              "legenda": "Página 39 de 84. Banco de Horas MENU Parametrizar a tolerância diária para registro de ponto do banco de horas.",
              "alt": "Página 39 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-40.jpg",
              "legenda": "Página 40 de 84. DSR MENU Quando trabalhar em horário do tipo \"DSR\", serão gerados eventos diferenciados onde possibilitará uma exportação com código de evento diferente.",
              "alt": "Página 40 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-41.jpg",
              "legenda": "Página 41 de 84. DSR MENU Será descontado o DSR em caso de falta.",
              "alt": "Página 41 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-42.jpg",
              "legenda": "Página 42 de 84. DSR MENU Quando o colaborador possuir uma Ausência Parcial irá realizar o desconto do DSR. Aqui será possível parametrizar a partir de quantas horas deverá ser descontado o DSR e qual formato, semanal ou mensal.",
              "alt": "Página 42 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-43.jpg",
              "legenda": "Página 43 de 84. DSR MENU Quando o colaborador possuir uma ausência justiﬁcada lançada, será descontado o DSR.",
              "alt": "Página 43 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-44.jpg",
              "legenda": "Página 44 de 84. DSR MENU Ativa a regra para descontar o DSR em feriados.",
              "alt": "Página 44 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-45.jpg",
              "legenda": "Página 45 de 84. DSR MENU Sempre que um colaborador vinculado a este perﬁl de apuração trabalhar em horário do tipo \"DSR\" ou \"FOLGA\", será gerado intrajornada desde que realize a quantidade mínima de horas trabalhadas.",
              "alt": "Página 45 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-46.jpg",
              "legenda": "Página 46 de 84. MENU Hora Extra Código do Evento do sistema ERP. Hora Extra por via de regra é sempre em \"Horas\", o \"Dias\" é utilizado geralmente para desconto de DSR e os demais eventos em \"Horas\".",
              "alt": "Página 46 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-47.jpg",
              "legenda": "Página 47 de 84. Hora Extra MENU Ativa a regra para diferenciar os eventos de Intrajornada. Desconsidera a tolerância cadastrada no sistema para a intrajornada.",
              "alt": "Página 47 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-48.jpg",
              "legenda": "Página 48 de 84. MENU Hora Extra Os eventos são gerados com o nome de FT nos dias de folga ao invés de Hora Extra.",
              "alt": "Página 48 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-49.jpg",
              "legenda": "Página 49 de 84. MENU Hora Extra Quando o colaborador trabalhar 8 horas, sem a ﬂag, o sistema irá contabilizar as 8 horas, após ativar a ﬂag, será contabilizado como 7 horas trabalhadas e 1 hora de intrajornada.",
              "alt": "Página 49 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-50.jpg",
              "legenda": "Página 50 de 84. MENU Hora Extra Quando a folga do colaborador cai no domingo e porventura o mesmo trabalhe, poderá ser parametrizado para ser pago um valor diferente.",
              "alt": "Página 50 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-51.jpg",
              "legenda": "Página 51 de 84. Hora Extra MENU Irá gerar um evento de hora extra diferenciado para as horas em dias de folga no domingo.",
              "alt": "Página 51 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-52.jpg",
              "legenda": "Página 52 de 84. MENU Hora Extra Irá gerar um evento de hora extra diferenciado para as horas em dias de folga no sábado.",
              "alt": "Página 52 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-53.jpg",
              "legenda": "Página 53 de 84. MENU Hora Extra Caso colaborador realize um período menor de intervalo, com a ﬂag ativa será desmembrado o que é Intervalo da Intrajornada.",
              "alt": "Página 53 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-54.jpg",
              "legenda": "Página 54 de 84. MENU Hora Extra Quando ativa, ele separa as Horas Trabalhadas da Intrajornada.",
              "alt": "Página 54 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-55.jpg",
              "legenda": "Página 55 de 84. MENU Hora Extra Será gerado um evento de folga trabalhada com o valor proporcional de intervalo realizado. Exemplo Quando realizado o intervalo será gerado o evento de Folga Trabalhada.",
              "alt": "Página 55 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-56.jpg",
              "legenda": "Página 56 de 84. Hora Extra MENU Ativa a regra de diferenciar domingo trabalhando gerando um novo evento. Quando ativado irá considerar domingo trabalhado até o ﬁnal da jornada. Exemplo 12x36 inicia seu horário no Domingo às 18h e termina a jornada na Segunda às 06h.",
              "alt": "Página 56 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-57.jpg",
              "legenda": "Página 57 de 84. MENU Hora Extra Quando ativar o sistema irá separar as Horas Extras da Intrajornada.",
              "alt": "Página 57 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-58.jpg",
              "legenda": "Página 58 de 84. MENU Hora Extra Quando feito uma troca de horário em feriado tudo que ultrapassar o horário ﬁnal esperado será contabilizado como hora extra em feriado.",
              "alt": "Página 58 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-59.jpg",
              "legenda": "Página 59 de 84. Hora Extra MENU Quando ativa conseguimos parametrizar um código de evento para hora extra diferenciada em algum dia da semana.",
              "alt": "Página 59 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-60.jpg",
              "legenda": "Página 60 de 84. MENU Hora Extra Caso seja trabalhado em dia de DSR em horário noturno (iniciando em um dia e saindo no outro), será considerado o DSR até o ﬁnal da jornada.",
              "alt": "Página 60 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-61.jpg",
              "legenda": "Página 61 de 84. Hora Extra MENU Diária, Semanal Mensal. Possibilidade de parametrizar a quantidade de horas a serem pagas por dia, semana ou no mês. Quando habilitada irá disponibilizar dois novos campos para parametrização.",
              "alt": "Página 61 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-62.jpg",
              "legenda": "Página 62 de 84. MENU Hora Extra Parametrizar quantidade de horas mínimas que serão necessárias para adicionar a intrajornada.",
              "alt": "Página 62 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-63.jpg",
              "legenda": "Página 63 de 84. Hora Extra MENU Quando há necessidade de pagar a FT com valores diferenciados. Aqui faço a divisão do dia em percentual, por exemplo, eu posso informar 50% ou outro valor em “Percentual” (que é o equivalente a metade do dia) e em evento FOPAG código no qual equivale este valor para pagamento.",
              "alt": "Página 63 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-64.jpg",
              "legenda": "Página 64 de 84. MENU Exportação FOPAG Informação para vínculo com integração entre ERP.",
              "alt": "Página 64 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-65.jpg",
              "legenda": "Página 65 de 84. Exportação FOPAG MENU Se o formato que é utilizado no sistema ERP é Sexagesimal ou Centesimal.",
              "alt": "Página 65 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-66.jpg",
              "legenda": "Página 66 de 84. MENU Exportação FOPAG Layout da folha de pagamento do sistema ERP, já possuímos alguns cadastros no sistema.",
              "alt": "Página 66 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-67.jpg",
              "legenda": "Página 67 de 84. MENU Exportação FOPAG Se será dia, semanal ou mensal.",
              "alt": "Página 67 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-68.jpg",
              "legenda": "Página 68 de 84. MENU Exportação FOPAG Código do Evento do sistema ERP.",
              "alt": "Página 68 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-69.jpg",
              "legenda": "Página 69 de 84. MENU Ausência Justiﬁcada Código do Evento do sistema ERP. Selecionar o tipo de ausência no qual deseja cadastrar. Selecionar se será levado em Horas ou Dias, para o Dias deverá ser preenchido a quantidade de horas para considerar um dia.",
              "alt": "Página 69 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-70.jpg",
              "legenda": "Página 70 de 84. Ausência MENU Neste campo podemos selecionar quais eventos desejamos cadastrar. E com base no evento cadastrado precisamos selecionar a qual situação de ausência pertence aquele evento.",
              "alt": "Página 70 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-71.jpg",
              "legenda": "Página 71 de 84. MENU Banco de Horas - Não Agrupar Utilizado para fazer a separação dos eventos de banco de horas.",
              "alt": "Página 71 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-72.jpg",
              "legenda": "Página 72 de 84. Horista MENU Podemos deﬁnir qual a carga horária será necessária para receber a intrajornada.",
              "alt": "Página 72 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-73.jpg",
              "legenda": "Página 73 de 84. MENU Horista Deﬁnir carga horária diária para pagamento da intrajornada. Exemplo 4 a 8 horas deverá ser pago o valor de 1 hora de Intrajornada.",
              "alt": "Página 73 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-74.jpg",
              "legenda": "Página 74 de 84. Horista MENU O evento de intervalo realizado será gerado para o horista. Os minutos de intervalo para os horistas irão abater os eventos de intrajornada.",
              "alt": "Página 74 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-75.jpg",
              "legenda": "Página 75 de 84. MENU Período de Apuração Todos os colaboradores cadastrados na plataforma serão vinculados a este período, de forma automática e obrigatória. Mesmo com o Perﬁl Global cadastrado, podemos criar um período de exceção para que em determinado posto haja um cálculo diferenciado.",
              "alt": "Página 75 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-76.jpg",
              "legenda": "Página 76 de 84. Período de Apuração MENU Código da folha do sistema ERP. Utilizado para o deixar o Período de Apuração Aberto, Fechado ou Cancelar. Nome do período de apuração, exemplo JULHO 2022. Com essa ﬂag será possível visualizar o Saldo Acumulado de banco de horas na mesa de operações. Será cadastro a data início e ﬁm do período de apuração, exemplo 16/11/2022 a 15/11/2022. Faz com que os dias trabalhados nas folgas não calculam Crédito de Banco e sim como Horas Trabalhadas.",
              "alt": "Página 76 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-77.jpg",
              "legenda": "Página 77 de 84. Período de Apuração MENU Em casos de exceções, o que deve ser cadastrado é somente o ﬁltro. Você irá selecionar o tipo de ﬁltro que você irá cadastrar, caso seja por Posto. Irá digitar o nome do posto e em seguida selecionando “clicando”.",
              "alt": "Página 77 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-78.jpg",
              "legenda": "Página 78 de 84. MENU Lançamento Manual Informe o nome do Colaborador. E qual período de apuração você irá realizar o lançamento.",
              "alt": "Página 78 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-79.jpg",
              "legenda": "Página 79 de 84. Lançamento Manual MENU Analisar marcações de ponto. Analisar lançamentos de Ausência do período. Lançamento Manual.",
              "alt": "Página 79 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-80.jpg",
              "legenda": "Página 80 de 84. Lançamento Manual MENU Data de referência que será feito o lançamento. Quantidade em horas que será Creditado ou Debitado. Tipo do evento do lançamento manual “Crédito ou Débito”. Selecionar o posto no qual o colaborador está lotado naquele período. Informe o motivo no qual está realizando a ação.",
              "alt": "Página 80 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-81.jpg",
              "legenda": "Página 81 de 84. Gestão de Apuração MENU Campo de pesquisa para selecionar um posto, colaborador entre outros. Selecionar o Período de Apuração. Selecionar a ação.",
              "alt": "Página 81 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-82.jpg",
              "legenda": "Página 82 de 84. MENU Gestão de Apuração Neste exemplo estou usando “Colaborador” você irá digitar o nome e “clicar”.",
              "alt": "Página 82 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-83.jpg",
              "legenda": "Página 83 de 84. Gestão de Apuração MENU Selecione o Evento de origem “Banco de Horas Crédito. Agora o Evento de Destino “Hora Extra Diurna”. O período ou dia que for selecionado o sistema irá fazer a substituição Aqui você irá informar o motivo no qual você está realizando esta ação e após clique em Substituir Evento.",
              "alt": "Página 83 do guia Como usar o Nexti Time? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-time-guia-pratico-nexti-time-84.jpg",
              "legenda": "Página 84 de 84. Obrigado! nexti.com",
              "alt": "Página 84 do guia Como usar o Nexti Time? (Guia prático)"
            }
          ]
        }
      ],
      "fonteTelas": "Guia Prático Nexti Time",
      "atencao": [],
      "campos": [],
      "checklist": [],
      "faq": [],
      "materiais": [
        {
          "titulo": "Guia Prático Nexti Time: Visão geral",
          "url": "materiais/nexti-time-guia-pratico-nexti-time.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": [
        "ori-0049",
        "ori-0050",
        "ori-0051",
        "ori-0052",
        "ori-0053"
      ]
    },
    {
      "id": "ori-0049",
      "slug": "nexti-time-perfil-de-apuracao-completo",
      "titulo": "Como configurar o perfil de apuração completo?",
      "modulo": "nexti-time",
      "submodulos": [
        "perfil-de-apuracao"
      ],
      "status": "publicado",
      "revisao": "2026-11-27",
      "resumo": "Guia Prático Nexti Time, apresentado página a página (73 páginas), como no material original.",
      "palavrasChave": [
        "nexti time",
        "perfil de apuração",
        "configuração",
        "ponto",
        "horas trabalhadas",
        "jornada"
      ],
      "finalidade": "",
      "preparacao": [],
      "resumoProcedimento": [],
      "passos": [],
      "telas": [
        {
          "aba": "Perfil de apuração",
          "imagens": [
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-1.jpg",
              "legenda": "Página 1 de 73. Guia Prático Nexti Time",
              "alt": "Página 1 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-2.jpg",
              "legenda": "Página 2 de 73. MENU Nexti Time O que é? Pontos Positivos Como Conﬁgurar?",
              "alt": "Página 2 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-3.jpg",
              "legenda": "Página 3 de 73. MENU O que é Nexti Time? É um módulo que pode-se realizar cálculo de horas trabalhadas a partir das marcações do cartão ponto, integrando com o seu sistema de folha! Hora Extra ou Banco de Horas? Na Nexti você pode calcular os dois, tudo em um só lugar!",
              "alt": "Página 3 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-4.jpg",
              "legenda": "Página 4 de 73. MENU Pontos Positivos Integra com Softwares de Folha de Pagamento Controle de Banco de Horas Cálculo de Horas Trabalhadas Relatórios Simpliﬁcados",
              "alt": "Página 4 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-5.jpg",
              "legenda": "Página 5 de 73. MENU Nexti Time O Nexti Time é dividido em 4 partes; Perﬁl de Apuração - Responsável por toda conﬁguração dos eventos da folha de pagamento Período de Apuração - Responsável pela criação dos períodos Lançamento Manual - Possibilita a inserção de Crédito ou Débito para um determinado colaborador Gestão de Apuração - Possibilidade de substituição de eventos Crédito para Hora Extra ou visse e versa.",
              "alt": "Página 5 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-6.jpg",
              "legenda": "Página 6 de 73. MENU Perﬁl de Apuração Todos os colaboradores cadastrados na plataforma serão vinculados a este perﬁl, de forma automática e obrigatória. Mesmo com o Perﬁl Global cadastrado, podemos criar um perﬁl de exceção para que em determinado posto haja um cálculo diferenciado.",
              "alt": "Página 6 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-7.jpg",
              "legenda": "Página 7 de 73. Dados Gerais MENU Deﬁnir data início e ﬁm da vigência. Obs: Não é obrigatório informar a data ﬁm Deﬁnir nome do perﬁl de apuração Parametrizar início da semana, irá inﬂuenciar diretamente no DSR Realizar o rateio das horas do colaborador, ou seja, vincular ao \"posto\" que ele iniciou e ﬁnalizou o plantão no dia.",
              "alt": "Página 7 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-8.jpg",
              "legenda": "Página 8 de 73. Dados Gerais MENU Quando habilitado esta ﬂag a apuração irá diferenciar os dias trabalhados em feriado e também dois novos campos irão aparecer. Conseguimos conﬁgurar se queremos considerar o feriado até o ﬁm da jornada, ou seja, colaboradores que iniciam em um dia e terminam no outro. As horas de intrajornada serão reduzidas das horas extras quando em feriado. Exemplo - Reduz o valor de intrajornada das horas extra geradas.",
              "alt": "Página 8 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-9.jpg",
              "legenda": "Página 9 de 73. MENU Dados Gerais Caso o colaborador inicie o plantão em um Sábado e o feriado seja no Domingo, sem a ﬂag o colaborador irá receber o feriado após 00:00 e com a ﬂag ativa irá desconsiderar.",
              "alt": "Página 9 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-10.jpg",
              "legenda": "Página 10 de 73. MENU Dados Gerais A forma de cálculo será alterada para o tipo ﬂexível, englobando todos os colaboradores vinculados ao perﬁl considerando apenas a Carga Horária Diária na apuração.",
              "alt": "Página 10 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-11.jpg",
              "legenda": "Página 11 de 73. MENU Dados Gerais Com a ﬂag ativa irá considerar a Carga Diária sem intervalo na apuração ignorando o intervalo realizado.",
              "alt": "Página 11 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-12.jpg",
              "legenda": "Página 12 de 73. Dados Gerais MENU Em casos de colaborador possuir uma ausência justiﬁcada e seja realizado hora extra, irá descontar as horas da ausência. (Flexível, Intermitente e Horista).",
              "alt": "Página 12 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-13.jpg",
              "legenda": "Página 13 de 73. MENU Dados Gerais Quando habilitado desconsidera a tolerância cadastrada no sistema.",
              "alt": "Página 13 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-14.jpg",
              "legenda": "Página 14 de 73. MENU Dados Gerais Regra criada para gerar um relatório especíﬁco e apresentar a quantidade de dias trabalhados.",
              "alt": "Página 14 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-15.jpg",
              "legenda": "Página 15 de 73. MENU Dados Gerais Quando ativa os dias de folga vão gerar o evento de folga compensada.",
              "alt": "Página 15 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-16.jpg",
              "legenda": "Página 16 de 73. Dados Gerais MENU Por padrão do sistema a apuração é feita com base nas marcações pares, ou seja, as marcações que estão tratadas para que seja feita a apuração. E com a ﬂag ativa possibilita realizar a apuração com marcações ímpares, você irá deﬁnir se quer desconsiderar marcação Inicial ou Final e assim realizando a apuração de um período. Exemplo Colaborador possui marcação às 08:00-12:00/13:00 não possuindo a saída as 18:00, se for selecionado para desconsiderar marcação “Final” ele irá apurar somente os dois primeiros registros 08:00-12:00 e assim gerando possíveis descontos de meio perío",
              "alt": "Página 16 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-17.jpg",
              "legenda": "Página 17 de 73. MENU Dados Gerais Controlar um possível atraso diferenciado onde não há necessidade de descontar do colaborador, podendo ser parametrizado para que seja descontado também.",
              "alt": "Página 17 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-18.jpg",
              "legenda": "Página 18 de 73. MENU Dados Gerais Será aberto um novo campo onde deverá ser preenchido as horas necessárias de descanso para que não seja gerado a interjornada.",
              "alt": "Página 18 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-19.jpg",
              "legenda": "Página 19 de 73. Dados Gerais MENU Aqui podemos deﬁnir o horário mínimo trabalhado que será gerado o evento de intrajornada.",
              "alt": "Página 19 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-20.jpg",
              "legenda": "Página 20 de 73. MENU Dados Gerais Irá transformar o evento de desconto quando há marcação ímpar para “Evento Marcação Ímpar\", ou seja, uma forma de controle que também pode ser parametrizado para desconto.",
              "alt": "Página 20 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-21.jpg",
              "legenda": "Página 21 de 73. MENU Dados Gerais Quando é feito o cadastro na escala no campo Carga Horária Diária e ativamos esta ﬂag, mesmo que trabalhado um período menor, o sistema irá considerar o que está cadastrado na Carga Horária Diária na escala.",
              "alt": "Página 21 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-22.jpg",
              "legenda": "Página 22 de 73. MENU Dados Gerais Em caso de banco de horas onde o colaborador não possui registro de marcação ele irá converter o Débito de Banco em Falta e assim não descontado do saldo de Banco de Horas, descontado a Falta diretamente na folha.",
              "alt": "Página 22 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-23.jpg",
              "legenda": "Página 23 de 73. Dados Gerais MENU Quando for lançada uma \"Ausência\" em um dia de folga e a flag estiver ativa, será considerado os eventos que foram lançados mesmo que seja dia de folga.",
              "alt": "Página 23 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-24.jpg",
              "legenda": "Página 24 de 73. Horas Noturnas MENU Ativar a regra de Adicional Noturno.",
              "alt": "Página 24 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-25.jpg",
              "legenda": "Página 25 de 73. MENU Horas Noturnas Ativar a regra de Horas Noturnas Reduzidas.",
              "alt": "Página 25 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-26.jpg",
              "legenda": "Página 26 de 73. MENU Horas Noturnas Quando ativa contabiliza o intervalo como Adicional Noturno, por regra o adicional noturno paga apenas as horas trabalhadas, porém existem empresas que pagam o Intervalo também como Adicional Noturno, irá depender de empresa para empresa.",
              "alt": "Página 26 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-27.jpg",
              "legenda": "Página 27 de 73. MENU Horas Noturnas Quando realizado hora extra e a ﬂag estiver ativa, não será calculado Adicional Noturno nas horas extras.",
              "alt": "Página 27 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-28.jpg",
              "legenda": "Página 28 de 73. Horas Noturnas MENU Diferenciar o intervalo de Diurno ou Noturno.",
              "alt": "Página 28 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-29.jpg",
              "legenda": "Página 29 de 73. MENU Horas Noturnas Quando ativa a ﬂag, além das Horas Noturnas Reduzidas, será acrescentado o valor do Adicional Noturno mas horas.",
              "alt": "Página 29 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-30.jpg",
              "legenda": "Página 30 de 73. MENU Horas Noturnas Exclusivo para registros que forem realizados em Horas Regulares Noturnas, irá desconsiderar a tolerância do sistema.",
              "alt": "Página 30 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-31.jpg",
              "legenda": "Página 31 de 73. Horas Noturnas MENU Deﬁnir o Início e Final do Adicional Noturno. Exemplo Início do Adicional Noturno - 22:00 Final do Adicional Noturno - 05:00",
              "alt": "Página 31 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-32.jpg",
              "legenda": "Página 32 de 73. Horas Noturnas MENU Será desconsiderado o horário ﬁnal que foi cadastrado em \"Diferenciar Horas Noturnas\" e irá considerar horas noturnas até o ﬁm da jornada do colaborador.",
              "alt": "Página 32 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-33.jpg",
              "legenda": "Página 33 de 73. Horas Noturnas MENU Deﬁnir a quantidade de horas que será preciso trabalhar para que seja gerado Intrajornada Noturna. Exemplo 11:00 O sistema só irá considerar Intrajornada Noturna após 11 horas trabalhadas.",
              "alt": "Página 33 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-34.jpg",
              "legenda": "Página 34 de 73. Banco de Horas MENU Os dias trabalhados no Feriado serão creditados como Banco de Horas.",
              "alt": "Página 34 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-35.jpg",
              "legenda": "Página 35 de 73. MENU Banco de Horas Você poderá selecionar uma ausência que será convertida a um evento de apuração. Exemplo Foi feita a parametrização para que sempre que lançado uma Ausência de Falta que converta em Débito Falta Diurna e assim irá contabilizar no banco de horas.",
              "alt": "Página 35 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-36.jpg",
              "legenda": "Página 36 de 73. MENU Banco de Horas Exemplo Parametrizado para os dias da semana determinando que o cálculo de apuração de banco de horas aos Sábados seja de 50%, Domingo e Feriado 100%. Possibilita parametrizar o percentual de Crédito de Banco, por dia da semana e aplicar percentuais diferentes.",
              "alt": "Página 36 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-37.jpg",
              "legenda": "Página 37 de 73. Banco de Horas MENU A intrajornada será desconsiderada e irá virar banco de horas.",
              "alt": "Página 37 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-38.jpg",
              "legenda": "Página 38 de 73. Banco de Horas MENU Parametrizar a tolerância diária para registro de ponto do banco de horas.",
              "alt": "Página 38 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-39.jpg",
              "legenda": "Página 39 de 73. DSR MENU Quando trabalhar em horário do tipo \"DSR\", serão gerados eventos diferenciados onde possibilitará uma exportação com código de evento diferente.",
              "alt": "Página 39 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-40.jpg",
              "legenda": "Página 40 de 73. DSR MENU Será descontado o DSR em caso de falta.",
              "alt": "Página 40 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-41.jpg",
              "legenda": "Página 41 de 73. DSR MENU Quando o colaborador possuir uma Ausência Parcial irá realizar o desconto do DSR. Aqui será possível parametrizar a partir de quantas horas deverá ser descontado o DSR e qual formato, semanal ou mensal.",
              "alt": "Página 41 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-42.jpg",
              "legenda": "Página 42 de 73. DSR MENU Quando o colaborador possuir uma ausência justiﬁcada lançada, será descontado o DSR.",
              "alt": "Página 42 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-43.jpg",
              "legenda": "Página 43 de 73. DSR MENU Ativa a regra para descontar o DSR em feriados.",
              "alt": "Página 43 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-44.jpg",
              "legenda": "Página 44 de 73. DSR MENU Sempre que um colaborador vinculado a este perﬁl de apuração trabalhar em horário do tipo \"DSR\" ou \"FOLGA\", será gerado intrajornada desde que realize a quantidade mínima de horas trabalhadas.",
              "alt": "Página 44 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-45.jpg",
              "legenda": "Página 45 de 73. MENU Hora Extra Código do Evento do sistema ERP. Hora Extra por via de regra é sempre em \"Horas\", o \"Dias\" é utilizado geralmente para desconto de DSR e os demais eventos em \"Horas\".",
              "alt": "Página 45 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-46.jpg",
              "legenda": "Página 46 de 73. Hora Extra MENU Ativa a regra para diferenciar os eventos de Intrajornada. Desconsidera a tolerância cadastrada no sistema para a intrajornada.",
              "alt": "Página 46 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-47.jpg",
              "legenda": "Página 47 de 73. MENU Hora Extra Os eventos são gerados com o nome de FT nos dias de folga ao invés de Hora Extra.",
              "alt": "Página 47 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-48.jpg",
              "legenda": "Página 48 de 73. MENU Hora Extra Quando o colaborador trabalhar 8 horas, sem a ﬂag, o sistema irá contabilizar as 8 horas, após ativar a ﬂag, será contabilizado como 7 horas trabalhadas e 1 hora de intrajornada.",
              "alt": "Página 48 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-49.jpg",
              "legenda": "Página 49 de 73. MENU Hora Extra Quando a folga do colaborador cai no domingo e porventura o mesmo trabalhe, poderá ser parametrizado para ser pago um valor diferente.",
              "alt": "Página 49 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-50.jpg",
              "legenda": "Página 50 de 73. Hora Extra MENU Irá gerar um evento de hora extra diferenciado para as horas em dias de folga no domingo.",
              "alt": "Página 50 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-51.jpg",
              "legenda": "Página 51 de 73. MENU Hora Extra Irá gerar um evento de hora extra diferenciado para as horas em dias de folga no sábado.",
              "alt": "Página 51 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-52.jpg",
              "legenda": "Página 52 de 73. MENU Hora Extra Caso colaborador realize um período menor de intervalo, com a ﬂag ativa será desmembrado o que é Intervalo da Intrajornada.",
              "alt": "Página 52 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-53.jpg",
              "legenda": "Página 53 de 73. MENU Hora Extra Quando ativa, ele separa as Horas Trabalhadas da Intrajornada.",
              "alt": "Página 53 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-54.jpg",
              "legenda": "Página 54 de 73. MENU Hora Extra Será gerado um evento de folga trabalhada com o valor proporcional de intervalo realizado. Exemplo Quando realizado o intervalo será gerado o evento de Folga Trabalhada.",
              "alt": "Página 54 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-55.jpg",
              "legenda": "Página 55 de 73. Hora Extra MENU Ativa a regra de diferenciar domingo trabalhando gerando um novo evento. Quando ativado irá considerar domingo trabalhado até o ﬁnal da jornada. Exemplo 12x36 inicia seu horário no Domingo às 18h e termina a jornada na Segunda às 06h.",
              "alt": "Página 55 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-56.jpg",
              "legenda": "Página 56 de 73. MENU Hora Extra Quando ativar o sistema irá separar as Horas Extras da Intrajornada.",
              "alt": "Página 56 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-57.jpg",
              "legenda": "Página 57 de 73. MENU Hora Extra Quando feito uma troca de horário em feriado tudo que ultrapassar o horário ﬁnal esperado será contabilizado como hora extra em feriado.",
              "alt": "Página 57 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-58.jpg",
              "legenda": "Página 58 de 73. Hora Extra MENU Quando ativa conseguimos parametrizar um código de evento para hora extra diferenciada em algum dia da semana.",
              "alt": "Página 58 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-59.jpg",
              "legenda": "Página 59 de 73. MENU Hora Extra Caso seja trabalhado em dia de DSR em horário noturno (iniciando em um dia e saindo no outro), será considerado o DSR até o ﬁnal da jornada.",
              "alt": "Página 59 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-60.jpg",
              "legenda": "Página 60 de 73. Hora Extra MENU Diária, Semanal Mensal. Possibilidade de parametrizar a quantidade de horas a serem pagas por dia, semana ou no mês. Quando habilitada irá disponibilizar dois novos campos para parametrização.",
              "alt": "Página 60 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-61.jpg",
              "legenda": "Página 61 de 73. MENU Hora Extra Parametrizar quantidade de horas mínimas que serão necessárias para adicionar a intrajornada.",
              "alt": "Página 61 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-62.jpg",
              "legenda": "Página 62 de 73. Hora Extra MENU Quando há necessidade de pagar a FT com valores diferenciados. Aqui faço a divisão do dia em percentual, por exemplo, eu posso informar 50% ou outro valor em “Percentual” (que é o equivalente a metade do dia) e em evento FOPAG código no qual equivale este valor para pagamento.",
              "alt": "Página 62 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-63.jpg",
              "legenda": "Página 63 de 73. MENU Exportação FOPAG Informação para vínculo com integração entre ERP.",
              "alt": "Página 63 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-64.jpg",
              "legenda": "Página 64 de 73. Exportação FOPAG MENU Se o formato que é utilizado no sistema ERP é Sexagesimal ou Centesimal.",
              "alt": "Página 64 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-65.jpg",
              "legenda": "Página 65 de 73. MENU Exportação FOPAG Layout da folha de pagamento do sistema ERP, já possuímos alguns cadastros no sistema.",
              "alt": "Página 65 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-66.jpg",
              "legenda": "Página 66 de 73. MENU Exportação FOPAG Se será dia, semanal ou mensal.",
              "alt": "Página 66 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-67.jpg",
              "legenda": "Página 67 de 73. MENU Exportação FOPAG Código do Evento do sistema ERP.",
              "alt": "Página 67 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-68.jpg",
              "legenda": "Página 68 de 73. MENU Ausência Justiﬁcada Código do Evento do sistema ERP. Selecionar o tipo de ausência no qual deseja cadastrar. Selecionar se será levado em Horas ou Dias, para o Dias deverá ser preenchido a quantidade de horas para considerar um dia.",
              "alt": "Página 68 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-69.jpg",
              "legenda": "Página 69 de 73. Ausência MENU Neste campo podemos selecionar quais eventos desejamos cadastrar. E com base no evento cadastrado precisamos selecionar a qual situação de ausência pertence aquele evento.",
              "alt": "Página 69 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-70.jpg",
              "legenda": "Página 70 de 73. MENU Banco de Horas - Não Agrupar Utilizado para fazer a separação dos eventos de banco de horas.",
              "alt": "Página 70 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-71.jpg",
              "legenda": "Página 71 de 73. Horista MENU Podemos deﬁnir qual a carga horária será necessária para receber a intrajornada.",
              "alt": "Página 71 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-72.jpg",
              "legenda": "Página 72 de 73. MENU Horista Deﬁnir carga horária diária para pagamento da intrajornada. Exemplo 4 a 8 horas deverá ser pago o valor de 1 hora de Intrajornada.",
              "alt": "Página 72 do guia Como configurar o perfil de apuração completo?"
            },
            {
              "src": "assets/telas/nexti-time-perfil-de-apuracao-completo-73.jpg",
              "legenda": "Página 73 de 73. Obrigado! nexti.com",
              "alt": "Página 73 do guia Como configurar o perfil de apuração completo?"
            }
          ]
        }
      ],
      "fonteTelas": "Guia Prático Nexti Time",
      "atencao": [],
      "campos": [],
      "checklist": [],
      "faq": [],
      "materiais": [
        {
          "titulo": "Guia Prático Nexti Time: Perfil de apuração",
          "url": "materiais/nexti-time-perfil-de-apuracao-completo.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": [
        "ori-0048",
        "ori-0050",
        "ori-0051",
        "ori-0052",
        "ori-0053"
      ]
    },
    {
      "id": "ori-0050",
      "slug": "nexti-time-adicional-noturno-banco-de-horas-dsr",
      "titulo": "Como configurar adicional noturno, banco de horas e DSR?",
      "modulo": "nexti-time",
      "submodulos": [
        "adicional-noturno-banco-de-horas-dsr"
      ],
      "status": "publicado",
      "revisao": "2026-11-27",
      "resumo": "Guia Prático Nexti Time, apresentado página a página (27 páginas), como no material original.",
      "palavrasChave": [
        "nexti time",
        "adicional noturno",
        "banco de horas",
        "dsr",
        "hora noturna",
        "compensação de horas"
      ],
      "finalidade": "",
      "preparacao": [],
      "resumoProcedimento": [],
      "passos": [],
      "telas": [
        {
          "aba": "Adicional noturno, banco de horas e DSR",
          "imagens": [
            {
              "src": "assets/telas/nexti-time-adicional-noturno-banco-de-horas-dsr-1.jpg",
              "legenda": "Página 1 de 27. Guia Prático Nexti Time",
              "alt": "Página 1 do guia Como configurar adicional noturno, banco de horas e DSR?"
            },
            {
              "src": "assets/telas/nexti-time-adicional-noturno-banco-de-horas-dsr-2.jpg",
              "legenda": "Página 2 de 27. MENU Nexti Time O que é? Pontos Positivos Como Conﬁgurar?",
              "alt": "Página 2 do guia Como configurar adicional noturno, banco de horas e DSR?"
            },
            {
              "src": "assets/telas/nexti-time-adicional-noturno-banco-de-horas-dsr-3.jpg",
              "legenda": "Página 3 de 27. MENU O que é Nexti Time? É um módulo que pode-se realizar cálculo de horas trabalhadas a partir das marcações do cartão ponto, integrando com o seu sistema de folha! Hora Extra ou Banco de Horas? Na Nexti você pode calcular os dois, tudo em um só lugar!",
              "alt": "Página 3 do guia Como configurar adicional noturno, banco de horas e DSR?"
            },
            {
              "src": "assets/telas/nexti-time-adicional-noturno-banco-de-horas-dsr-4.jpg",
              "legenda": "Página 4 de 27. MENU Pontos Positivos Integra com Softwares de Folha de Pagamento Controle de Banco de Horas Cálculo de Horas Trabalhadas Relatórios Simpliﬁcados",
              "alt": "Página 4 do guia Como configurar adicional noturno, banco de horas e DSR?"
            },
            {
              "src": "assets/telas/nexti-time-adicional-noturno-banco-de-horas-dsr-5.jpg",
              "legenda": "Página 5 de 27. MENU Nexti Time O Nexti Time é dividido em 4 partes; Perﬁl de Apuração - Responsável por toda conﬁguração dos eventos da folha de pagamento Período de Apuração - Responsável pela criação dos períodos Lançamento Manual - Possibilita a inserção de Crédito ou Débito para um determinado colaborador Gestão de Apuração - Possibilidade de substituição de eventos Crédito para Hora Extra ou visse e versa.",
              "alt": "Página 5 do guia Como configurar adicional noturno, banco de horas e DSR?"
            },
            {
              "src": "assets/telas/nexti-time-adicional-noturno-banco-de-horas-dsr-6.jpg",
              "legenda": "Página 6 de 27. Horas Noturnas MENU Ativar a regra de Adicional Noturno.",
              "alt": "Página 6 do guia Como configurar adicional noturno, banco de horas e DSR?"
            },
            {
              "src": "assets/telas/nexti-time-adicional-noturno-banco-de-horas-dsr-7.jpg",
              "legenda": "Página 7 de 27. MENU Horas Noturnas Ativar a regra de Horas Noturnas Reduzidas.",
              "alt": "Página 7 do guia Como configurar adicional noturno, banco de horas e DSR?"
            },
            {
              "src": "assets/telas/nexti-time-adicional-noturno-banco-de-horas-dsr-8.jpg",
              "legenda": "Página 8 de 27. MENU Horas Noturnas Quando ativa contabiliza o intervalo como Adicional Noturno, por regra o adicional noturno paga apenas as horas trabalhadas, porém existem empresas que pagam o Intervalo também como Adicional Noturno, irá depender de empresa para empresa.",
              "alt": "Página 8 do guia Como configurar adicional noturno, banco de horas e DSR?"
            },
            {
              "src": "assets/telas/nexti-time-adicional-noturno-banco-de-horas-dsr-9.jpg",
              "legenda": "Página 9 de 27. MENU Horas Noturnas Quando realizado hora extra e a ﬂag estiver ativa, não será calculado Adicional Noturno nas horas extras.",
              "alt": "Página 9 do guia Como configurar adicional noturno, banco de horas e DSR?"
            },
            {
              "src": "assets/telas/nexti-time-adicional-noturno-banco-de-horas-dsr-10.jpg",
              "legenda": "Página 10 de 27. Horas Noturnas MENU Diferenciar o intervalo de Diurno ou Noturno.",
              "alt": "Página 10 do guia Como configurar adicional noturno, banco de horas e DSR?"
            },
            {
              "src": "assets/telas/nexti-time-adicional-noturno-banco-de-horas-dsr-11.jpg",
              "legenda": "Página 11 de 27. MENU Horas Noturnas Quando ativa a ﬂag, além das Horas Noturnas Reduzidas, será acrescentado o valor do Adicional Noturno mas horas.",
              "alt": "Página 11 do guia Como configurar adicional noturno, banco de horas e DSR?"
            },
            {
              "src": "assets/telas/nexti-time-adicional-noturno-banco-de-horas-dsr-12.jpg",
              "legenda": "Página 12 de 27. MENU Horas Noturnas Exclusivo para registros que forem realizados em Horas Regulares Noturnas, irá desconsiderar a tolerância do sistema.",
              "alt": "Página 12 do guia Como configurar adicional noturno, banco de horas e DSR?"
            },
            {
              "src": "assets/telas/nexti-time-adicional-noturno-banco-de-horas-dsr-13.jpg",
              "legenda": "Página 13 de 27. Horas Noturnas MENU Deﬁnir o Início e Final do Adicional Noturno. Exemplo Início do Adicional Noturno - 22:00 Final do Adicional Noturno - 05:00",
              "alt": "Página 13 do guia Como configurar adicional noturno, banco de horas e DSR?"
            },
            {
              "src": "assets/telas/nexti-time-adicional-noturno-banco-de-horas-dsr-14.jpg",
              "legenda": "Página 14 de 27. Horas Noturnas MENU Será desconsiderado o horário ﬁnal que foi cadastrado em \"Diferenciar Horas Noturnas\" e irá considerar horas noturnas até o ﬁm da jornada do colaborador.",
              "alt": "Página 14 do guia Como configurar adicional noturno, banco de horas e DSR?"
            },
            {
              "src": "assets/telas/nexti-time-adicional-noturno-banco-de-horas-dsr-15.jpg",
              "legenda": "Página 15 de 27. Horas Noturnas MENU Deﬁnir a quantidade de horas que será preciso trabalhar para que seja gerado Intrajornada Noturna. Exemplo 11:00 O sistema só irá considerar Intrajornada Noturna após 11 horas trabalhadas.",
              "alt": "Página 15 do guia Como configurar adicional noturno, banco de horas e DSR?"
            },
            {
              "src": "assets/telas/nexti-time-adicional-noturno-banco-de-horas-dsr-16.jpg",
              "legenda": "Página 16 de 27. Banco de Horas MENU Os dias trabalhados no Feriado serão creditados como Banco de Horas.",
              "alt": "Página 16 do guia Como configurar adicional noturno, banco de horas e DSR?"
            },
            {
              "src": "assets/telas/nexti-time-adicional-noturno-banco-de-horas-dsr-17.jpg",
              "legenda": "Página 17 de 27. MENU Banco de Horas Você poderá selecionar uma ausência que será convertida a um evento de apuração. Exemplo Foi feita a parametrização para que sempre que lançado uma Ausência de Falta que converta em Débito Falta Diurna e assim irá contabilizar no banco de horas.",
              "alt": "Página 17 do guia Como configurar adicional noturno, banco de horas e DSR?"
            },
            {
              "src": "assets/telas/nexti-time-adicional-noturno-banco-de-horas-dsr-18.jpg",
              "legenda": "Página 18 de 27. MENU Banco de Horas Exemplo Parametrizado para os dias da semana determinando que o cálculo de apuração de banco de horas aos Sábados seja de 50%, Domingo e Feriado 100%. Possibilita parametrizar o percentual de Crédito de Banco, por dia da semana e aplicar percentuais diferentes.",
              "alt": "Página 18 do guia Como configurar adicional noturno, banco de horas e DSR?"
            },
            {
              "src": "assets/telas/nexti-time-adicional-noturno-banco-de-horas-dsr-19.jpg",
              "legenda": "Página 19 de 27. Banco de Horas MENU A intrajornada será desconsiderada e irá virar banco de horas.",
              "alt": "Página 19 do guia Como configurar adicional noturno, banco de horas e DSR?"
            },
            {
              "src": "assets/telas/nexti-time-adicional-noturno-banco-de-horas-dsr-20.jpg",
              "legenda": "Página 20 de 27. Banco de Horas MENU Parametrizar a tolerância diária para registro de ponto do banco de horas.",
              "alt": "Página 20 do guia Como configurar adicional noturno, banco de horas e DSR?"
            },
            {
              "src": "assets/telas/nexti-time-adicional-noturno-banco-de-horas-dsr-21.jpg",
              "legenda": "Página 21 de 27. DSR MENU Quando trabalhar em horário do tipo \"DSR\", serão gerados eventos diferenciados onde possibilitará uma exportação com código de evento diferente.",
              "alt": "Página 21 do guia Como configurar adicional noturno, banco de horas e DSR?"
            },
            {
              "src": "assets/telas/nexti-time-adicional-noturno-banco-de-horas-dsr-22.jpg",
              "legenda": "Página 22 de 27. DSR MENU Será descontado o DSR em caso de falta.",
              "alt": "Página 22 do guia Como configurar adicional noturno, banco de horas e DSR?"
            },
            {
              "src": "assets/telas/nexti-time-adicional-noturno-banco-de-horas-dsr-23.jpg",
              "legenda": "Página 23 de 27. DSR MENU Quando o colaborador possuir uma Ausência Parcial irá realizar o desconto do DSR. Aqui será possível parametrizar a partir de quantas horas deverá ser descontado o DSR e qual formato, semanal ou mensal.",
              "alt": "Página 23 do guia Como configurar adicional noturno, banco de horas e DSR?"
            },
            {
              "src": "assets/telas/nexti-time-adicional-noturno-banco-de-horas-dsr-24.jpg",
              "legenda": "Página 24 de 27. DSR MENU Quando o colaborador possuir uma ausência justiﬁcada lançada, será descontado o DSR.",
              "alt": "Página 24 do guia Como configurar adicional noturno, banco de horas e DSR?"
            },
            {
              "src": "assets/telas/nexti-time-adicional-noturno-banco-de-horas-dsr-25.jpg",
              "legenda": "Página 25 de 27. DSR MENU Ativa a regra para descontar o DSR em feriados.",
              "alt": "Página 25 do guia Como configurar adicional noturno, banco de horas e DSR?"
            },
            {
              "src": "assets/telas/nexti-time-adicional-noturno-banco-de-horas-dsr-26.jpg",
              "legenda": "Página 26 de 27. DSR MENU Sempre que um colaborador vinculado a este perﬁl de apuração trabalhar em horário do tipo \"DSR\" ou \"FOLGA\", será gerado intrajornada desde que realize a quantidade mínima de horas trabalhadas.",
              "alt": "Página 26 do guia Como configurar adicional noturno, banco de horas e DSR?"
            },
            {
              "src": "assets/telas/nexti-time-adicional-noturno-banco-de-horas-dsr-27.jpg",
              "legenda": "Página 27 de 27. Obrigado! nexti.com",
              "alt": "Página 27 do guia Como configurar adicional noturno, banco de horas e DSR?"
            }
          ]
        }
      ],
      "fonteTelas": "Guia Prático Nexti Time",
      "atencao": [],
      "campos": [],
      "checklist": [],
      "faq": [],
      "materiais": [
        {
          "titulo": "Guia Prático Nexti Time: Adicional noturno, banco de horas e DSR",
          "url": "materiais/nexti-time-adicional-noturno-banco-de-horas-dsr.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": [
        "ori-0048",
        "ori-0049",
        "ori-0051",
        "ori-0052",
        "ori-0053"
      ]
    },
    {
      "id": "ori-0051",
      "slug": "nexti-time-hora-extra-exportacao-fopag",
      "titulo": "Como configurar hora extra e exportação Fopag?",
      "modulo": "nexti-time",
      "submodulos": [
        "hora-extra-exportacao-fopag"
      ],
      "status": "publicado",
      "revisao": "2026-11-27",
      "resumo": "Guia Prático Nexti Time, apresentado página a página (29 páginas), como no material original.",
      "palavrasChave": [
        "nexti time",
        "hora extra",
        "fopag",
        "folha",
        "exportação",
        "horas extras",
        "folha de pagamento"
      ],
      "finalidade": "",
      "preparacao": [],
      "resumoProcedimento": [],
      "passos": [],
      "telas": [
        {
          "aba": "Hora extra e exportação Fopag",
          "imagens": [
            {
              "src": "assets/telas/nexti-time-hora-extra-exportacao-fopag-1.jpg",
              "legenda": "Página 1 de 29. Guia Prático Nexti Time",
              "alt": "Página 1 do guia Como configurar hora extra e exportação Fopag?"
            },
            {
              "src": "assets/telas/nexti-time-hora-extra-exportacao-fopag-2.jpg",
              "legenda": "Página 2 de 29. MENU Nexti Time O que é? Pontos Positivos Como Conﬁgurar?",
              "alt": "Página 2 do guia Como configurar hora extra e exportação Fopag?"
            },
            {
              "src": "assets/telas/nexti-time-hora-extra-exportacao-fopag-3.jpg",
              "legenda": "Página 3 de 29. MENU O que é Nexti Time? É um módulo que pode-se realizar cálculo de horas trabalhadas a partir das marcações do cartão ponto, integrando com o seu sistema de folha! Hora Extra ou Banco de Horas? Na Nexti você pode calcular os dois, tudo em um só lugar!",
              "alt": "Página 3 do guia Como configurar hora extra e exportação Fopag?"
            },
            {
              "src": "assets/telas/nexti-time-hora-extra-exportacao-fopag-4.jpg",
              "legenda": "Página 4 de 29. MENU Pontos Positivos Integra com Softwares de Folha de Pagamento Controle de Banco de Horas Cálculo de Horas Trabalhadas Relatórios Simpliﬁcados",
              "alt": "Página 4 do guia Como configurar hora extra e exportação Fopag?"
            },
            {
              "src": "assets/telas/nexti-time-hora-extra-exportacao-fopag-5.jpg",
              "legenda": "Página 5 de 29. MENU Nexti Time O Nexti Time é dividido em 4 partes; Perﬁl de Apuração - Responsável por toda conﬁguração dos eventos da folha de pagamento Período de Apuração - Responsável pela criação dos períodos Lançamento Manual - Possibilita a inserção de Crédito ou Débito para um determinado colaborador Gestão de Apuração - Possibilidade de substituição de eventos Crédito para Hora Extra ou visse e versa.",
              "alt": "Página 5 do guia Como configurar hora extra e exportação Fopag?"
            },
            {
              "src": "assets/telas/nexti-time-hora-extra-exportacao-fopag-6.jpg",
              "legenda": "Página 6 de 29. MENU Hora Extra Código do Evento do sistema ERP. Hora Extra por via de regra é sempre em \"Horas\", o \"Dias\" é utilizado geralmente para desconto de DSR e os demais eventos em \"Horas\".",
              "alt": "Página 6 do guia Como configurar hora extra e exportação Fopag?"
            },
            {
              "src": "assets/telas/nexti-time-hora-extra-exportacao-fopag-7.jpg",
              "legenda": "Página 7 de 29. Hora Extra MENU Ativa a regra para diferenciar os eventos de Intrajornada. Desconsidera a tolerância cadastrada no sistema para a intrajornada.",
              "alt": "Página 7 do guia Como configurar hora extra e exportação Fopag?"
            },
            {
              "src": "assets/telas/nexti-time-hora-extra-exportacao-fopag-8.jpg",
              "legenda": "Página 8 de 29. MENU Hora Extra Os eventos são gerados com o nome de FT nos dias de folga ao invés de Hora Extra.",
              "alt": "Página 8 do guia Como configurar hora extra e exportação Fopag?"
            },
            {
              "src": "assets/telas/nexti-time-hora-extra-exportacao-fopag-9.jpg",
              "legenda": "Página 9 de 29. MENU Hora Extra Quando o colaborador trabalhar 8 horas, sem a ﬂag, o sistema irá contabilizar as 8 horas, após ativar a ﬂag, será contabilizado como 7 horas trabalhadas e 1 hora de intrajornada.",
              "alt": "Página 9 do guia Como configurar hora extra e exportação Fopag?"
            },
            {
              "src": "assets/telas/nexti-time-hora-extra-exportacao-fopag-10.jpg",
              "legenda": "Página 10 de 29. MENU Hora Extra Quando a folga do colaborador cai no domingo e porventura o mesmo trabalhe, poderá ser parametrizado para ser pago um valor diferente.",
              "alt": "Página 10 do guia Como configurar hora extra e exportação Fopag?"
            },
            {
              "src": "assets/telas/nexti-time-hora-extra-exportacao-fopag-11.jpg",
              "legenda": "Página 11 de 29. Hora Extra MENU Irá gerar um evento de hora extra diferenciado para as horas em dias de folga no domingo.",
              "alt": "Página 11 do guia Como configurar hora extra e exportação Fopag?"
            },
            {
              "src": "assets/telas/nexti-time-hora-extra-exportacao-fopag-12.jpg",
              "legenda": "Página 12 de 29. MENU Hora Extra Irá gerar um evento de hora extra diferenciado para as horas em dias de folga no sábado.",
              "alt": "Página 12 do guia Como configurar hora extra e exportação Fopag?"
            },
            {
              "src": "assets/telas/nexti-time-hora-extra-exportacao-fopag-13.jpg",
              "legenda": "Página 13 de 29. MENU Hora Extra Caso colaborador realize um período menor de intervalo, com a ﬂag ativa será desmembrado o que é Intervalo da Intrajornada.",
              "alt": "Página 13 do guia Como configurar hora extra e exportação Fopag?"
            },
            {
              "src": "assets/telas/nexti-time-hora-extra-exportacao-fopag-14.jpg",
              "legenda": "Página 14 de 29. MENU Hora Extra Quando ativa, ele separa as Horas Trabalhadas da Intrajornada.",
              "alt": "Página 14 do guia Como configurar hora extra e exportação Fopag?"
            },
            {
              "src": "assets/telas/nexti-time-hora-extra-exportacao-fopag-15.jpg",
              "legenda": "Página 15 de 29. MENU Hora Extra Será gerado um evento de folga trabalhada com o valor proporcional de intervalo realizado. Exemplo Quando realizado o intervalo será gerado o evento de Folga Trabalhada.",
              "alt": "Página 15 do guia Como configurar hora extra e exportação Fopag?"
            },
            {
              "src": "assets/telas/nexti-time-hora-extra-exportacao-fopag-16.jpg",
              "legenda": "Página 16 de 29. Hora Extra MENU Ativa a regra de diferenciar domingo trabalhando gerando um novo evento. Quando ativado irá considerar domingo trabalhado até o ﬁnal da jornada. Exemplo 12x36 inicia seu horário no Domingo às 18h e termina a jornada na Segunda às 06h.",
              "alt": "Página 16 do guia Como configurar hora extra e exportação Fopag?"
            },
            {
              "src": "assets/telas/nexti-time-hora-extra-exportacao-fopag-17.jpg",
              "legenda": "Página 17 de 29. MENU Hora Extra Quando ativar o sistema irá separar as Horas Extras da Intrajornada.",
              "alt": "Página 17 do guia Como configurar hora extra e exportação Fopag?"
            },
            {
              "src": "assets/telas/nexti-time-hora-extra-exportacao-fopag-18.jpg",
              "legenda": "Página 18 de 29. MENU Hora Extra Quando feito uma troca de horário em feriado tudo que ultrapassar o horário ﬁnal esperado será contabilizado como hora extra em feriado.",
              "alt": "Página 18 do guia Como configurar hora extra e exportação Fopag?"
            },
            {
              "src": "assets/telas/nexti-time-hora-extra-exportacao-fopag-19.jpg",
              "legenda": "Página 19 de 29. Hora Extra MENU Quando ativa conseguimos parametrizar um código de evento para hora extra diferenciada em algum dia da semana.",
              "alt": "Página 19 do guia Como configurar hora extra e exportação Fopag?"
            },
            {
              "src": "assets/telas/nexti-time-hora-extra-exportacao-fopag-20.jpg",
              "legenda": "Página 20 de 29. MENU Hora Extra Caso seja trabalhado em dia de DSR em horário noturno (iniciando em um dia e saindo no outro), será considerado o DSR até o ﬁnal da jornada.",
              "alt": "Página 20 do guia Como configurar hora extra e exportação Fopag?"
            },
            {
              "src": "assets/telas/nexti-time-hora-extra-exportacao-fopag-21.jpg",
              "legenda": "Página 21 de 29. Hora Extra MENU Diária, Semanal Mensal. Possibilidade de parametrizar a quantidade de horas a serem pagas por dia, semana ou no mês. Quando habilitada irá disponibilizar dois novos campos para parametrização.",
              "alt": "Página 21 do guia Como configurar hora extra e exportação Fopag?"
            },
            {
              "src": "assets/telas/nexti-time-hora-extra-exportacao-fopag-22.jpg",
              "legenda": "Página 22 de 29. MENU Hora Extra Parametrizar quantidade de horas mínimas que serão necessárias para adicionar a intrajornada.",
              "alt": "Página 22 do guia Como configurar hora extra e exportação Fopag?"
            },
            {
              "src": "assets/telas/nexti-time-hora-extra-exportacao-fopag-23.jpg",
              "legenda": "Página 23 de 29. Hora Extra MENU Quando há necessidade de pagar a FT com valores diferenciados. Aqui faço a divisão do dia em percentual, por exemplo, eu posso informar 50% ou outro valor em “Percentual” (que é o equivalente a metade do dia) e em evento FOPAG código no qual equivale este valor para pagamento.",
              "alt": "Página 23 do guia Como configurar hora extra e exportação Fopag?"
            },
            {
              "src": "assets/telas/nexti-time-hora-extra-exportacao-fopag-24.jpg",
              "legenda": "Página 24 de 29. MENU Exportação FOPAG Informação para vínculo com integração entre ERP.",
              "alt": "Página 24 do guia Como configurar hora extra e exportação Fopag?"
            },
            {
              "src": "assets/telas/nexti-time-hora-extra-exportacao-fopag-25.jpg",
              "legenda": "Página 25 de 29. Exportação FOPAG MENU Se o formato que é utilizado no sistema ERP é Sexagesimal ou Centesimal.",
              "alt": "Página 25 do guia Como configurar hora extra e exportação Fopag?"
            },
            {
              "src": "assets/telas/nexti-time-hora-extra-exportacao-fopag-26.jpg",
              "legenda": "Página 26 de 29. MENU Exportação FOPAG Layout da folha de pagamento do sistema ERP, já possuímos alguns cadastros no sistema.",
              "alt": "Página 26 do guia Como configurar hora extra e exportação Fopag?"
            },
            {
              "src": "assets/telas/nexti-time-hora-extra-exportacao-fopag-27.jpg",
              "legenda": "Página 27 de 29. MENU Exportação FOPAG Se será dia, semanal ou mensal.",
              "alt": "Página 27 do guia Como configurar hora extra e exportação Fopag?"
            },
            {
              "src": "assets/telas/nexti-time-hora-extra-exportacao-fopag-28.jpg",
              "legenda": "Página 28 de 29. MENU Exportação FOPAG Código do Evento do sistema ERP.",
              "alt": "Página 28 do guia Como configurar hora extra e exportação Fopag?"
            },
            {
              "src": "assets/telas/nexti-time-hora-extra-exportacao-fopag-29.jpg",
              "legenda": "Página 29 de 29. Obrigado! nexti.com",
              "alt": "Página 29 do guia Como configurar hora extra e exportação Fopag?"
            }
          ]
        }
      ],
      "fonteTelas": "Guia Prático Nexti Time",
      "atencao": [],
      "campos": [],
      "checklist": [],
      "faq": [],
      "materiais": [
        {
          "titulo": "Guia Prático Nexti Time: Hora extra e exportação Fopag",
          "url": "materiais/nexti-time-hora-extra-exportacao-fopag.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": [
        "ori-0048",
        "ori-0049",
        "ori-0050",
        "ori-0052",
        "ori-0053"
      ]
    },
    {
      "id": "ori-0052",
      "slug": "nexti-time-ausencias-e-horistas",
      "titulo": "Como configurar ausências e horistas na apuração?",
      "modulo": "nexti-time",
      "submodulos": [
        "ausencias-e-horistas"
      ],
      "status": "publicado",
      "revisao": "2026-11-27",
      "resumo": "Guia Prático Nexti Time, apresentado página a página (11 páginas), como no material original.",
      "palavrasChave": [
        "nexti time",
        "ausência",
        "horista",
        "falta",
        "atestado"
      ],
      "finalidade": "",
      "preparacao": [],
      "resumoProcedimento": [],
      "passos": [],
      "telas": [
        {
          "aba": "Ausências e horistas",
          "imagens": [
            {
              "src": "assets/telas/nexti-time-ausencias-e-horistas-1.jpg",
              "legenda": "Página 1 de 11. Guia Prático Nexti Time",
              "alt": "Página 1 do guia Como configurar ausências e horistas na apuração?"
            },
            {
              "src": "assets/telas/nexti-time-ausencias-e-horistas-2.jpg",
              "legenda": "Página 2 de 11. MENU Nexti Time O que é? Pontos Positivos Como Conﬁgurar?",
              "alt": "Página 2 do guia Como configurar ausências e horistas na apuração?"
            },
            {
              "src": "assets/telas/nexti-time-ausencias-e-horistas-3.jpg",
              "legenda": "Página 3 de 11. MENU O que é Nexti Time? É um módulo que pode-se realizar cálculo de horas trabalhadas a partir das marcações do cartão ponto, integrando com o seu sistema de folha! Hora Extra ou Banco de Horas? Na Nexti você pode calcular os dois, tudo em um só lugar!",
              "alt": "Página 3 do guia Como configurar ausências e horistas na apuração?"
            },
            {
              "src": "assets/telas/nexti-time-ausencias-e-horistas-4.jpg",
              "legenda": "Página 4 de 11. MENU Pontos Positivos Integra com Softwares de Folha de Pagamento Controle de Banco de Horas Cálculo de Horas Trabalhadas Relatórios Simpliﬁcados",
              "alt": "Página 4 do guia Como configurar ausências e horistas na apuração?"
            },
            {
              "src": "assets/telas/nexti-time-ausencias-e-horistas-5.jpg",
              "legenda": "Página 5 de 11. MENU Nexti Time O Nexti Time é dividido em 4 partes; Perﬁl de Apuração - Responsável por toda conﬁguração dos eventos da folha de pagamento Período de Apuração - Responsável pela criação dos períodos Lançamento Manual - Possibilita a inserção de Crédito ou Débito para um determinado colaborador Gestão de Apuração - Possibilidade de substituição de eventos Crédito para Hora Extra ou visse e versa.",
              "alt": "Página 5 do guia Como configurar ausências e horistas na apuração?"
            },
            {
              "src": "assets/telas/nexti-time-ausencias-e-horistas-6.jpg",
              "legenda": "Página 6 de 11. MENU Ausência Justiﬁcada Código do Evento do sistema ERP. Selecionar o tipo de ausência no qual deseja cadastrar. Selecionar se será levado em Horas ou Dias, para o Dias deverá ser preenchido a quantidade de horas para considerar um dia.",
              "alt": "Página 6 do guia Como configurar ausências e horistas na apuração?"
            },
            {
              "src": "assets/telas/nexti-time-ausencias-e-horistas-7.jpg",
              "legenda": "Página 7 de 11. Ausência MENU Neste campo podemos selecionar quais eventos desejamos cadastrar. E com base no evento cadastrado precisamos selecionar a qual situação de ausência pertence aquele evento.",
              "alt": "Página 7 do guia Como configurar ausências e horistas na apuração?"
            },
            {
              "src": "assets/telas/nexti-time-ausencias-e-horistas-8.jpg",
              "legenda": "Página 8 de 11. MENU Banco de Horas - Não Agrupar Utilizado para fazer a separação dos eventos de banco de horas.",
              "alt": "Página 8 do guia Como configurar ausências e horistas na apuração?"
            },
            {
              "src": "assets/telas/nexti-time-ausencias-e-horistas-9.jpg",
              "legenda": "Página 9 de 11. Horista MENU Podemos deﬁnir qual a carga horária será necessária para receber a intrajornada.",
              "alt": "Página 9 do guia Como configurar ausências e horistas na apuração?"
            },
            {
              "src": "assets/telas/nexti-time-ausencias-e-horistas-10.jpg",
              "legenda": "Página 10 de 11. MENU Horista Deﬁnir carga horária diária para pagamento da intrajornada. Exemplo 4 a 8 horas deverá ser pago o valor de 1 hora de Intrajornada.",
              "alt": "Página 10 do guia Como configurar ausências e horistas na apuração?"
            },
            {
              "src": "assets/telas/nexti-time-ausencias-e-horistas-11.jpg",
              "legenda": "Página 11 de 11. Obrigado! nexti.com",
              "alt": "Página 11 do guia Como configurar ausências e horistas na apuração?"
            }
          ]
        }
      ],
      "fonteTelas": "Guia Prático Nexti Time",
      "atencao": [],
      "campos": [],
      "checklist": [],
      "faq": [],
      "materiais": [
        {
          "titulo": "Guia Prático Nexti Time: Ausências e horistas",
          "url": "materiais/nexti-time-ausencias-e-horistas.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": [
        "ori-0048",
        "ori-0049",
        "ori-0050",
        "ori-0051",
        "ori-0053"
      ]
    },
    {
      "id": "ori-0053",
      "slug": "nexti-time-periodo-lancamento-gestao-de-apuracao",
      "titulo": "Como usar período de apuração, lançamento manual e gestão de apuração?",
      "modulo": "nexti-time",
      "submodulos": [
        "periodo-lancamento-gestao"
      ],
      "status": "publicado",
      "revisao": "2026-11-27",
      "resumo": "Guia Prático Nexti Time, apresentado página a página (16 páginas), como no material original.",
      "palavrasChave": [
        "nexti time",
        "período de apuração",
        "lançamento manual",
        "gestão de apuração",
        "fechamento do ponto",
        "fechamento"
      ],
      "finalidade": "",
      "preparacao": [],
      "resumoProcedimento": [],
      "passos": [],
      "telas": [
        {
          "aba": "Período, lançamento manual e gestão de apuração",
          "imagens": [
            {
              "src": "assets/telas/nexti-time-periodo-lancamento-gestao-de-apuracao-1.jpg",
              "legenda": "Página 1 de 16. Guia Prático Nexti Time",
              "alt": "Página 1 do guia Como usar período de apuração, lançamento manual e gestão de apuração?"
            },
            {
              "src": "assets/telas/nexti-time-periodo-lancamento-gestao-de-apuracao-2.jpg",
              "legenda": "Página 2 de 16. MENU Nexti Time O que é? Pontos Positivos Como Conﬁgurar?",
              "alt": "Página 2 do guia Como usar período de apuração, lançamento manual e gestão de apuração?"
            },
            {
              "src": "assets/telas/nexti-time-periodo-lancamento-gestao-de-apuracao-3.jpg",
              "legenda": "Página 3 de 16. MENU O que é Nexti Time? É um módulo que pode-se realizar cálculo de horas trabalhadas a partir das marcações do cartão ponto, integrando com o seu sistema de folha! Hora Extra ou Banco de Horas? Na Nexti você pode calcular os dois, tudo em um só lugar!",
              "alt": "Página 3 do guia Como usar período de apuração, lançamento manual e gestão de apuração?"
            },
            {
              "src": "assets/telas/nexti-time-periodo-lancamento-gestao-de-apuracao-4.jpg",
              "legenda": "Página 4 de 16. MENU Pontos Positivos Integra com Softwares de Folha de Pagamento Controle de Banco de Horas Cálculo de Horas Trabalhadas Relatórios Simpliﬁcados",
              "alt": "Página 4 do guia Como usar período de apuração, lançamento manual e gestão de apuração?"
            },
            {
              "src": "assets/telas/nexti-time-periodo-lancamento-gestao-de-apuracao-5.jpg",
              "legenda": "Página 5 de 16. MENU Nexti Time O Nexti Time é dividido em 4 partes; Perﬁl de Apuração - Responsável por toda conﬁguração dos eventos da folha de pagamento Período de Apuração - Responsável pela criação dos períodos Lançamento Manual - Possibilita a inserção de Crédito ou Débito para um determinado colaborador Gestão de Apuração - Possibilidade de substituição de eventos Crédito para Hora Extra ou visse e versa.",
              "alt": "Página 5 do guia Como usar período de apuração, lançamento manual e gestão de apuração?"
            },
            {
              "src": "assets/telas/nexti-time-periodo-lancamento-gestao-de-apuracao-6.jpg",
              "legenda": "Página 6 de 16. Horista MENU O evento de intervalo realizado será gerado para o horista. Os minutos de intervalo para os horistas irão abater os eventos de intrajornada.",
              "alt": "Página 6 do guia Como usar período de apuração, lançamento manual e gestão de apuração?"
            },
            {
              "src": "assets/telas/nexti-time-periodo-lancamento-gestao-de-apuracao-7.jpg",
              "legenda": "Página 7 de 16. MENU Período de Apuração Todos os colaboradores cadastrados na plataforma serão vinculados a este período, de forma automática e obrigatória. Mesmo com o Perﬁl Global cadastrado, podemos criar um período de exceção para que em determinado posto haja um cálculo diferenciado.",
              "alt": "Página 7 do guia Como usar período de apuração, lançamento manual e gestão de apuração?"
            },
            {
              "src": "assets/telas/nexti-time-periodo-lancamento-gestao-de-apuracao-8.jpg",
              "legenda": "Página 8 de 16. Período de Apuração MENU Código da folha do sistema ERP. Utilizado para o deixar o Período de Apuração Aberto, Fechado ou Cancelar. Nome do período de apuração, exemplo JULHO 2022. Com essa ﬂag será possível visualizar o Saldo Acumulado de banco de horas na mesa de operações. Será cadastro a data início e ﬁm do período de apuração, exemplo 16/11/2022 a 15/11/2022. Faz com que os dias trabalhados nas folgas não calculam Crédito de Banco e sim como Horas Trabalhadas.",
              "alt": "Página 8 do guia Como usar período de apuração, lançamento manual e gestão de apuração?"
            },
            {
              "src": "assets/telas/nexti-time-periodo-lancamento-gestao-de-apuracao-9.jpg",
              "legenda": "Página 9 de 16. Período de Apuração MENU Em casos de exceções, o que deve ser cadastrado é somente o ﬁltro. Você irá selecionar o tipo de ﬁltro que você irá cadastrar, caso seja por Posto. Irá digitar o nome do posto e em seguida selecionando “clicando”.",
              "alt": "Página 9 do guia Como usar período de apuração, lançamento manual e gestão de apuração?"
            },
            {
              "src": "assets/telas/nexti-time-periodo-lancamento-gestao-de-apuracao-10.jpg",
              "legenda": "Página 10 de 16. MENU Lançamento Manual Informe o nome do Colaborador. E qual período de apuração você irá realizar o lançamento.",
              "alt": "Página 10 do guia Como usar período de apuração, lançamento manual e gestão de apuração?"
            },
            {
              "src": "assets/telas/nexti-time-periodo-lancamento-gestao-de-apuracao-11.jpg",
              "legenda": "Página 11 de 16. Lançamento Manual MENU Analisar marcações de ponto. Analisar lançamentos de Ausência do período. Lançamento Manual.",
              "alt": "Página 11 do guia Como usar período de apuração, lançamento manual e gestão de apuração?"
            },
            {
              "src": "assets/telas/nexti-time-periodo-lancamento-gestao-de-apuracao-12.jpg",
              "legenda": "Página 12 de 16. Lançamento Manual MENU Data de referência que será feito o lançamento. Quantidade em horas que será Creditado ou Debitado. Tipo do evento do lançamento manual “Crédito ou Débito”. Selecionar o posto no qual o colaborador está lotado naquele período. Informe o motivo no qual está realizando a ação.",
              "alt": "Página 12 do guia Como usar período de apuração, lançamento manual e gestão de apuração?"
            },
            {
              "src": "assets/telas/nexti-time-periodo-lancamento-gestao-de-apuracao-13.jpg",
              "legenda": "Página 13 de 16. Gestão de Apuração MENU Campo de pesquisa para selecionar um posto, colaborador entre outros. Selecionar o Período de Apuração. Selecionar a ação.",
              "alt": "Página 13 do guia Como usar período de apuração, lançamento manual e gestão de apuração?"
            },
            {
              "src": "assets/telas/nexti-time-periodo-lancamento-gestao-de-apuracao-14.jpg",
              "legenda": "Página 14 de 16. MENU Gestão de Apuração Neste exemplo estou usando “Colaborador” você irá digitar o nome e “clicar”.",
              "alt": "Página 14 do guia Como usar período de apuração, lançamento manual e gestão de apuração?"
            },
            {
              "src": "assets/telas/nexti-time-periodo-lancamento-gestao-de-apuracao-15.jpg",
              "legenda": "Página 15 de 16. Gestão de Apuração MENU Selecione o Evento de origem “Banco de Horas Crédito. Agora o Evento de Destino “Hora Extra Diurna”. O período ou dia que for selecionado o sistema irá fazer a substituição Aqui você irá informar o motivo no qual você está realizando esta ação e após clique em Substituir Evento.",
              "alt": "Página 15 do guia Como usar período de apuração, lançamento manual e gestão de apuração?"
            },
            {
              "src": "assets/telas/nexti-time-periodo-lancamento-gestao-de-apuracao-16.jpg",
              "legenda": "Página 16 de 16. Obrigado! nexti.com",
              "alt": "Página 16 do guia Como usar período de apuração, lançamento manual e gestão de apuração?"
            }
          ]
        }
      ],
      "fonteTelas": "Guia Prático Nexti Time",
      "atencao": [],
      "campos": [],
      "checklist": [],
      "faq": [],
      "materiais": [
        {
          "titulo": "Guia Prático Nexti Time: Período, lançamento manual e gestão de apuração",
          "url": "materiais/nexti-time-periodo-lancamento-gestao-de-apuracao.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": [
        "ori-0048",
        "ori-0049",
        "ori-0050",
        "ori-0051",
        "ori-0052"
      ]
    },
    {
      "id": "ori-0054",
      "slug": "nexti-plus-guia-pratico",
      "titulo": "Como usar o Nexti Plus? (Guia prático)",
      "modulo": "nexti-plus",
      "submodulos": [
        "visao-geral"
      ],
      "status": "publicado",
      "revisao": "2026-11-27",
      "resumo": "Guia Prático Nexti Plus, apresentado página a página (70 páginas), como no material original.",
      "palavrasChave": [
        "nexti plus",
        "benefícios",
        "guia prático",
        "benefícios"
      ],
      "finalidade": "",
      "preparacao": [],
      "resumoProcedimento": [],
      "passos": [],
      "telas": [
        {
          "aba": "Visão geral",
          "imagens": [
            {
              "src": "assets/telas/nexti-plus-guia-pratico-1.jpg",
              "legenda": "Página 1 de 70. Guia Prático Nexti Plus",
              "alt": "Página 1 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-2.jpg",
              "legenda": "Página 2 de 70. Menu VA/VR/VC VT GRATIFICAÇÃO COMBUSTÍVEL Modelos de Vale Modelos de Vale Cadastro Modelos de Vale Perﬁl Linha de transporte Período Perﬁl Período Itinerário Lançamentos Período Lançamentos Perﬁl Período Lançamentos Lançamentos",
              "alt": "Página 2 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-3.jpg",
              "legenda": "Página 3 de 70. MENU Nexti Plus O que é? Pontos Positivos Como Conﬁgurar?",
              "alt": "Página 3 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-4.jpg",
              "legenda": "Página 4 de 70. MENU O que é o Nexti Plus? O Nexti Plus pode facilitar a compra e distribuição de benefícios, você consegue organizar todas as informações no mesmo módulo. O controle de seus benefícios organizados, calculados e distribuídos corretamente.",
              "alt": "Página 4 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-5.jpg",
              "legenda": "Página 5 de 70. MENU Pontos Positivos Controle de benefícios Facilidade na parametrização Organização",
              "alt": "Página 5 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-6.jpg",
              "legenda": "Página 6 de 70. VA/VR/VC - Modelos de Vale MENU Clique para criar um novo Aqui ﬁca toda parte de conﬁgurações do Nexti Plus",
              "alt": "Página 6 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-7.jpg",
              "legenda": "Página 7 de 70. MENU VA/VR/VC - Modelos de Vale Deﬁnir nome Tipo do benefício se será, vale refeição, alimentação ou cesta Número do contrato com a empresa de benefícios Selecionar o fornecedor onde já possuímos alguns cadastrados Escolher a forma de pagamento que é utilizada (dinheiro, papel, cartão ou ﬁcha) O modelo de exportação será deﬁnido conforme o tipo de benefício que for selecionado.",
              "alt": "Página 7 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-8.jpg",
              "legenda": "Página 8 de 70. MENU VA/VR/VC - Perﬁl Deﬁnir o nome do perﬁl Selecionar o modelo do vale criado no slide anterior. Tipo do benefício se será, vale refeição, alimentação ou cesta Quando irá iniciar a vigência deste perﬁl criado Se será dia ou período o tipo do cálculo Não é obrigatório cadastrar uma data ﬁm",
              "alt": "Página 8 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-9.jpg",
              "legenda": "Página 9 de 70. VA/VR/VC - Perﬁl MENU Quando ativo, serão gerados somente em dias de “Folga, Dsr ou Compensado”, quando não existir crédito regular. Se desabilitado, irá gerar os extras em conjunto com os créditos regulares, ou seja, o colaborador receberá 1 crédito regular de acordo com a parametrização do extra. Será gerado 1 Crédito Regular + 1 Crédito Extra. Aparecerá uma nova aba “Horas Trabalhadas” e assim podendo parametrizar a quantidade mínima de horas trabalhadas para gerar o benefícios. Caso não seja habilitado, irá considerar a escala do colaborador",
              "alt": "Página 9 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-10.jpg",
              "legenda": "Página 10 de 70. MENU VA/VR/VC - Perﬁl Deﬁnir quantidade de horas mínimas para gerar o benefícios Agora deverá selecionar qual o evento irá considerar as horas que foram deﬁnidas",
              "alt": "Página 10 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-11.jpg",
              "legenda": "Página 11 de 70. MENU VA/VR/VC - Perﬁl O benefício será gerado de acordo com as horas trabalhadas, podendo assim, o preço variar de acordo com a conﬁguração. Caso não seja habilitado, irá considerar a escala do colaborador Se o colaborador não receber o benefício e ﬁzer uma cobertura em um posto que recebe, ele terá direito ao mesmo. (somente quando lançado cobertura) Poderá ser parametrizado a quantidade de benefícios que será pago para o colaborador, podendo ser Fixo ou deﬁnir dia por dia na Semana. Caso habilitado, sempre que houver um lançamento manual de débito, será debitado do “Total a Pagar” Só irá receber o benefícios caso esteja em Horas Extras",
              "alt": "Página 11 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-12.jpg",
              "legenda": "Página 12 de 70. MENU VA/VR/VC - Perﬁl Data que irá iniciar o valor cadastrado do benefício. Valor que será pago por benefício O Campo está desabilitado, pois existe uma aba para esta demanda.",
              "alt": "Página 12 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-13.jpg",
              "legenda": "Página 13 de 70. MENU VA/VR/VC - Perﬁl Deﬁnir quantidade de horas mínimas para gerar o benefícios de hora extras Agora deverá selecionar qual o evento irá considerar as horas que foram deﬁnidas",
              "alt": "Página 13 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-14.jpg",
              "legenda": "Página 14 de 70. MENU VA/VR/VC - Perﬁl Data que irá iniciar o valor cadastrado do benefício. Valor que será pago por benefício",
              "alt": "Página 14 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-15.jpg",
              "legenda": "Página 15 de 70. VA/VR/VC - Perﬁl MENU Deﬁnir se o desconto será por dia ou percentual Selecionar se é Justiﬁcado ou Não Justiﬁcado Quando deverá ser descontado esta ausência, se será na data de apuração, de projeção ou de ambos Selecionar a situação de ausência que seja levado em consideração a aplicação do desconto",
              "alt": "Página 15 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-16.jpg",
              "legenda": "Página 16 de 70. VA/VR/VC - Perﬁl MENU Deﬁnir se o desconto será por dia ou percentual Deﬁnir quantidade de dias que será necessário para “perder” o benefícios, caso seja cadastrado 2 dias e houver duas \"ausências\" lançadas, irá perder o beneﬁcios total Selecionar se é Justiﬁcado ou Não Justiﬁcado Selecionar a situação de ausência que seja levado em consideração a aplicação do desconto",
              "alt": "Página 16 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-17.jpg",
              "legenda": "Página 17 de 70. MENU VA/VR/VC - Perﬁl Selecionar o tipo de layout para lançamento do desconto",
              "alt": "Página 17 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-18.jpg",
              "legenda": "Página 18 de 70. VA/VR/VC - Perﬁl MENU Tipo de desconto Percentual ou Valor Deﬁnir se será descontado do crédito total do vale ou do salário. Valor do desconto ﬁxo ou percentual",
              "alt": "Página 18 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-19.jpg",
              "legenda": "Página 19 de 70. MENU VA/VR/VC - Períodos Todos os colaboradores cadastrados na plataforma serão vinculados a este perﬁl, de forma automática e obrigatória. Mesmo com o Perﬁl Global cadastrado, podemos criar um perﬁl de exceção para que em determinado posto haja um cálculo diferenciado.",
              "alt": "Página 19 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-20.jpg",
              "legenda": "Página 20 de 70. VA/VR/VC - Períodos MENU Deﬁnir nome Se está aberta, fechado ou cancelado Tipo do benefício se será, vale refeição, alimentação ou cesta Para onde o sistema irá olhar para considerar os dias de escala/horas trabalhas para pagamento do benefícios Para onde o sistema irá olhar para descontar/pagar extra",
              "alt": "Página 20 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-21.jpg",
              "legenda": "Página 21 de 70. VA/VR/VC - Períodos MENU Pode deﬁnir uma data de entrega para o fornecedor Data que deverá ser creditado no cartão do colaborador",
              "alt": "Página 21 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-22.jpg",
              "legenda": "Página 22 de 70. VA/VR/VC - Lançamentos MENU Informe o nome do Colaborador. Analisar marcações de ponto. Analisar lançamentos de Ausência do período. Lançamento Manual. E qual período de apuração você irá realizar o lançamento.",
              "alt": "Página 22 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-23.jpg",
              "legenda": "Página 23 de 70. VA/VR/VC - Lançamentos MENU Data de referência que será feito o lançamento. Quantidade de benefícios que será creditado. Valor que será creditado Informe o motivo no qual está realizando a ação. Se será Crédito ou Débito",
              "alt": "Página 23 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-24.jpg",
              "legenda": "Página 24 de 70. MENU VT - Modelos de Vale Clique em “Novo”",
              "alt": "Página 24 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-25.jpg",
              "legenda": "Página 25 de 70. VT - Modelos de Vale MENU Deﬁnir nome Tipo do benefício se será, vale refeição, alimentação ou cesta Número do contrato com a empresa de benefícios Selecionar o fornecedor onde já possuímos alguns cadastrados Escolher a forma de pagamento que é utilizada (dinheiro, papel, cartão ou ﬁcha) O modelo de exportação será deﬁnido conforme o tipo de benefício que for selecionado.",
              "alt": "Página 25 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-26.jpg",
              "legenda": "Página 26 de 70. MENU VT - Linhas de Transportes Clique em “Novo”",
              "alt": "Página 26 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-27.jpg",
              "legenda": "Página 27 de 70. MENU VT - Linhas de Transportes Deﬁnir nome da linha Tipo da linha, se será Aquaviário, Rodoviário, ferroviário ou aéreo Selecionar o modelo do vale que foi criado no slide anterior.",
              "alt": "Página 27 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-28.jpg",
              "legenda": "Página 28 de 70. VT - Linhas de Transportes MENU Data que irá iniciar o valor cadastrado do benefício. Valor que será pago por benefício E clique em “adicionar” para que seja parametrizado",
              "alt": "Página 28 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-29.jpg",
              "legenda": "Página 29 de 70. MENU VT - Itinerários Clique em “novo” para criar um novo Itinerário",
              "alt": "Página 29 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-30.jpg",
              "legenda": "Página 30 de 70. MENU VT - Itinerários Deﬁnir o nome do novo Itinerário",
              "alt": "Página 30 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-31.jpg",
              "legenda": "Página 31 de 70. MENU VT - Itinerários Depois que for criado, volte na tela de início e clique no que foi criado",
              "alt": "Página 31 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-32.jpg",
              "legenda": "Página 32 de 70. MENU VT - Itinerários Inserir a linha que foi cadastrado anteriormente Poderá ser parametrizado a quantidade de benefícios que será pago para o colaborador, podendo ser Fixo ou deﬁnir dia por dia na Semana.",
              "alt": "Página 32 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-33.jpg",
              "legenda": "Página 33 de 70. VT - Perﬁl MENU Deﬁnir o nome do perﬁl Quando irá iniciar a vigência deste perﬁl criado Não é obrigatório cadastrar uma data ﬁm",
              "alt": "Página 33 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-34.jpg",
              "legenda": "Página 34 de 70. MENU VT - Perﬁl Aparecerá uma nova aba “Horas Trabalhadas” e assim podendo parametrizar a quantidade mínima de horas trabalhadas para gerar o benefícios. Caso não seja habilitado, irá considerar a escala do colaborador",
              "alt": "Página 34 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-35.jpg",
              "legenda": "Página 35 de 70. MENU VT - Perﬁl Deﬁnir quantidade de horas mínimas para gerar o benefícios Agora deverá selecionar qual o evento irá considerar as horas que foram deﬁnidas",
              "alt": "Página 35 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-36.jpg",
              "legenda": "Página 36 de 70. MENU VT - Perﬁl O benefício será gerado de acordo com as horas trabalhadas, podendo assim, o preço variar de acordo com a conﬁguração. Caso não seja habilitado, irá considerar a escala do colaborador Se o colaborador não receber o benefício e ﬁzer uma cobertura em um posto que recebe, ele terá direito ao mesmo. (somente quando lançado cobertura) Caso habilitado, sempre que houver um lançamento manual de débito, será debitado do “Total a Pagar”",
              "alt": "Página 36 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-37.jpg",
              "legenda": "Página 37 de 70. MENU VT - Perﬁl Deﬁnir quantidade de horas mínimas para gerar o benefícios de hora extras Agora deverá selecionar qual o evento irá considerar as horas que foram deﬁnidas",
              "alt": "Página 37 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-38.jpg",
              "legenda": "Página 38 de 70. MENU VT - Perﬁl Data que irá iniciar o valor cadastrado do benefício. Valor que será pago por benefício",
              "alt": "Página 38 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-39.jpg",
              "legenda": "Página 39 de 70. VT - Perﬁl MENU Deﬁnir se o desconto será por dia ou percentual Selecionar se é Justiﬁcado ou Não Justiﬁcado Quando deverá ser descontado esta ausência, se será na data de apuração, de projeção ou de ambos Selecionar a situação de ausência que seja levado em consideração a aplicação do desconto",
              "alt": "Página 39 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-40.jpg",
              "legenda": "Página 40 de 70. MENU VT - Perﬁl Selecionar o tipo de layout para lançamento do desconto",
              "alt": "Página 40 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-41.jpg",
              "legenda": "Página 41 de 70. MENU VT - Períodos Todos os colaboradores cadastrados na plataforma serão vinculados a este perﬁl, de forma automática e obrigatória. Mesmo com o Perﬁl Global cadastrado, podemos criar um perﬁl de exceção para que em determinado posto haja um cálculo diferenciado.",
              "alt": "Página 41 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-42.jpg",
              "legenda": "Página 42 de 70. VT - Períodos MENU Deﬁnir nome Se está aberta, fechado ou cancelado Para onde o sistema irá olhar para considerar os dias de escala/horas trabalhas para pagamento do benefícios Para onde o sistema irá olhar para descontar/pagar extra",
              "alt": "Página 42 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-43.jpg",
              "legenda": "Página 43 de 70. VT - Períodos MENU Pode deﬁnir uma data de entrega para o fornecedor Data que deverá ser creditado no cartão do colaborador",
              "alt": "Página 43 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-44.jpg",
              "legenda": "Página 44 de 70. VT - Lançamentos MENU Informe o nome do Colaborador. Analisar marcações de ponto. Analisar lançamentos de Ausência do período. Lançamento Manual. E qual período de apuração você irá realizar o lançamento.",
              "alt": "Página 44 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-45.jpg",
              "legenda": "Página 45 de 70. VT - Lançamentos MENU Data de referência que será feito o lançamento. Quantidade de benefícios que será creditado. Selecione o tipo de se é Crédito, extra, débito ou desconto apuração de ponto",
              "alt": "Página 45 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-46.jpg",
              "legenda": "Página 46 de 70. VT - Lançamentos MENU Selecione o itinerário já criado Informe o motivo no qual está realizando a ação.",
              "alt": "Página 46 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-47.jpg",
              "legenda": "Página 47 de 70. MENU Gratiﬁcações Para criar uma nova gratiﬁcação, clique em “novo”",
              "alt": "Página 47 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-48.jpg",
              "legenda": "Página 48 de 70. Gratiﬁcações MENU Deﬁnir nome da gratiﬁcação Código do evento “ERP” Se será em “Percentual ou Valor” Tipo do cálculo dias trabalhados x dias de escala",
              "alt": "Página 48 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-49.jpg",
              "legenda": "Página 49 de 70. MENU Gratiﬁcações Caso seja mensal, será preciso cadastrar o valor e dias trabalhados. Deﬁnir valor da gratiﬁcação Quantos dias o colaborador precisa trabalhar para receber o benefícios;",
              "alt": "Página 49 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-50.jpg",
              "legenda": "Página 50 de 70. MENU Gratiﬁcações Deﬁnir as ausências que “poderá” ter no mês e assim que não desconte a gratiﬁcação Após feito a conﬁguração, precisará ir em cadastro->posto->gratiﬁc ação e atribuir a gratiﬁcação cadastrada",
              "alt": "Página 50 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-51.jpg",
              "legenda": "Página 51 de 70. Gratiﬁcações MENU Deﬁnir a data de início e término para o cadastro da gratiﬁcação. Insira a gratiﬁcação que foi criada.",
              "alt": "Página 51 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-52.jpg",
              "legenda": "Página 52 de 70. MENU Gratiﬁcações Períodos Todos os colaboradores cadastrados na plataforma serão vinculados a este perﬁl, de forma automática e obrigatória. Mesmo com o Perﬁl Global cadastrado, podemos criar um perﬁl de exceção para que em determinado posto haja um cálculo diferenciado.",
              "alt": "Página 52 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-53.jpg",
              "legenda": "Página 53 de 70. Gratiﬁcações Períodos MENU Para onde o sistema irá olhar para considerar os dias de escala/horas trabalhas para pagamento do benefícios Deﬁnir nome Se está aberta, fechado ou cancelado Para onde o sistema irá olhar para descontar/pagar extra",
              "alt": "Página 53 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-54.jpg",
              "legenda": "Página 54 de 70. Gratiﬁcações Períodos MENU Pode deﬁnir uma data de entrega para o fornecedor Data que deverá ser creditado no cartão do colaborador",
              "alt": "Página 54 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-55.jpg",
              "legenda": "Página 55 de 70. Gratiﬁcações Lançamentos MENU Informe o nome do Colaborador. Analisar marcações de ponto. Analisar lançamentos de Ausência do período. Lançamento Manual. E qual período de apuração você irá realizar o lançamento.",
              "alt": "Página 55 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-56.jpg",
              "legenda": "Página 56 de 70. Gratiﬁcações Lançamentos MENU Data de referência que será feito o lançamento. Deﬁnir quantidade de gratiﬁcações Selecione qual será a gratiﬁcação Informe o motivo no qual está realizando a ação.",
              "alt": "Página 56 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-57.jpg",
              "legenda": "Página 57 de 70. MENU Vale Combustível - Modelos de Vale Para criar um modelo de vale clique em “novo”",
              "alt": "Página 57 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-58.jpg",
              "legenda": "Página 58 de 70. MENU Vale Combustível - Modelos de Vale Deﬁnir nome Número do contrato com a empresa de benefícios Selecionar o fornecedor onde já possuímos alguns cadastrados Escolher a forma de pagamento que é utilizada (dinheiro, papel, cartão ou ﬁcha) O modelo de exportação será deﬁnido conforme o tipo de benefício que for selecionado.",
              "alt": "Página 58 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-59.jpg",
              "legenda": "Página 59 de 70. MENU Vale Combustível - Perﬁl Todos os colaboradores cadastrados na plataforma serão vinculados a este perﬁl, de forma automática e obrigatória. Mesmo com o Perﬁl Global cadastrado, podemos criar um perﬁl de exceção para que em determinado posto haja um cálculo diferenciado.",
              "alt": "Página 59 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-60.jpg",
              "legenda": "Página 60 de 70. MENU Vale Combustível - Perﬁl Deﬁnir o nome do perﬁl Quando ativo, serão gerados somente em dias de “Folga, Dsr ou Compensado”, quando não existir crédito regular. Se desabilitado, irá gerar os extras em conjunto com os créditos regulares, ou seja, o colaborador receberá 1 crédito regular de acordo com a parametrização do extra. Será gerado 1 Crédito Regular + 1 Crédito Extra. Selecionar o modelo do vale criado no slide anterior. Quando irá iniciar a vigência deste perﬁl criado Não é obrigatório cadastrar uma data ﬁm",
              "alt": "Página 60 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-61.jpg",
              "legenda": "Página 61 de 70. MENU Vale Combustível - Perﬁl Data que irá iniciar o valor cadastrado do benefício. Valor que será pago por benefício O Campo está desabilitado, pois existe uma aba para esta demanda.",
              "alt": "Página 61 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-62.jpg",
              "legenda": "Página 62 de 70. MENU Vale Combustível - Perﬁl Deﬁnir quantidade de horas mínimas para gerar o benefícios de hora extras Agora deverá selecionar qual o evento irá considerar as horas que foram deﬁnidas",
              "alt": "Página 62 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-63.jpg",
              "legenda": "Página 63 de 70. MENU Vale Combustível - Perﬁl Data que irá iniciar o valor cadastrado do benefício. Valor que será pago por benefício",
              "alt": "Página 63 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-64.jpg",
              "legenda": "Página 64 de 70. MENU Vale Combustível - Perﬁl Deﬁnir se o desconto será por dia ou percentual Selecionar se é Justiﬁcado ou Não Justiﬁcado Selecionar a situação de ausência que seja levado em consideração a aplicação do desconto",
              "alt": "Página 64 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-65.jpg",
              "legenda": "Página 65 de 70. MENU Vale Combustível - Período Todos os colaboradores cadastrados na plataforma serão vinculados a este perﬁl, de forma automática e obrigatória. Mesmo com o Perﬁl Global cadastrado, podemos criar um perﬁl de exceção para que em determinado posto haja um cálculo diferenciado.",
              "alt": "Página 65 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-66.jpg",
              "legenda": "Página 66 de 70. MENU Vale Combustível - Período Para onde o sistema irá olhar para considerar os dias de escala/horas trabalhas para pagamento do benefícios Deﬁnir nome Se está aberta, fechado ou cancelado Para onde o sistema irá olhar para descontar/paga r extra",
              "alt": "Página 66 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-67.jpg",
              "legenda": "Página 67 de 70. MENU Vale Combustível - Período Pode deﬁnir uma data de entrega para o fornecedor Data que deverá ser creditado no cartão do colaborador",
              "alt": "Página 67 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-68.jpg",
              "legenda": "Página 68 de 70. Vale Combustível - Lançamentos MENU Informe o nome do Colaborador. Analisar marcações de ponto. Analisar lançamentos de Ausência do período. Lançamento Manual. E qual período de apuração você irá realizar o lançamento.",
              "alt": "Página 68 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-69.jpg",
              "legenda": "Página 69 de 70. MENU Vale Combustível - Lançamentos Data de referência que será feito o lançamento. Quantidade de benefícios que será creditado. Informe o motivo no qual está realizando a ação. Valor que será creditado Se será Crédito ou Débito",
              "alt": "Página 69 do guia Como usar o Nexti Plus? (Guia prático)"
            },
            {
              "src": "assets/telas/nexti-plus-guia-pratico-70.jpg",
              "legenda": "Página 70 de 70. Obrigado! nexti.com",
              "alt": "Página 70 do guia Como usar o Nexti Plus? (Guia prático)"
            }
          ]
        }
      ],
      "fonteTelas": "Guia Prático Nexti Plus",
      "atencao": [],
      "campos": [],
      "checklist": [],
      "faq": [],
      "materiais": [
        {
          "titulo": "Guia Prático Nexti Plus: Visão geral",
          "url": "materiais/nexti-plus-guia-pratico.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": [
        "ori-0055",
        "ori-0056",
        "ori-0057",
        "ori-0058"
      ]
    },
    {
      "id": "ori-0055",
      "slug": "nexti-plus-va-vr-vc",
      "titulo": "Como configurar VA, VR e VC no Nexti Plus?",
      "modulo": "nexti-plus",
      "submodulos": [
        "va-vr-vc"
      ],
      "status": "publicado",
      "revisao": "2026-11-27",
      "resumo": "Guia Prático Nexti Plus, apresentado página a página (23 páginas), como no material original.",
      "palavrasChave": [
        "nexti plus",
        "benefícios",
        "vale alimentação",
        "vale refeição",
        "va",
        "vr",
        "vc",
        "vale-alimentação",
        "vale-refeição"
      ],
      "finalidade": "",
      "preparacao": [],
      "resumoProcedimento": [],
      "passos": [],
      "telas": [
        {
          "aba": "VA, VR e VC",
          "imagens": [
            {
              "src": "assets/telas/nexti-plus-va-vr-vc-1.jpg",
              "legenda": "Página 1 de 23. Guia Prático Nexti Plus",
              "alt": "Página 1 do guia Como configurar VA, VR e VC no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-va-vr-vc-2.jpg",
              "legenda": "Página 2 de 23. MENU Nexti Plus O que é? Pontos Positivos Como Conﬁgurar?",
              "alt": "Página 2 do guia Como configurar VA, VR e VC no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-va-vr-vc-3.jpg",
              "legenda": "Página 3 de 23. MENU O que é o Nexti Plus? O Nexti Plus pode facilitar a compra e distribuição de benefícios, você consegue organizar todas as informações no mesmo módulo. O controle de seus benefícios organizados, calculados e distribuídos corretamente.",
              "alt": "Página 3 do guia Como configurar VA, VR e VC no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-va-vr-vc-4.jpg",
              "legenda": "Página 4 de 23. MENU Pontos Positivos Controle de benefícios Facilidade na parametrização Organização",
              "alt": "Página 4 do guia Como configurar VA, VR e VC no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-va-vr-vc-5.jpg",
              "legenda": "Página 5 de 23. VA/VR/VC - Modelos de Vale MENU Clique para criar um novo Aqui ﬁca toda parte de conﬁgurações do Nexti Plus",
              "alt": "Página 5 do guia Como configurar VA, VR e VC no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-va-vr-vc-6.jpg",
              "legenda": "Página 6 de 23. MENU VA/VR/VC - Modelos de Vale Deﬁnir nome Tipo do benefício se será, vale refeição, alimentação ou cesta Número do contrato com a empresa de benefícios Selecionar o fornecedor onde já possuímos alguns cadastrados Escolher a forma de pagamento que é utilizada (dinheiro, papel, cartão ou ﬁcha) O modelo de exportação será deﬁnido conforme o tipo de benefício que for selecionado.",
              "alt": "Página 6 do guia Como configurar VA, VR e VC no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-va-vr-vc-7.jpg",
              "legenda": "Página 7 de 23. MENU VA/VR/VC - Perﬁl Deﬁnir o nome do perﬁl Selecionar o modelo do vale criado no slide anterior. Tipo do benefício se será, vale refeição, alimentação ou cesta Quando irá iniciar a vigência deste perﬁl criado Se será dia ou período o tipo do cálculo Não é obrigatório cadastrar uma data ﬁm",
              "alt": "Página 7 do guia Como configurar VA, VR e VC no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-va-vr-vc-8.jpg",
              "legenda": "Página 8 de 23. VA/VR/VC - Perﬁl MENU Quando ativo, serão gerados somente em dias de “Folga, Dsr ou Compensado”, quando não existir crédito regular. Se desabilitado, irá gerar os extras em conjunto com os créditos regulares, ou seja, o colaborador receberá 1 crédito regular de acordo com a parametrização do extra. Será gerado 1 Crédito Regular + 1 Crédito Extra. Aparecerá uma nova aba “Horas Trabalhadas” e assim podendo parametrizar a quantidade mínima de horas trabalhadas para gerar o benefícios. Caso não seja habilitado, irá considerar a escala do colaborador",
              "alt": "Página 8 do guia Como configurar VA, VR e VC no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-va-vr-vc-9.jpg",
              "legenda": "Página 9 de 23. MENU VA/VR/VC - Perﬁl Deﬁnir quantidade de horas mínimas para gerar o benefícios Agora deverá selecionar qual o evento irá considerar as horas que foram deﬁnidas",
              "alt": "Página 9 do guia Como configurar VA, VR e VC no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-va-vr-vc-10.jpg",
              "legenda": "Página 10 de 23. MENU VA/VR/VC - Perﬁl O benefício será gerado de acordo com as horas trabalhadas, podendo assim, o preço variar de acordo com a conﬁguração. Caso não seja habilitado, irá considerar a escala do colaborador Se o colaborador não receber o benefício e ﬁzer uma cobertura em um posto que recebe, ele terá direito ao mesmo. (somente quando lançado cobertura) Poderá ser parametrizado a quantidade de benefícios que será pago para o colaborador, podendo ser Fixo ou deﬁnir dia por dia na Semana. Caso habilitado, sempre que houver um lançamento manual de débito, será debitado do “Total a Pagar” Só irá receber o benefícios caso esteja em Horas Extras",
              "alt": "Página 10 do guia Como configurar VA, VR e VC no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-va-vr-vc-11.jpg",
              "legenda": "Página 11 de 23. MENU VA/VR/VC - Perﬁl Data que irá iniciar o valor cadastrado do benefício. Valor que será pago por benefício O Campo está desabilitado, pois existe uma aba para esta demanda.",
              "alt": "Página 11 do guia Como configurar VA, VR e VC no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-va-vr-vc-12.jpg",
              "legenda": "Página 12 de 23. MENU VA/VR/VC - Perﬁl Deﬁnir quantidade de horas mínimas para gerar o benefícios de hora extras Agora deverá selecionar qual o evento irá considerar as horas que foram deﬁnidas",
              "alt": "Página 12 do guia Como configurar VA, VR e VC no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-va-vr-vc-13.jpg",
              "legenda": "Página 13 de 23. MENU VA/VR/VC - Perﬁl Data que irá iniciar o valor cadastrado do benefício. Valor que será pago por benefício",
              "alt": "Página 13 do guia Como configurar VA, VR e VC no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-va-vr-vc-14.jpg",
              "legenda": "Página 14 de 23. VA/VR/VC - Perﬁl MENU Deﬁnir se o desconto será por dia ou percentual Selecionar se é Justiﬁcado ou Não Justiﬁcado Quando deverá ser descontado esta ausência, se será na data de apuração, de projeção ou de ambos Selecionar a situação de ausência que seja levado em consideração a aplicação do desconto",
              "alt": "Página 14 do guia Como configurar VA, VR e VC no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-va-vr-vc-15.jpg",
              "legenda": "Página 15 de 23. VA/VR/VC - Perﬁl MENU Deﬁnir se o desconto será por dia ou percentual Deﬁnir quantidade de dias que será necessário para “perder” o benefícios, caso seja cadastrado 2 dias e houver duas \"ausências\" lançadas, irá perder o beneﬁcios total Selecionar se é Justiﬁcado ou Não Justiﬁcado Selecionar a situação de ausência que seja levado em consideração a aplicação do desconto",
              "alt": "Página 15 do guia Como configurar VA, VR e VC no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-va-vr-vc-16.jpg",
              "legenda": "Página 16 de 23. MENU VA/VR/VC - Perﬁl Selecionar o tipo de layout para lançamento do desconto",
              "alt": "Página 16 do guia Como configurar VA, VR e VC no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-va-vr-vc-17.jpg",
              "legenda": "Página 17 de 23. VA/VR/VC - Perﬁl MENU Tipo de desconto Percentual ou Valor Deﬁnir se será descontado do crédito total do vale ou do salário. Valor do desconto ﬁxo ou percentual",
              "alt": "Página 17 do guia Como configurar VA, VR e VC no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-va-vr-vc-18.jpg",
              "legenda": "Página 18 de 23. MENU VA/VR/VC - Períodos Todos os colaboradores cadastrados na plataforma serão vinculados a este perﬁl, de forma automática e obrigatória. Mesmo com o Perﬁl Global cadastrado, podemos criar um perﬁl de exceção para que em determinado posto haja um cálculo diferenciado.",
              "alt": "Página 18 do guia Como configurar VA, VR e VC no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-va-vr-vc-19.jpg",
              "legenda": "Página 19 de 23. VA/VR/VC - Períodos MENU Deﬁnir nome Se está aberta, fechado ou cancelado Tipo do benefício se será, vale refeição, alimentação ou cesta Para onde o sistema irá olhar para considerar os dias de escala/horas trabalhas para pagamento do benefícios Para onde o sistema irá olhar para descontar/pagar extra",
              "alt": "Página 19 do guia Como configurar VA, VR e VC no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-va-vr-vc-20.jpg",
              "legenda": "Página 20 de 23. VA/VR/VC - Períodos MENU Pode deﬁnir uma data de entrega para o fornecedor Data que deverá ser creditado no cartão do colaborador",
              "alt": "Página 20 do guia Como configurar VA, VR e VC no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-va-vr-vc-21.jpg",
              "legenda": "Página 21 de 23. VA/VR/VC - Lançamentos MENU Informe o nome do Colaborador. Analisar marcações de ponto. Analisar lançamentos de Ausência do período. Lançamento Manual. E qual período de apuração você irá realizar o lançamento.",
              "alt": "Página 21 do guia Como configurar VA, VR e VC no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-va-vr-vc-22.jpg",
              "legenda": "Página 22 de 23. VA/VR/VC - Lançamentos MENU Data de referência que será feito o lançamento. Quantidade de benefícios que será creditado. Valor que será creditado Informe o motivo no qual está realizando a ação. Se será Crédito ou Débito",
              "alt": "Página 22 do guia Como configurar VA, VR e VC no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-va-vr-vc-23.jpg",
              "legenda": "Página 23 de 23. Obrigado! nexti.com",
              "alt": "Página 23 do guia Como configurar VA, VR e VC no Nexti Plus?"
            }
          ]
        }
      ],
      "fonteTelas": "Guia Prático Nexti Plus",
      "atencao": [],
      "campos": [],
      "checklist": [],
      "faq": [],
      "materiais": [
        {
          "titulo": "Guia Prático Nexti Plus: VA, VR e VC",
          "url": "materiais/nexti-plus-va-vr-vc.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": [
        "ori-0054",
        "ori-0056",
        "ori-0057",
        "ori-0058"
      ]
    },
    {
      "id": "ori-0056",
      "slug": "nexti-plus-vt",
      "titulo": "Como configurar o vale-transporte no Nexti Plus?",
      "modulo": "nexti-plus",
      "submodulos": [
        "vale-transporte"
      ],
      "status": "publicado",
      "revisao": "2026-11-27",
      "resumo": "Guia Prático Nexti Plus, apresentado página a página (28 páginas), como no material original.",
      "palavrasChave": [
        "nexti plus",
        "benefícios",
        "vale transporte",
        "vt",
        "itinerário",
        "vale-transporte",
        "ônibus",
        "passagem"
      ],
      "finalidade": "",
      "preparacao": [],
      "resumoProcedimento": [],
      "passos": [],
      "telas": [
        {
          "aba": "Vale-transporte",
          "imagens": [
            {
              "src": "assets/telas/nexti-plus-vt-1.jpg",
              "legenda": "Página 1 de 28. Guia Prático Nexti Plus",
              "alt": "Página 1 do guia Como configurar o vale-transporte no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vt-2.jpg",
              "legenda": "Página 2 de 28. MENU Nexti Plus O que é? Pontos Positivos Como Conﬁgurar?",
              "alt": "Página 2 do guia Como configurar o vale-transporte no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vt-3.jpg",
              "legenda": "Página 3 de 28. MENU O que é o Nexti Plus? O Nexti Plus pode facilitar a compra e distribuição de benefícios, você consegue organizar todas as informações no mesmo módulo. O controle de seus benefícios organizados, calculados e distribuídos corretamente.",
              "alt": "Página 3 do guia Como configurar o vale-transporte no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vt-4.jpg",
              "legenda": "Página 4 de 28. MENU Pontos Positivos Controle de benefícios Facilidade na parametrização Organização",
              "alt": "Página 4 do guia Como configurar o vale-transporte no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vt-5.jpg",
              "legenda": "Página 5 de 28. MENU VT - Modelos de Vale Clique em “Novo”",
              "alt": "Página 5 do guia Como configurar o vale-transporte no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vt-6.jpg",
              "legenda": "Página 6 de 28. VT - Modelos de Vale MENU Deﬁnir nome Tipo do benefício se será, vale refeição, alimentação ou cesta Número do contrato com a empresa de benefícios Selecionar o fornecedor onde já possuímos alguns cadastrados Escolher a forma de pagamento que é utilizada (dinheiro, papel, cartão ou ﬁcha) O modelo de exportação será deﬁnido conforme o tipo de benefício que for selecionado.",
              "alt": "Página 6 do guia Como configurar o vale-transporte no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vt-7.jpg",
              "legenda": "Página 7 de 28. MENU VT - Linhas de Transportes Clique em “Novo”",
              "alt": "Página 7 do guia Como configurar o vale-transporte no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vt-8.jpg",
              "legenda": "Página 8 de 28. MENU VT - Linhas de Transportes Deﬁnir nome da linha Tipo da linha, se será Aquaviário, Rodoviário, ferroviário ou aéreo Selecionar o modelo do vale que foi criado no slide anterior.",
              "alt": "Página 8 do guia Como configurar o vale-transporte no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vt-9.jpg",
              "legenda": "Página 9 de 28. VT - Linhas de Transportes MENU Data que irá iniciar o valor cadastrado do benefício. Valor que será pago por benefício E clique em “adicionar” para que seja parametrizado",
              "alt": "Página 9 do guia Como configurar o vale-transporte no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vt-10.jpg",
              "legenda": "Página 10 de 28. MENU VT - Itinerários Clique em “novo” para criar um novo Itinerário",
              "alt": "Página 10 do guia Como configurar o vale-transporte no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vt-11.jpg",
              "legenda": "Página 11 de 28. MENU VT - Itinerários Deﬁnir o nome do novo Itinerário",
              "alt": "Página 11 do guia Como configurar o vale-transporte no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vt-12.jpg",
              "legenda": "Página 12 de 28. MENU VT - Itinerários Depois que for criado, volte na tela de início e clique no que foi criado",
              "alt": "Página 12 do guia Como configurar o vale-transporte no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vt-13.jpg",
              "legenda": "Página 13 de 28. MENU VT - Itinerários Inserir a linha que foi cadastrado anteriormente Poderá ser parametrizado a quantidade de benefícios que será pago para o colaborador, podendo ser Fixo ou deﬁnir dia por dia na Semana.",
              "alt": "Página 13 do guia Como configurar o vale-transporte no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vt-14.jpg",
              "legenda": "Página 14 de 28. VT - Perﬁl MENU Deﬁnir o nome do perﬁl Quando irá iniciar a vigência deste perﬁl criado Não é obrigatório cadastrar uma data ﬁm",
              "alt": "Página 14 do guia Como configurar o vale-transporte no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vt-15.jpg",
              "legenda": "Página 15 de 28. MENU VT - Perﬁl Aparecerá uma nova aba “Horas Trabalhadas” e assim podendo parametrizar a quantidade mínima de horas trabalhadas para gerar o benefícios. Caso não seja habilitado, irá considerar a escala do colaborador",
              "alt": "Página 15 do guia Como configurar o vale-transporte no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vt-16.jpg",
              "legenda": "Página 16 de 28. MENU VT - Perﬁl Deﬁnir quantidade de horas mínimas para gerar o benefícios Agora deverá selecionar qual o evento irá considerar as horas que foram deﬁnidas",
              "alt": "Página 16 do guia Como configurar o vale-transporte no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vt-17.jpg",
              "legenda": "Página 17 de 28. MENU VT - Perﬁl O benefício será gerado de acordo com as horas trabalhadas, podendo assim, o preço variar de acordo com a conﬁguração. Caso não seja habilitado, irá considerar a escala do colaborador Se o colaborador não receber o benefício e ﬁzer uma cobertura em um posto que recebe, ele terá direito ao mesmo. (somente quando lançado cobertura) Caso habilitado, sempre que houver um lançamento manual de débito, será debitado do “Total a Pagar”",
              "alt": "Página 17 do guia Como configurar o vale-transporte no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vt-18.jpg",
              "legenda": "Página 18 de 28. MENU VT - Perﬁl Deﬁnir quantidade de horas mínimas para gerar o benefícios de hora extras Agora deverá selecionar qual o evento irá considerar as horas que foram deﬁnidas",
              "alt": "Página 18 do guia Como configurar o vale-transporte no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vt-19.jpg",
              "legenda": "Página 19 de 28. MENU VT - Perﬁl Data que irá iniciar o valor cadastrado do benefício. Valor que será pago por benefício",
              "alt": "Página 19 do guia Como configurar o vale-transporte no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vt-20.jpg",
              "legenda": "Página 20 de 28. VT - Perﬁl MENU Deﬁnir se o desconto será por dia ou percentual Selecionar se é Justiﬁcado ou Não Justiﬁcado Quando deverá ser descontado esta ausência, se será na data de apuração, de projeção ou de ambos Selecionar a situação de ausência que seja levado em consideração a aplicação do desconto",
              "alt": "Página 20 do guia Como configurar o vale-transporte no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vt-21.jpg",
              "legenda": "Página 21 de 28. MENU VT - Perﬁl Selecionar o tipo de layout para lançamento do desconto",
              "alt": "Página 21 do guia Como configurar o vale-transporte no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vt-22.jpg",
              "legenda": "Página 22 de 28. MENU VT - Períodos Todos os colaboradores cadastrados na plataforma serão vinculados a este perﬁl, de forma automática e obrigatória. Mesmo com o Perﬁl Global cadastrado, podemos criar um perﬁl de exceção para que em determinado posto haja um cálculo diferenciado.",
              "alt": "Página 22 do guia Como configurar o vale-transporte no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vt-23.jpg",
              "legenda": "Página 23 de 28. VT - Períodos MENU Deﬁnir nome Se está aberta, fechado ou cancelado Para onde o sistema irá olhar para considerar os dias de escala/horas trabalhas para pagamento do benefícios Para onde o sistema irá olhar para descontar/pagar extra",
              "alt": "Página 23 do guia Como configurar o vale-transporte no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vt-24.jpg",
              "legenda": "Página 24 de 28. VT - Períodos MENU Pode deﬁnir uma data de entrega para o fornecedor Data que deverá ser creditado no cartão do colaborador",
              "alt": "Página 24 do guia Como configurar o vale-transporte no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vt-25.jpg",
              "legenda": "Página 25 de 28. VT - Lançamentos MENU Informe o nome do Colaborador. Analisar marcações de ponto. Analisar lançamentos de Ausência do período. Lançamento Manual. E qual período de apuração você irá realizar o lançamento.",
              "alt": "Página 25 do guia Como configurar o vale-transporte no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vt-26.jpg",
              "legenda": "Página 26 de 28. VT - Lançamentos MENU Data de referência que será feito o lançamento. Quantidade de benefícios que será creditado. Selecione o tipo de se é Crédito, extra, débito ou desconto apuração de ponto",
              "alt": "Página 26 do guia Como configurar o vale-transporte no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vt-27.jpg",
              "legenda": "Página 27 de 28. VT - Lançamentos MENU Selecione o itinerário já criado Informe o motivo no qual está realizando a ação.",
              "alt": "Página 27 do guia Como configurar o vale-transporte no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vt-28.jpg",
              "legenda": "Página 28 de 28. Obrigado! nexti.com",
              "alt": "Página 28 do guia Como configurar o vale-transporte no Nexti Plus?"
            }
          ]
        }
      ],
      "fonteTelas": "Guia Prático Nexti Plus",
      "atencao": [],
      "campos": [],
      "checklist": [],
      "faq": [],
      "materiais": [
        {
          "titulo": "Guia Prático Nexti Plus: Vale-transporte",
          "url": "materiais/nexti-plus-vt.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": [
        "ori-0054",
        "ori-0055",
        "ori-0057",
        "ori-0058"
      ]
    },
    {
      "id": "ori-0057",
      "slug": "nexti-plus-gratificacao",
      "titulo": "Como configurar gratificação no Nexti Plus?",
      "modulo": "nexti-plus",
      "submodulos": [
        "gratificacao"
      ],
      "status": "publicado",
      "revisao": "2026-11-27",
      "resumo": "Guia Prático Nexti Plus, apresentado página a página (15 páginas), como no material original.",
      "palavrasChave": [
        "nexti plus",
        "benefícios",
        "gratificação",
        "bônus",
        "prêmio"
      ],
      "finalidade": "",
      "preparacao": [],
      "resumoProcedimento": [],
      "passos": [],
      "telas": [
        {
          "aba": "Gratificação",
          "imagens": [
            {
              "src": "assets/telas/nexti-plus-gratificacao-1.jpg",
              "legenda": "Página 1 de 15. Guia Prático Nexti Plus",
              "alt": "Página 1 do guia Como configurar gratificação no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-gratificacao-2.jpg",
              "legenda": "Página 2 de 15. MENU Nexti Plus O que é? Pontos Positivos Como Conﬁgurar?",
              "alt": "Página 2 do guia Como configurar gratificação no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-gratificacao-3.jpg",
              "legenda": "Página 3 de 15. MENU O que é o Nexti Plus? O Nexti Plus pode facilitar a compra e distribuição de benefícios, você consegue organizar todas as informações no mesmo módulo. O controle de seus benefícios organizados, calculados e distribuídos corretamente.",
              "alt": "Página 3 do guia Como configurar gratificação no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-gratificacao-4.jpg",
              "legenda": "Página 4 de 15. MENU Pontos Positivos Controle de benefícios Facilidade na parametrização Organização",
              "alt": "Página 4 do guia Como configurar gratificação no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-gratificacao-5.jpg",
              "legenda": "Página 5 de 15. MENU Gratiﬁcações Para criar uma nova gratiﬁcação, clique em “novo”",
              "alt": "Página 5 do guia Como configurar gratificação no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-gratificacao-6.jpg",
              "legenda": "Página 6 de 15. Gratiﬁcações MENU Deﬁnir nome da gratiﬁcação Código do evento “ERP” Se será em “Percentual ou Valor” Tipo do cálculo dias trabalhados x dias de escala",
              "alt": "Página 6 do guia Como configurar gratificação no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-gratificacao-7.jpg",
              "legenda": "Página 7 de 15. MENU Gratiﬁcações Caso seja mensal, será preciso cadastrar o valor e dias trabalhados. Deﬁnir valor da gratiﬁcação Quantos dias o colaborador precisa trabalhar para receber o benefícios;",
              "alt": "Página 7 do guia Como configurar gratificação no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-gratificacao-8.jpg",
              "legenda": "Página 8 de 15. MENU Gratiﬁcações Deﬁnir as ausências que “poderá” ter no mês e assim que não desconte a gratiﬁcação Após feito a conﬁguração, precisará ir em cadastro->posto->gratiﬁc ação e atribuir a gratiﬁcação cadastrada",
              "alt": "Página 8 do guia Como configurar gratificação no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-gratificacao-9.jpg",
              "legenda": "Página 9 de 15. Gratiﬁcações MENU Deﬁnir a data de início e término para o cadastro da gratiﬁcação. Insira a gratiﬁcação que foi criada.",
              "alt": "Página 9 do guia Como configurar gratificação no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-gratificacao-10.jpg",
              "legenda": "Página 10 de 15. MENU Gratiﬁcações Períodos Todos os colaboradores cadastrados na plataforma serão vinculados a este perﬁl, de forma automática e obrigatória. Mesmo com o Perﬁl Global cadastrado, podemos criar um perﬁl de exceção para que em determinado posto haja um cálculo diferenciado.",
              "alt": "Página 10 do guia Como configurar gratificação no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-gratificacao-11.jpg",
              "legenda": "Página 11 de 15. Gratiﬁcações Períodos MENU Para onde o sistema irá olhar para considerar os dias de escala/horas trabalhas para pagamento do benefícios Deﬁnir nome Se está aberta, fechado ou cancelado Para onde o sistema irá olhar para descontar/pagar extra",
              "alt": "Página 11 do guia Como configurar gratificação no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-gratificacao-12.jpg",
              "legenda": "Página 12 de 15. Gratiﬁcações Períodos MENU Pode deﬁnir uma data de entrega para o fornecedor Data que deverá ser creditado no cartão do colaborador",
              "alt": "Página 12 do guia Como configurar gratificação no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-gratificacao-13.jpg",
              "legenda": "Página 13 de 15. Gratiﬁcações Lançamentos MENU Informe o nome do Colaborador. Analisar marcações de ponto. Analisar lançamentos de Ausência do período. Lançamento Manual. E qual período de apuração você irá realizar o lançamento.",
              "alt": "Página 13 do guia Como configurar gratificação no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-gratificacao-14.jpg",
              "legenda": "Página 14 de 15. Gratiﬁcações Lançamentos MENU Data de referência que será feito o lançamento. Deﬁnir quantidade de gratiﬁcações Selecione qual será a gratiﬁcação Informe o motivo no qual está realizando a ação.",
              "alt": "Página 14 do guia Como configurar gratificação no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-gratificacao-15.jpg",
              "legenda": "Página 15 de 15. Obrigado! nexti.com",
              "alt": "Página 15 do guia Como configurar gratificação no Nexti Plus?"
            }
          ]
        }
      ],
      "fonteTelas": "Guia Prático Nexti Plus",
      "atencao": [],
      "campos": [],
      "checklist": [],
      "faq": [],
      "materiais": [
        {
          "titulo": "Guia Prático Nexti Plus: Gratificação",
          "url": "materiais/nexti-plus-gratificacao.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": [
        "ori-0054",
        "ori-0055",
        "ori-0056",
        "ori-0058"
      ]
    },
    {
      "id": "ori-0058",
      "slug": "nexti-plus-vale-combustivel",
      "titulo": "Como configurar o vale-combustível no Nexti Plus?",
      "modulo": "nexti-plus",
      "submodulos": [
        "vale-combustivel"
      ],
      "status": "publicado",
      "revisao": "2026-11-27",
      "resumo": "Guia Prático Nexti Plus, apresentado página a página (18 páginas), como no material original.",
      "palavrasChave": [
        "nexti plus",
        "benefícios",
        "vale combustível",
        "combustível",
        "vale-combustível",
        "gasolina"
      ],
      "finalidade": "",
      "preparacao": [],
      "resumoProcedimento": [],
      "passos": [],
      "telas": [
        {
          "aba": "Vale-combustível",
          "imagens": [
            {
              "src": "assets/telas/nexti-plus-vale-combustivel-1.jpg",
              "legenda": "Página 1 de 18. Guia Prático Nexti Plus",
              "alt": "Página 1 do guia Como configurar o vale-combustível no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vale-combustivel-2.jpg",
              "legenda": "Página 2 de 18. MENU Nexti Plus O que é? Pontos Positivos Como Conﬁgurar?",
              "alt": "Página 2 do guia Como configurar o vale-combustível no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vale-combustivel-3.jpg",
              "legenda": "Página 3 de 18. MENU O que é o Nexti Plus? O Nexti Plus pode facilitar a compra e distribuição de benefícios, você consegue organizar todas as informações no mesmo módulo. O controle de seus benefícios organizados, calculados e distribuídos corretamente.",
              "alt": "Página 3 do guia Como configurar o vale-combustível no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vale-combustivel-4.jpg",
              "legenda": "Página 4 de 18. MENU Pontos Positivos Controle de benefícios Facilidade na parametrização Organização",
              "alt": "Página 4 do guia Como configurar o vale-combustível no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vale-combustivel-5.jpg",
              "legenda": "Página 5 de 18. MENU Vale Combustível - Modelos de Vale Para criar um modelo de vale clique em “novo”",
              "alt": "Página 5 do guia Como configurar o vale-combustível no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vale-combustivel-6.jpg",
              "legenda": "Página 6 de 18. MENU Vale Combustível - Modelos de Vale Deﬁnir nome Número do contrato com a empresa de benefícios Selecionar o fornecedor onde já possuímos alguns cadastrados Escolher a forma de pagamento que é utilizada (dinheiro, papel, cartão ou ﬁcha) O modelo de exportação será deﬁnido conforme o tipo de benefício que for selecionado.",
              "alt": "Página 6 do guia Como configurar o vale-combustível no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vale-combustivel-7.jpg",
              "legenda": "Página 7 de 18. MENU Vale Combustível - Perﬁl Todos os colaboradores cadastrados na plataforma serão vinculados a este perﬁl, de forma automática e obrigatória. Mesmo com o Perﬁl Global cadastrado, podemos criar um perﬁl de exceção para que em determinado posto haja um cálculo diferenciado.",
              "alt": "Página 7 do guia Como configurar o vale-combustível no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vale-combustivel-8.jpg",
              "legenda": "Página 8 de 18. MENU Vale Combustível - Perﬁl Deﬁnir o nome do perﬁl Quando ativo, serão gerados somente em dias de “Folga, Dsr ou Compensado”, quando não existir crédito regular. Se desabilitado, irá gerar os extras em conjunto com os créditos regulares, ou seja, o colaborador receberá 1 crédito regular de acordo com a parametrização do extra. Será gerado 1 Crédito Regular + 1 Crédito Extra. Selecionar o modelo do vale criado no slide anterior. Quando irá iniciar a vigência deste perﬁl criado Não é obrigatório cadastrar uma data ﬁm",
              "alt": "Página 8 do guia Como configurar o vale-combustível no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vale-combustivel-9.jpg",
              "legenda": "Página 9 de 18. MENU Vale Combustível - Perﬁl Data que irá iniciar o valor cadastrado do benefício. Valor que será pago por benefício O Campo está desabilitado, pois existe uma aba para esta demanda.",
              "alt": "Página 9 do guia Como configurar o vale-combustível no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vale-combustivel-10.jpg",
              "legenda": "Página 10 de 18. MENU Vale Combustível - Perﬁl Deﬁnir quantidade de horas mínimas para gerar o benefícios de hora extras Agora deverá selecionar qual o evento irá considerar as horas que foram deﬁnidas",
              "alt": "Página 10 do guia Como configurar o vale-combustível no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vale-combustivel-11.jpg",
              "legenda": "Página 11 de 18. MENU Vale Combustível - Perﬁl Data que irá iniciar o valor cadastrado do benefício. Valor que será pago por benefício",
              "alt": "Página 11 do guia Como configurar o vale-combustível no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vale-combustivel-12.jpg",
              "legenda": "Página 12 de 18. MENU Vale Combustível - Perﬁl Deﬁnir se o desconto será por dia ou percentual Selecionar se é Justiﬁcado ou Não Justiﬁcado Selecionar a situação de ausência que seja levado em consideração a aplicação do desconto",
              "alt": "Página 12 do guia Como configurar o vale-combustível no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vale-combustivel-13.jpg",
              "legenda": "Página 13 de 18. MENU Vale Combustível - Período Todos os colaboradores cadastrados na plataforma serão vinculados a este perﬁl, de forma automática e obrigatória. Mesmo com o Perﬁl Global cadastrado, podemos criar um perﬁl de exceção para que em determinado posto haja um cálculo diferenciado.",
              "alt": "Página 13 do guia Como configurar o vale-combustível no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vale-combustivel-14.jpg",
              "legenda": "Página 14 de 18. MENU Vale Combustível - Período Para onde o sistema irá olhar para considerar os dias de escala/horas trabalhas para pagamento do benefícios Deﬁnir nome Se está aberta, fechado ou cancelado Para onde o sistema irá olhar para descontar/paga r extra",
              "alt": "Página 14 do guia Como configurar o vale-combustível no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vale-combustivel-15.jpg",
              "legenda": "Página 15 de 18. MENU Vale Combustível - Período Pode deﬁnir uma data de entrega para o fornecedor Data que deverá ser creditado no cartão do colaborador",
              "alt": "Página 15 do guia Como configurar o vale-combustível no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vale-combustivel-16.jpg",
              "legenda": "Página 16 de 18. Vale Combustível - Lançamentos MENU Informe o nome do Colaborador. Analisar marcações de ponto. Analisar lançamentos de Ausência do período. Lançamento Manual. E qual período de apuração você irá realizar o lançamento.",
              "alt": "Página 16 do guia Como configurar o vale-combustível no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vale-combustivel-17.jpg",
              "legenda": "Página 17 de 18. MENU Vale Combustível - Lançamentos Data de referência que será feito o lançamento. Quantidade de benefícios que será creditado. Informe o motivo no qual está realizando a ação. Valor que será creditado Se será Crédito ou Débito",
              "alt": "Página 17 do guia Como configurar o vale-combustível no Nexti Plus?"
            },
            {
              "src": "assets/telas/nexti-plus-vale-combustivel-18.jpg",
              "legenda": "Página 18 de 18. Obrigado! nexti.com",
              "alt": "Página 18 do guia Como configurar o vale-combustível no Nexti Plus?"
            }
          ]
        }
      ],
      "fonteTelas": "Guia Prático Nexti Plus",
      "atencao": [],
      "campos": [],
      "checklist": [],
      "faq": [],
      "materiais": [
        {
          "titulo": "Guia Prático Nexti Plus: Vale-combustível",
          "url": "materiais/nexti-plus-vale-combustivel.pdf",
          "tipo": "PDF"
        }
      ],
      "relacionadas": [
        "ori-0054",
        "ori-0055",
        "ori-0056",
        "ori-0057"
      ]
    }
  ],
  "atalhos": [
    "ori-0001",
    "ori-0010",
    "ori-0017",
    "ori-0034"
  ],
  "rascunhosOmitidos": 0
};
