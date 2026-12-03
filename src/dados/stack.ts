// Tecnologias, agrupadas como no currículo. O nome de cada item liga ao ícone em componentes/Icones.tsx.

export type GrupoStack = {
  id: string;
  nome: string;
  itens: string[];
};

export const stack: GrupoStack[] = [
  { id: "front", nome: "Front-end", itens: ["React", "Angular", "TypeScript", "JavaScript", "HTML", "CSS"] },
  { id: "mobile", nome: "Mobile", itens: ["React Native", "Expo"] },
  { id: "back", nome: "Back-end", itens: ["Node.js", "Express", "PHP", "C#", ".NET"] },
  { id: "dados", nome: "Bancos de dados", itens: ["MySQL", "PostgreSQL", "phpMyAdmin"] },
  { id: "ferramentas", nome: "Ferramentas", itens: ["Git", "Docker", "Postman", "REST APIs", "SMTP", "Google Maps"] },
];
