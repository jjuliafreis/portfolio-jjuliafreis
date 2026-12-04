import type { IconType } from "react-icons";
import { FaLinkedin } from "react-icons/fa";
import { TbBrandCSharp } from "react-icons/tb";
import {
  SiAngular,
  SiCss,
  SiDart,
  SiDiscord,
  SiDocker,
  SiDotnet,
  SiExpo,
  SiExpress,
  SiFlutter,
  SiGit,
  SiGithub,
  SiGooglemaps,
  SiHtml5,
  SiInstagram,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenjdk,
  SiPhp,
  SiPhpmyadmin,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si";
import { Mail, Network, Send } from "lucide-react";
import type { Rede } from "../dados/perfil";

// Ícone de cada tecnologia, pelo nome usado nos dados. Nome sem ícone cai num genérico, nunca some.
const porTecnologia: Record<string, IconType> = {
  React: SiReact,
  "Next.js": SiNextdotjs,
  "React Native": SiReact,
  Angular: SiAngular,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  HTML: SiHtml5,
  CSS: SiCss,
  Expo: SiExpo,
  Flutter: SiFlutter,
  Dart: SiDart,
  "Node.js": SiNodedotjs,
  Express: SiExpress,
  PHP: SiPhp,
  "C#": TbBrandCSharp,
  ".NET": SiDotnet,
  Java: SiOpenjdk,
  Python: SiPython,
  Vue: SiVuedotjs,
  MySQL: SiMysql,
  PostgreSQL: SiPostgresql,
  phpMyAdmin: SiPhpmyadmin,
  Git: SiGit,
  Docker: SiDocker,
  Postman: SiPostman,
  "Google Maps": SiGooglemaps,
};

export function IconeTecnologia({ nome, tamanho = 20 }: { nome: string; tamanho?: number }) {
  const Icone = porTecnologia[nome];
  if (Icone) return <Icone size={tamanho} aria-hidden="true" />;
  if (nome === "SMTP") return <Send size={tamanho} aria-hidden="true" />;
  return <Network size={tamanho} aria-hidden="true" />;
}

const porRede: Record<Exclude<Rede["icone"], "email">, IconType> = {
  linkedin: FaLinkedin,
  github: SiGithub,
  instagram: SiInstagram,
  discord: SiDiscord,
};

export function IconeRede({ icone, tamanho = 20 }: { icone: Rede["icone"]; tamanho?: number }) {
  if (icone === "email") return <Mail size={tamanho} aria-hidden="true" />;
  const Icone = porRede[icone];
  return <Icone size={tamanho} aria-hidden="true" />;
}

export { SiGithub as IconeGithub };
