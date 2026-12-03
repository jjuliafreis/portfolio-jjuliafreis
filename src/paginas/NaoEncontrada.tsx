import { Pagina } from "../componentes/Pagina";
import { BotaoLink } from "../componentes/Botao";

export function NaoEncontrada() {
  return (
    <Pagina titulo="Página não encontrada" className="pagina--centro">
      <p className="aviso-pagina__codigo">404</p>
      <h1 className="cabeca-pagina__titulo">Essa página não existe</h1>
      <p className="aviso-pagina__texto">O endereço pode ter mudado. Os projetos e o contato continuam aqui.</p>
      <div className="hero__acoes">
        <BotaoLink para="/">Voltar ao início</BotaoLink>
        <BotaoLink para="/projetos" variante="secundario">
          Ver projetos
        </BotaoLink>
      </div>
    </Pagina>
  );
}

export function Obrigado() {
  return (
    <Pagina titulo="Mensagem enviada" className="pagina--centro">
      <h1 className="cabeca-pagina__titulo">Mensagem enviada</h1>
      <p className="aviso-pagina__texto">Obrigada pelo contato! Respondo no e-mail que você deixou.</p>
      <div className="hero__acoes">
        <BotaoLink para="/">Voltar ao início</BotaoLink>
        <BotaoLink para="/projetos" variante="secundario">
          Ver projetos
        </BotaoLink>
      </div>
    </Pagina>
  );
}
