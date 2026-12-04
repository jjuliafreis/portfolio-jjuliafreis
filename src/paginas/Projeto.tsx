import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink, Lock } from "lucide-react";
import { Pagina } from "../componentes/Pagina";
import { BotaoLink } from "../componentes/Botao";
import { IconeGithub } from "../componentes/Icones";
import { Tecnologias } from "../componentes/ListaDeProjetos";
import { categorias, projetoPorSlug, projetos } from "../dados/projetos";
import { NaoEncontrada } from "./NaoEncontrada";

export function Projeto() {
  const { slug } = useParams();
  const projeto = projetoPorSlug(slug);
  if (!projeto) return <NaoEncontrada />;

  const indice = projetos.indexOf(projeto);
  const proximo = projetos[(indice + 1) % projetos.length];
  const categoria = categorias.find((c) => c.id === projeto.categoria);

  return (
    <Pagina titulo={projeto.nome}>
      <article className="projeto">
        <Link to={`/projetos?categoria=${projeto.categoria}`} className="voltar">
          <ArrowLeft size={16} aria-hidden="true" />
          Voltar para {categoria?.nome}
        </Link>

        <header className="projeto__cabeca">
          <h1 className="cabeca-pagina__titulo">{projeto.nome}</h1>
          <p className="projeto__resumo">{projeto.resumo}</p>
        </header>

        <dl className="projeto__ficha">
          <div>
            <dt>Categoria</dt>
            <dd>{categoria?.singular}</dd>
          </div>
          {projeto.papel && (
            <div>
              <dt>Meu papel</dt>
              <dd>{projeto.papel}</dd>
            </div>
          )}
          {projeto.ano && (
            <div>
              <dt>Ano</dt>
              <dd>{projeto.ano}</dd>
            </div>
          )}
          <div className="projeto__ficha-tecnologias">
            <dt>Tecnologias</dt>
            <dd>
              <Tecnologias itens={projeto.tecnologias} />
            </dd>
          </div>
        </dl>

        <div className="projeto__acoes">
          {projeto.site && (
            <BotaoLink para={projeto.site}>
              <ExternalLink size={16} aria-hidden="true" />
              Visitar o site
            </BotaoLink>
          )}
          {projeto.demo && (
            <BotaoLink para={projeto.demo}>
              <ExternalLink size={16} aria-hidden="true" />
              Ver funcionando
            </BotaoLink>
          )}
          {projeto.repositorio && (
            <BotaoLink para={projeto.repositorio} variante={projeto.demo || projeto.site ? "secundario" : "principal"}>
              <IconeGithub size={16} aria-hidden="true" />
              Ver o código
            </BotaoLink>
          )}
          {projeto.privado && (
            <p className="projeto__privado">
              <Lock size={16} aria-hidden="true" />
              O código deste projeto é privado.
            </p>
          )}
        </div>

        {projeto.imagem && (
          <figure className="projeto__imagem">
            <img src={projeto.imagem} alt={`Imagem do projeto ${projeto.nome}`} />
          </figure>
        )}

        {projeto.outrasImagens?.map((img) => (
          <figure key={img.src} className="projeto__imagem projeto__imagem--extra">
            <img src={img.src} alt={img.legenda} loading="lazy" decoding="async" />
            <figcaption>{img.legenda}</figcaption>
          </figure>
        ))}

        <div className="projeto__texto">
          {projeto.descricao.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          {projeto.destaques && (
            <>
              <h2 className="projeto__subtitulo">O que ele faz</h2>
              <ul className="projeto__destaques">
                {projeto.destaques.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </>
          )}
        </div>

        <Link to={`/projetos/${proximo.slug}`} className="proximo">
          <span className="proximo__rotulo">Próximo projeto</span>
          <span className="proximo__nome">{proximo.nome}</span>
        </Link>
      </article>
    </Pagina>
  );
}
