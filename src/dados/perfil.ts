// Fonte única dos dados pessoais. Tudo que aparece em mais de uma tela sai daqui.

export const perfil = {
  nome: "Júlia Reis",
  cargo: "Desenvolvedora full-stack",
  cidade: "Nova Ponte, MG",
  disponivel: true,
  resumo:
    "Estudante de Sistemas de Informação, com estágio em Desenvolvimento de Sistemas concluído em 2026. Construo aplicações de ponta a ponta: front-end, back-end, mobile e banco de dados.",
  email: "jubsr4199@gmail.com",
  curriculo: "https://drive.google.com/drive/folders/1Opk2MDCBRztwUkEsWP5cVOaRuFrQkq6x?usp=sharing",
  site: "https://jjuliafreis.vercel.app",
} as const;

export type Rede = {
  nome: string;
  rotulo: string;
  url: string;
  icone: "linkedin" | "github" | "instagram" | "discord" | "email";
};

export const redes: Rede[] = [
  { nome: "LinkedIn", rotulo: "in/júlia-reis", url: "https://www.linkedin.com/in/j%C3%BAlia-reis-aab9732ba/", icone: "linkedin" },
  { nome: "GitHub", rotulo: "jjuliafreis", url: "https://github.com/jjuliafreis", icone: "github" },
  { nome: "Instagram", rotulo: "@juliafreis1", url: "https://www.instagram.com/juliafreis1", icone: "instagram" },
  { nome: "Discord", rotulo: "Perfil no Discord", url: "https://discord.com/users/939564007424131104", icone: "discord" },
];

export const sobre = {
  paragrafos: [
    "Desde cedo a tecnologia despertou minha curiosidade. Começou com os jogos online, que eram mais que diversão: eram um jeito de entender como as coisas funcionam por trás da tela. Foi ali que percebi que queria criar, e não só usar.",
    "Hoje estudo Sistemas de Informação na Universidade de Uberaba. Em 2026 fiz estágio em Desenvolvimento de Sistemas na Índice Digital, criando funcionalidades, corrigindo erros, testando e documentando sistemas.",
    "Antes da tecnologia, trabalhei na área administrativa da Usina Uberaba e da Prefeitura de Nova Ponte. Dessas experiências vieram a organização, a responsabilidade e o olhar analítico que levo para cada linha de código.",
    "E quando não estou programando, é bem provável que esteja em algum jogo online. Eles continuam sendo parte do que me trouxe até aqui.",
  ],
  idiomas: [
    { idioma: "Português", nivel: "Nativo" },
    { idioma: "Inglês", nivel: "Intermediário" },
  ],
  competencias: [
    "Proatividade",
    "Autodidata",
    "Resolução de problemas",
    "Trabalho em equipe",
    "Boa comunicação",
    "Pensamento lógico",
    "Adaptabilidade",
    "Organização",
    "Responsabilidade",
    "Gestão de tempo",
    "Capacidade analítica",
    "Criatividade",
    "Comprometimento",
  ],
};
