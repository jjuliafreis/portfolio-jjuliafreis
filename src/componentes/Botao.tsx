import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type Variante = "principal" | "secundario" | "claro-contorno";

type Props = {
  para: string;
  children: ReactNode;
  variante?: Variante;
  externo?: boolean;
  className?: string;
};

// Botão com cara de botão que navega. Interno usa o roteador; externo abre em outra aba.
export function BotaoLink({ para, children, variante = "principal", externo, className }: Props) {
  const classe = `botao botao--${variante}${className ? ` ${className}` : ""}`;
  if (externo || /^(https?:|mailto:)/.test(para)) {
    const novaAba = para.startsWith("http");
    return (
      <a className={classe} href={para} {...(novaAba ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link className={classe} to={para}>
      {children}
    </Link>
  );
}
