import { Link } from "react-router-dom";
import { Lock } from "lucide-react";
import type { Projeto } from "../dados/projetos";
import { IconeTecnologia } from "./Icones";

export function Tecnologias({ itens, limite }: { itens: string[]; limite?: number }) {
  const visiveis = limite ? itens.slice(0, limite) : itens;
  const resto = itens.length - visiveis.length;
  return (
    <ul className="tecnologias" aria-label="Tecnologias">
      {visiveis.map((t) => (
        <li key={t} className="tecnologias__item">
          <IconeTecnologia nome={t} tamanho={14} />
          {t}
        </li>
      ))}
      {resto > 0 && <li className="tecnologias__item tecnologias__item--resto">mais {resto}</li>}
    </ul>
  );
}

// Lista de projetos em linhas: ano, nome e resumo, tecnologias e a miniatura quando existe.
export function ListaDeProjetos({ projetos }: { projetos: Projeto[] }) {
  return (
    <ol className="lista-projetos">
      {projetos.map((p) => (
        <li key={p.slug}>
          <Link to={`/projetos/${p.slug}`} className="linha-projeto">
            <span className="linha-projeto__ano">{p.ano ?? "Sem data"}</span>
            <span className="linha-projeto__corpo">
              <span className="linha-projeto__nome">
                {p.nome}
                {p.privado && (
                  <span className="linha-projeto__selo">
                    <Lock size={12} aria-hidden="true" />
                    Código privado
                  </span>
                )}
              </span>
              <span className="linha-projeto__resumo">{p.resumo}</span>
              <Tecnologias itens={p.tecnologias} limite={4} />
            </span>
            {p.imagem ? (
              <img className="linha-projeto__imagem" src={p.imagem} alt="" loading="lazy" decoding="async" />
            ) : (
              <span className="linha-projeto__imagem linha-projeto__imagem--vazia" aria-hidden="true">
                <IconeTecnologia nome={p.tecnologias[0]} tamanho={32} />
              </span>
            )}
          </Link>
        </li>
      ))}
    </ol>
  );
}
