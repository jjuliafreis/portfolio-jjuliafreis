import { useState } from "react";
import { Link } from "react-router-dom";
import { Copy, FileText, LayoutGrid, MapPin } from "lucide-react";
import { Pagina } from "../componentes/Pagina";
import { BotaoLink } from "../componentes/Botao";
import { Abas, idDaAba, idDoPainel } from "../componentes/Abas";
import { IconeRede, IconeTecnologia } from "../componentes/Icones";
import { Tecnologias } from "../componentes/ListaDeProjetos";
import { usarCopiarEmail } from "../ganchos/usarCopiarEmail";
import { perfil, redes } from "../dados/perfil";
import { stack } from "../dados/stack";
import { projetos } from "../dados/projetos";
import { experiencias, formacao } from "../dados/trajetoria";

export function Inicio() {
  const [grupo, setGrupo] = useState(stack[0].id);
  const grupoAtivo = stack.find((g) => g.id === grupo) ?? stack[0];
  const destaques = projetos.filter((p) => p.destaque);
  const estagio = experiencias.find((e) => e.tecnologia);
  const copiarEmail = usarCopiarEmail();

  return (
    <Pagina className="pagina--inicio">
      {/* Abertura */}
      <section className="hero" aria-labelledby="hero-nome">
        <div className="hero__texto">
          {perfil.disponivel && (
            <p className="disponivel">
              <span className="disponivel__ponto" aria-hidden="true" />
              Disponível para novas oportunidades
            </p>
          )}
          <h1 id="hero-nome" className="hero__nome">
            {perfil.nome}
          </h1>
          <p className="hero__cargo">{perfil.cargo}</p>
          <p className="hero__resumo">{perfil.resumo}</p>
          <div className="hero__acoes">
            <BotaoLink para="/projetos">
              <LayoutGrid size={16} aria-hidden="true" />
              Ver projetos
            </BotaoLink>
            <BotaoLink para={perfil.curriculo} variante="secundario">
              <FileText size={16} aria-hidden="true" />
              Ver currículo
            </BotaoLink>
          </div>
          <div className="hero__rodape">
            <span className="hero__local">
              <MapPin size={16} aria-hidden="true" />
              {perfil.cidade}
            </span>
            <span className="hero__redes">
              {redes.map((r) => (
                <a key={r.nome} href={r.url} target="_blank" rel="noopener noreferrer" aria-label={r.nome}>
                  <IconeRede icone={r.icone} />
                </a>
              ))}
            </span>
            <Link to="/contato" className="link-seta">
              Entre em contato
            </Link>
          </div>
        </div>
        <div className="hero__foto">
          <span className="hero__forma" aria-hidden="true" />
          <img src="/img/julia.jpg" alt="Foto de Júlia Reis" width={913} height={909} fetchPriority="high" />
        </div>
      </section>

      {/* Tecnologias, com sub-abas por área */}
      <section className="secao" aria-labelledby="titulo-stack">
        <div className="secao__cabeca">
          <h2 id="titulo-stack" className="secao__titulo">
            Com o que eu construo
          </h2>
          <Link to="/sobre" className="link-seta">
            Mais sobre mim
          </Link>
        </div>
        <Abas
          grupo="stack"
          rotulo="Áreas de tecnologia"
          abas={stack.map((g) => ({ id: g.id, nome: g.nome }))}
          ativa={grupo}
          aoTrocar={setGrupo}
        />
        <div id={idDoPainel("stack")} role="tabpanel" aria-labelledby={idDaAba("stack", grupoAtivo.id)}>
          <ul key={grupoAtivo.id} className="grade-stack">
            {grupoAtivo.itens.map((t) => (
              <li key={t} className="grade-stack__item">
                <IconeTecnologia nome={t} tamanho={28} />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Projetos em destaque */}
      <section className="secao" aria-labelledby="titulo-destaques">
        <div className="secao__cabeca">
          <h2 id="titulo-destaques" className="secao__titulo">
            Projetos em destaque
          </h2>
          <Link to="/projetos" className="link-seta">
            Ver todos os {projetos.length} projetos
          </Link>
        </div>
        <div className="destaques">
          {destaques.map((p) => (
            <Link key={p.slug} to={`/projetos/${p.slug}`} className="destaque">
              <span className="destaque__papel">{p.papel}</span>
              <span className="destaque__nome">{p.nome}</span>
              <span className="destaque__resumo">{p.resumo}</span>
              <Tecnologias itens={p.tecnologias} />
              <span className="destaque__ver">Ver projeto</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Trajetória resumida */}
      <section className="secao" aria-labelledby="titulo-trajetoria">
        <div className="secao__cabeca">
          <h2 id="titulo-trajetoria" className="secao__titulo">
            Trajetória
          </h2>
          <Link to="/experiencia" className="link-seta">
            Ver trajetória completa
          </Link>
        </div>
        <dl className="resumo-trajetoria">
          {estagio && (
            <div className="resumo-trajetoria__linha">
              <dt>{estagio.periodo}</dt>
              <dd>
                <strong>{estagio.cargo}</strong>
                <span>
                  {estagio.empresa}, {estagio.modelo.toLowerCase()}
                </span>
              </dd>
            </div>
          )}
          {formacao.map((f) => (
            <div key={f.curso} className="resumo-trajetoria__linha">
              <dt>{f.periodo}</dt>
              <dd>
                <strong>{f.curso}</strong>
                <span>
                  {f.instituicao}. {f.situacao}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Chamada para contato */}
      <section className="chamada" aria-labelledby="titulo-chamada">
        <div className="chamada__conteudo">
          <h2 id="titulo-chamada" className="chamada__titulo">
            Vamos conversar?
          </h2>
          <p className="chamada__texto">
            Estou em busca da próxima oportunidade como desenvolvedora. Se você tem uma vaga, um projeto ou só quer
            trocar uma ideia, me chama.
          </p>
          <div className="chamada__acoes">
            <a className="chamada__email" href={`mailto:${perfil.email}`}>
              {perfil.email}
            </a>
            <button type="button" className="botao botao--claro" onClick={copiarEmail}>
              <Copy size={16} aria-hidden="true" />
              Copiar e-mail
            </button>
            <BotaoLink para="/contato" variante="claro-contorno">
              Enviar mensagem
            </BotaoLink>
          </div>
        </div>
      </section>
    </Pagina>
  );
}
