// Experiência, formação e certificações, na ordem do currículo (mais recente primeiro).

export type Experiencia = {
  cargo: string;
  empresa: string;
  periodo: string;
  local: string;
  modelo: string;
  atividades: string[];
  tecnologia?: boolean;
};

export const experiencias: Experiencia[] = [
  {
    cargo: "Estagiária em Desenvolvimento de Sistemas",
    empresa: "Índice Digital",
    periodo: "Abr 2026 a nov 2026",
    local: "Betim, MG",
    modelo: "Remoto",
    tecnologia: true,
    atividades: [
      "Desenvolvimento e manutenção de sistemas e aplicações, com criação e implementação de funcionalidades.",
      "Correção de erros, testes de software, organização de código e documentação técnica.",
      "Participação em projetos da área de programação e suporte às demandas internas da equipe de tecnologia.",
    ],
  },
  {
    cargo: "Assistente Administrativa",
    empresa: "Prefeitura Municipal de Nova Ponte",
    periodo: "Jan 2025 a jul 2025",
    local: "Nova Ponte, MG",
    modelo: "Presencial",
    atividades: [
      "Organização e criação de documentos e processos, atendimento ao público e apoio à gestão de pessoas.",
      "Elaboração e controle de planilhas, com uso diário do pacote Office.",
    ],
  },
  {
    cargo: "Assistente Administrativa",
    empresa: "Usina Uberaba",
    periodo: "Jul 2024 a ago 2024",
    local: "Uberaba, MG",
    modelo: "Presencial",
    atividades: [
      "Criação e organização de documentos, digitalização e arquivamento.",
      "Elaboração de rotinas e manuais administrativos e padronização de processos internos.",
    ],
  },
  {
    cargo: "Aprendiz Mecânica de Manutenção de Máquinas em Geral",
    empresa: "Usina Uberaba",
    periodo: "Jun 2023 a jul 2024",
    local: "Nova Ponte, MG",
    modelo: "Presencial",
    atividades: ["Manutenção preventiva e corretiva, leitura de manuais técnicos e normas de segurança."],
  },
];

export const formacao = [
  {
    curso: "Bacharelado em Sistemas de Informação",
    instituicao: "Universidade de Uberaba",
    periodo: "Fev 2024 até hoje",
    situacao: "Conclusão prevista em 2028",
  },
];

export type Certificacao = { nome: string; emissor: string; ano: number };

export const certificacoes: Certificacao[] = [
  { nome: "C# Completo", emissor: "Nelio Alves", ano: 2026 },
  { nome: "C# Introdutório", emissor: "Nelio Alves", ano: 2026 },
  { nome: "Banco de Dados SQL do Zero ao Avançado", emissor: "André Iacono", ano: 2026 },
  { nome: "Angular, curso introdutório", emissor: "Rocketseat", ano: 2025 },
  { nome: "Minicurso de Python", emissor: "Rocketseat", ano: 2025 },
  { nome: "NLW Pocket: JavaScript", emissor: "Rocketseat", ano: 2024 },
  { nome: "Discover", emissor: "Rocketseat", ano: 2024 },
];
