import { FileText, Mail } from "lucide-react";
import { Pagina } from "../componentes/Pagina";
import { BotaoLink } from "../componentes/Botao";
import { IconeTecnologia } from "../componentes/Icones";
import { perfil, sobre } from "../dados/perfil";
import { stack } from "../dados/stack";

export function Sobre() {
  return (
    <Pagina titulo="Sobre">
      <section className="sobre">
        <div className="sobre__texto">
          <h1 className="cabeca-pagina__titulo">Sobre mim</h1>
          {sobre.paragrafos.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <div className="hero__acoes">
            <BotaoLink para={perfil.curriculo}>
              <FileText size={16} aria-hidden="true" />
              Ver currículo
            </BotaoLink>
            <BotaoLink para="/contato" variante="secundario">
              <Mail size={16} aria-hidden="true" />
              Entrar em contato
            </BotaoLink>
          </div>
        </div>
        <figure className="sobre__foto">
          <img src="/img/julia.jpg" alt="Foto de Júlia Reis" width={913} height={909} />
        </figure>
      </section>

      <section className="secao" aria-labelledby="titulo-tecnologias">
        <h2 id="titulo-tecnologias" className="secao__titulo">
          Tecnologias
        </h2>
        <div className="stack-completa">
          {stack.map((g) => (
            <div key={g.id} className="stack-completa__grupo">
              <h3 className="stack-completa__nome">{g.nome}</h3>
              <ul>
                {g.itens.map((t) => (
                  <li key={t}>
                    <IconeTecnologia nome={t} tamanho={18} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="secao secao--dupla">
        <div>
          <h2 className="secao__titulo">Competências</h2>
          <ul className="competencias">
            {sobre.competencias.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="secao__titulo">Idiomas</h2>
          <dl className="idiomas">
            {sobre.idiomas.map((i) => (
              <div key={i.idioma}>
                <dt>{i.idioma}</dt>
                <dd>{i.nivel}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </Pagina>
  );
}
