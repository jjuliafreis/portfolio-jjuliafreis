// Todos os projetos do portfólio. O slug vira a rota /projetos/<slug>.
// Ano: o do último envio ao GitHub (Kura e Unites: o do trabalho; Unites sem ano porque não foi informado).

export type Categoria = "profissional" | "academico" | "estudo";

export type Projeto = {
  slug: string;
  nome: string;
  resumo: string;
  descricao: string[];
  destaques?: string[];
  papel?: string;
  categoria: Categoria;
  ano?: number;
  tecnologias: string[];
  imagem?: string;
  /** Imagens a mais, mostradas na página do projeto abaixo da principal. */
  outrasImagens?: { src: string; legenda: string }[];
  repositorio?: string;
  demo?: string;
  site?: string;
  privado?: boolean;
  /** Aparece nos destaques da página inicial (a grade tem 2 colunas). */
  destaque?: boolean;
};

export const categorias: { id: Categoria | "todos"; nome: string; singular: string }[] = [
  { id: "todos", nome: "Todos", singular: "Todos" },
  { id: "profissional", nome: "Profissionais", singular: "Profissional" },
  { id: "academico", nome: "Acadêmicos e pessoais", singular: "Acadêmico ou pessoal" },
  { id: "estudo", nome: "Estudos", singular: "Estudo" },
];

const gh = (repo: string) => `https://github.com/jjuliafreis/${repo}`;

