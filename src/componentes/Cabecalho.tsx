import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, m } from "motion/react";
import { Menu, X } from "lucide-react";
import { perfil, redes } from "../dados/perfil";
import { IconeRede } from "./Icones";
import { curvaSaida, dur, molaSemQuique } from "../estilos/movimento";

export const rotas = [
  { para: "/", nome: "Início" },
  { para: "/sobre", nome: "Sobre" },
  { para: "/projetos", nome: "Projetos" },
  { para: "/experiencia", nome: "Trajetória" },
  { para: "/contato", nome: "Contato" },
];

export function Cabecalho() {
  const [aberto, setAberto] = useState(false);
  const [rolou, setRolou] = useState(false);
  const botaoMenu = useRef<HTMLButtonElement>(null);
  const { key: navegacao } = useLocation();

  // Fecha o menu a cada navegação (inclusive para a mesma página, por isso a chave e não o caminho)
  // e quando a tela cresce além do celular (o botão de fechar some).
  useEffect(() => setAberto(false), [navegacao]);

  useEffect(() => {
    const largo = window.matchMedia("(min-width: 861px)");
    const aoMudar = () => largo.matches && setAberto(false);
    largo.addEventListener("change", aoMudar);
    return () => largo.removeEventListener("change", aoMudar);
  }, []);

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 8);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  useEffect(() => {
    if (!aberto) return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAberto(false);
      botaoMenu.current?.focus();
    };
    // O menu cobre a tela: o que está embaixo sai do teclado e do leitor de tela enquanto ele está aberto.
    const atras = Array.from(document.querySelectorAll<HTMLElement>("main, footer, .pular"));
    atras.forEach((el) => (el.inert = true));
    document.addEventListener("keydown", aoTeclar);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", aoTeclar);
      document.body.style.overflow = "";
      atras.forEach((el) => (el.inert = false));
    };
  }, [aberto]);

  return (
    <header className={`cabecalho${rolou ? " cabecalho--rolou" : ""}`}>
      <div className="cabecalho__conteudo">
        <Link to="/" className="cabecalho__marca" aria-label={`${perfil.nome}, início`}>
          Júlia Reis<span className="cabecalho__ponto" aria-hidden="true" />
        </Link>

        <nav className="cabecalho__nav" aria-label="Principal">
          {rotas.slice(1).map((r) => (
            <NavLink key={r.para} to={r.para} className="cabecalho__link">
              {({ isActive }) => (
                <>
                  {isActive && (
                    <m.span
                      layoutId="indicador-nav"
                      className="cabecalho__indicador"
                      transition={molaSemQuique}
                    />
                  )}
                  <span className="cabecalho__texto">{r.nome}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <button
          ref={botaoMenu}
          type="button"
          className="cabecalho__menu"
          aria-expanded={aberto}
          aria-controls="menu-celular"
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          onClick={() => setAberto((v) => !v)}
        >
          {aberto ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {aberto && (
          <m.div
            id="menu-celular"
            className="menu-celular"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0, transition: { duration: dur.base, ease: curvaSaida } }}
            exit={{ opacity: 0, transition: { duration: dur.rapida } }}
          >
            <nav aria-label="Menu do celular">
              {rotas.map((r) => (
                <NavLink
                  key={r.para}
                  to={r.para}
                  end={r.para === "/"}
                  className="menu-celular__link"
                  onClick={() => setAberto(false)}
                >
                  {r.nome}
                </NavLink>
              ))}
            </nav>
            <div className="menu-celular__redes">
              {redes.map((r) => (
                <a key={r.nome} href={r.url} target="_blank" rel="noopener noreferrer" aria-label={r.nome}>
                  <IconeRede icone={r.icone} tamanho={22} />
                </a>
              ))}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
