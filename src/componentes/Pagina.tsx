import { useEffect, type ReactNode } from "react";

// Envolve cada página: define o título da aba e faz a entrada curta da troca de página.
export function Pagina({ titulo, children, className }: { titulo?: string; children: ReactNode; className?: string }) {
  useEffect(() => {
    document.title = titulo ? `${titulo} | Júlia Reis` : "Júlia Reis, desenvolvedora full-stack";
  }, [titulo]);

  return (
    <main id="conteudo" tabIndex={-1} className={`pagina${className ? ` ${className}` : ""}`}>
      {children}
    </main>
  );
}

// Cabeça das páginas internas: título grande e um parágrafo curto.
export function CabecaDePagina({ titulo, children }: { titulo: string; children?: ReactNode }) {
  return (
    <header className="cabeca-pagina">
      <h1 className="cabeca-pagina__titulo">{titulo}</h1>
      {children && <div className="cabeca-pagina__texto">{children}</div>}
    </header>
  );
}