export const projetos: Projeto[] = [
  {
    slug: "kura",
    nome: "Kura",
    resumo: "Aplicativo de medicação e cuidado em família, para idosos e seus cuidadores.",
    descricao: [
      "O Kura ajuda famílias a cuidarem da medicação de quem amam. A pessoa recebe o lembrete na hora da dose, e quem cuida acompanha tudo de longe, com o nível de acesso que a família definir.",
      "Trabalhei no desenvolvimento full-stack: do aplicativo em React Native com Expo à API em Node.js com banco MySQL.",
    ],
    destaques: [
      "Lembretes de dose e notificações",
      "Controle de estoque de remédios",
      "Painel do cuidador com níveis de permissão",
      "Alerta de SOS",
      "Relatório em PDF para o médico",
      "Login com Google e e-mails por SMTP",
    ],
    papel: "Desenvolvimento full-stack",
    categoria: "profissional",
    ano: 2026,
    tecnologias: ["React Native", "Expo", "Node.js", "MySQL"],
    imagem: "/img/projetos/kura.jpg",
    destaque: true,
    privado: true,
  },
  {
    slug: "unites",
    nome: "Unites",
    resumo: "Plataforma de gestão para empresas com equipes externas.",
    descricao: [
      "A Unites reúne num só sistema a rotina de empresas que têm gente em campo: ponto, visitas, contratação, financeiro e documentos.",
      "Atuei no desenvolvimento em PHP do sistema, com banco MySQL administrado pelo phpMyAdmin, e também desenvolvi a landing page da Unites.",
    ],
    destaques: [
      "Ponto digital e gestão de visitas",
      "Recrutamento e colaboradores CLT e PJ",
      "Financeiro, pagamento em lote e boletos",
      "Documentos com assinatura digital",
      "Kanban de processos e relatórios",
      "Integrações com Google Maps, SMTP e chat com suporte de IA",
      "Landing page institucional da Unites",
    ],
    papel: "Desenvolvimento da plataforma em PHP e da landing page",
    categoria: "profissional",
    tecnologias: ["PHP", "MySQL", "phpMyAdmin"],
    imagem: "/img/projetos/unites.jpg",
    outrasImagens: [{ src: "/img/projetos/unites-landing.jpg", legenda: "Landing page da Unites" }],
    destaque: true,
    site: "https://unites.com.br",
  },
  {
    slug: "indice-digital",
    nome: "Landing page da Índice Digital",
    resumo: "Site institucional da Índice Digital, empresa de sistemas, automação e sustentabilidade.",
    descricao: [
      "A landing page apresenta a Índice Digital: serviços de desenvolvimento de sistemas, automação de processos e análise de dados, números da empresa, depoimentos de clientes e o caminho para falar com a equipe.",
      "Atuei no desenvolvimento do site durante o estágio na Índice Digital.",
    ],
    papel: "Desenvolvimento front-end",
    categoria: "profissional",
    ano: 2026,
    tecnologias: ["Next.js", "React"],
    imagem: "/img/projetos/indice-digital.jpg",
    site: "https://indicedgt.com.br/inicio",
  },
  {
    slug: "intuitive-care",
    nome: "Desafios Intuitive Care",
    resumo: "Teste de estágio em quatro desafios: integração, transformação de dados, SQL e API com interface web.",
    descricao: [
      "Solução completa do teste de estágio da Intuitive Care. Uma aplicação Java baixa e consolida, pela API pública da ANS, os demonstrativos contábeis dos últimos três trimestres; outra valida, enriquece e agrega esses dados.",
      "Os scripts SQL rodam em PostgreSQL ou MySQL, e o último desafio entrega uma API em Python com interface em Vue 3.",
    ],
    categoria: "academico",
    ano: 2026,
    tecnologias: ["Java", "Python", "Vue", "PostgreSQL", "MySQL"],
    repositorio: gh("intuitive-care-challenges"),
  },
  {
    slug: "sales-web-mvc",
    nome: "Sales Web MVC",
    resumo: "Sistema web de vendas em ASP.NET Core MVC, com departamentos, vendedores e registros de venda.",
    descricao: [
      "Aplicação web no padrão MVC com cadastro de departamentos e vendedores e o registro das vendas, com status por venda.",
      "Projeto para aprofundar C#, .NET e a separação entre modelo, controlador e visão.",
    ],
    categoria: "academico",
    ano: 2026,
    tecnologias: ["C#", ".NET", "HTML", "CSS"],
    repositorio: gh("workshop-asp-net-core-mvc"),
  },
  {
    slug: "xadrez-console",
    nome: "Xadrez no console",
    resumo: "Jogo de xadrez no terminal, com tabuleiro e peças modelados em orientação a objetos.",
    descricao: [
      "Partida de xadrez jogada no terminal. Tabuleiro, posições e cada peça (rei, dama, bispo, cavalo, torre e peão) são classes próprias, com exceções específicas para jogada inválida.",
      "Um exercício de orientação a objetos em C#: herança, encapsulamento e regras de negócio bem separadas.",
    ],
    categoria: "academico",
    ano: 2026,
    tecnologias: ["C#", ".NET"],
    repositorio: gh("xadrez-console"),
  },
  {
    slug: "minhas-tarefas-react",
    nome: "Minhas Tarefas (React)",
    resumo: "Lista de tarefas em React e TypeScript, com filtros e tudo salvo no navegador.",
    descricao: [
      "Adicionar, concluir, editar e remover tarefas, com confirmação antes de excluir. A lista filtra entre todas, pendentes e concluídas e mostra quantas ainda faltam.",
      "As tarefas continuam lá mesmo depois de fechar a página, guardadas no localStorage.",
    ],
    categoria: "academico",
    ano: 2026,
    tecnologias: ["React", "TypeScript", "CSS"],
    repositorio: gh("uniube-tasks"),
  },
  {
    slug: "minhas-tarefas-flutter",
    nome: "Minhas Tarefas (Flutter)",
    resumo: "App de tarefas por dia, com cadastro, login e calendário.",
    descricao: [
      "A pessoa cria a conta, entra, escolhe um dia no calendário e organiza as tarefas daquele dia. As pendentes aparecem primeiro, depois as concluídas, cada grupo em ordem alfabética.",
      "Login e tarefas ficam salvos no próprio aparelho com shared_preferences.",
    ],
    categoria: "academico",
    ano: 2026,
    tecnologias: ["Flutter", "Dart"],
    repositorio: gh("uniube-flutter"),
  },
  {
    slug: "gerador-de-certificados",
    nome: "Gerador de certificados",
    resumo: "Crie, personalize e baixe certificados direto no navegador.",
    descricao: [
      "Feito no curso intensivo de Angular da Rocketseat. Dá para adicionar e remover certificados, ajustar cores, fontes e logos, incluir tecnologias e baixar o resultado pronto.",
    ],
    categoria: "estudo",
    ano: 2025,
    tecnologias: ["Angular", "TypeScript", "HTML", "CSS"],
    imagem: "/img/projetos/gerador-certificado.jpg",
    repositorio: gh("gerador-certificado"),
    demo: "https://geradorcertificadorockt.netlify.app/",
  },
  {
    slug: "devlinks",
    nome: "DevLinks",
    resumo: "Página de links pessoais, feita no curso Discover da Rocketseat.",
    descricao: [
      "Uma página para reunir links de forma prática, com HTML, CSS e JavaScript. Foi onde aprendi a usar o DevTools do navegador para testar e ajustar cada detalhe em tempo real.",
    ],
    categoria: "estudo",
    ano: 2024,
    tecnologias: ["HTML", "CSS", "JavaScript"],
    imagem: "/img/projetos/discover.jpg",
    repositorio: gh("rocketseat-discover"),
    demo: "https://jjuliafreis.github.io/rocketseat-discover/",
  },
  {
    slug: "nlw-17",
    nome: "Metas no terminal (NLW 17)",
    resumo: "Gerenciador de metas pela linha de comando, em Node.js.",
    descricao: [
      "Cadastrar objetivos, marcar o que foi feito e acompanhar o progresso direto no terminal. Sem interface gráfica: foco em lógica, manipulação de dados e entrada do usuário.",
    ],
    categoria: "estudo",
    ano: 2024,
    tecnologias: ["JavaScript", "Node.js"],
    repositorio: gh("nlw-17"),
  },
  {
    slug: "nlw-experts",
    nome: "Quiz (NLW Experts)",
    resumo: "Questionário com contagem de acertos em tempo real.",
    descricao: [
      "Cada resposta mostra na hora se acertou ou errou, e o placar se atualiza sozinho. Feito em JavaScript, HTML e CSS puros, sem framework.",
    ],
    categoria: "estudo",
    ano: 2024,
    tecnologias: ["JavaScript", "HTML", "CSS"],
    imagem: "/img/projetos/nlw-experts.jpg",
    repositorio: gh("nlw-experts"),
    demo: "https://jjuliafreis.github.io/nlw-experts/",
  },
  {
    slug: "nlw-setup",
    nome: "Habits (NLW Setup)",
    resumo: "Acompanhamento diário de hábitos, com retorno visual a cada dia.",
    descricao: [
      "Adicionar hábitos, marcar como feitos e ver o que ainda está pendente, dia a dia. Manipulação do DOM, eventos e layout responsivo com JavaScript puro.",
    ],
    categoria: "estudo",
    ano: 2023,
    tecnologias: ["JavaScript", "HTML", "CSS"],
    imagem: "/img/projetos/nlw-setup.jpg",
    repositorio: gh("nlw-setup"),
  },
  {
    slug: "nlw-esports",
    nome: "NLW eSports",
    resumo: "Página gamer com streamers, jogos e redes favoritas.",
    descricao: [
      "Uma vitrine dos meus jogos e streamers favoritos, adaptada para computador e celular. Juntou código e hobby no mesmo projeto.",
    ],
    categoria: "estudo",
    ano: 2022,
    tecnologias: ["HTML", "CSS", "JavaScript"],
    imagem: "/img/projetos/nlw-esports.jpg",
    repositorio: gh("nlw-esports"),
    demo: "https://jjuliafreis.github.io/nlw-esports/",
  },
  {
    slug: "explorer-lab",
    nome: "Cartão de crédito (Explorer Lab)",
    resumo: "Validação de cartão com pré-visualização animada em tempo real.",
    descricao: [
      "O número digitado é validado e aparece num cartão animado na tela, que muda conforme a bandeira. Primeiro contato com Node.js e NPM para gerenciar dependências.",
    ],
    categoria: "estudo",
    ano: 2022,
    tecnologias: ["JavaScript", "HTML", "CSS", "Node.js"],
    imagem: "/img/projetos/explorer-lab.jpg",
    repositorio: gh("explorer-lab"),
  },
  {
    slug: "maratona-1",
    nome: "Bola de cristal (Maratona 1.0)",
    resumo: "Uma bola de cristal que responde perguntas ao acaso.",
    descricao: [
      "O primeiro projeto da maratona Explorer da Rocketseat: lógica de programação, eventos e manipulação do DOM numa página divertida.",
    ],
    categoria: "estudo",
    ano: 2022,
    tecnologias: ["HTML", "CSS", "JavaScript"],
    repositorio: gh("rocketseat-maratona-explorer"),
    demo: "https://jjuliafreis.github.io/rocketseat-maratona-explorer/",
  },
  {
    slug: "maratona-2",
    nome: "Primeiro site (Maratona 2.0)",
    resumo: "Página simples com links úteis, focada em HTML semântico.",
    descricao: [
      "Fundamentos de HTML e CSS: semântica, classes, identificadores e estilização básica. A base para tudo o que veio depois.",
    ],
    categoria: "estudo",
    ano: 2022,
    tecnologias: ["HTML", "CSS"],
    repositorio: gh("rocketseat-maratona-2.0"),
    demo: "https://jjuliafreis.github.io/rocketseat-maratona-2.0/",
  },
  {
    slug: "maratona-3",
    nome: "Cardápio de cafeteria (Maratona 3.0)",
    resumo: "Cardápio digital com cafés, comidas, preços e horários.",
    descricao: [
      "Um site de cafeteria com bebidas, comidas, valores e horário de funcionamento. Prática de listas, hierarquia de títulos, tipografia e espaçamento.",
    ],
    categoria: "estudo",
    ano: 2022,
    tecnologias: ["HTML", "CSS"],
    repositorio: gh("rocketseat-maratona-3.0"),
  },
];

export const projetoPorSlug = (slug: string | undefined) => projetos.find((p) => p.slug === slug);
