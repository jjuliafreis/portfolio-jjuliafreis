import { createBrowserRouter, Outlet, RouterProvider, ScrollRestoration } from "react-router-dom";
import { LazyMotion, MotionConfig } from "motion/react";

const recursosDeMovimento = () => import("./movimento").then((r) => r.default);
import { Cabecalho } from "./componentes/Cabecalho";
import { Rodape } from "./componentes/Rodape";
import { ProvedorDeAviso } from "./componentes/Aviso";
import { Inicio } from "./paginas/Inicio";
import { Sobre } from "./paginas/Sobre";
import { Projetos } from "./paginas/Projetos";
import { Projeto } from "./paginas/Projeto";
import { Trajetoria } from "./paginas/Trajetoria";
import { Contato } from "./paginas/Contato";
import { NaoEncontrada, Obrigado } from "./paginas/NaoEncontrada";

function Estrutura() {
  return (
    <>
      <a
        href="#conteudo"
        className="pular"
        onClick={(e) => {
          // Leva o foco ao conteúdo sem pôr # na URL.
          e.preventDefault();
          document.getElementById("conteudo")?.focus();
        }}
      >
        Pular para o conteúdo
      </a>
      <Cabecalho />
      <Outlet />
      <Rodape />
      <ScrollRestoration />
    </>
  );
}

const roteador = createBrowserRouter([
  {
    element: <Estrutura />,
    children: [
      { path: "/", element: <Inicio /> },
      { path: "/sobre", element: <Sobre /> },
      { path: "/projetos", element: <Projetos /> },
      { path: "/projetos/:slug", element: <Projeto /> },
      { path: "/experiencia", element: <Trajetoria /> },
      { path: "/contato", element: <Contato /> },
      { path: "/obrigado", element: <Obrigado /> },
      { path: "*", element: <NaoEncontrada /> },
    ],
  },
]);

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={recursosDeMovimento} strict>
        <ProvedorDeAviso>
          <RouterProvider router={roteador} />
        </ProvedorDeAviso>
      </LazyMotion>
    </MotionConfig>
  );
}
