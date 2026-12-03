import { Link } from "react-router-dom";
import { perfil, redes } from "../dados/perfil";
import { rotas } from "./Cabecalho";
import { IconeRede } from "./Icones";

export function Rodape() {
  return (
    <footer className="rodape">
      <div className="rodape__conteudo">
        <div className="rodape__assinatura">
          <Link to="/" className="rodape__nome">
            Júlia Reis<span className="cabecalho__ponto" aria-hidden="true" />
          </Link>
          <p>{perfil.cargo}</p>
          <a className="rodape__email" href={`mailto:${perfil.email}`}>
            {perfil.email}
          </a>
        </div>

        <nav className="rodape__coluna" aria-label="Páginas">
          <h2 className="rodape__titulo">Páginas</h2>
          {rotas.map((r) => (
            <Link key={r.para} to={r.para}>
              {r.nome}
            </Link>
          ))}
        </nav>

        <div className="rodape__coluna">
          <h2 className="rodape__titulo">Redes</h2>
          {redes.map((r) => (
            <a key={r.nome} href={r.url} target="_blank" rel="noopener noreferrer" className="rodape__rede">
              <IconeRede icone={r.icone} tamanho={16} />
              {r.nome}
            </a>
          ))}
        </div>
      </div>
      <p className="rodape__direitos">
        © {new Date().getFullYear()} Júlia Reis. Feito com React.
      </p>
    </footer>
  );
}
