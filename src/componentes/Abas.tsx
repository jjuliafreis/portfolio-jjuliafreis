import { useEffect, useRef, type KeyboardEvent } from "react";
import { m } from "motion/react";
import { molaSemQuique } from "../estilos/movimento";

export type Aba = { id: string; nome: string; contagem?: number };

type Props = {
  grupo: string;
  rotulo: string;
  abas: Aba[];
  ativa: string;
  aoTrocar: (id: string) => void;
};

export const idDoPainel = (grupo: string) => `${grupo}-painel`;
export const idDaAba = (grupo: string, id: string) => `${grupo}-aba-${id}`;

// Abas acessíveis (setas, Home e End) com o indicador que desliza de uma aba para a outra.
export function Abas({ grupo, rotulo, abas, ativa, aoTrocar }: Props) {
  const lista = useRef<HTMLDivElement>(null);

  // No celular a faixa rola de lado: a aba ativa (inclusive a que veio pelo link) sempre fica à vista.
  useEffect(() => {
    const aba = lista.current?.querySelector<HTMLElement>('[aria-selected="true"]');
    const faixa = lista.current;
    if (!aba || !faixa || faixa.scrollWidth <= faixa.clientWidth) return;
    const esquerda = aba.offsetLeft - faixa.offsetLeft;
    if (esquerda < faixa.scrollLeft || esquerda + aba.offsetWidth > faixa.scrollLeft + faixa.clientWidth) {
      faixa.scrollTo({ left: esquerda - 16 });
    }
  }, [ativa]);

  function aoTeclar(e: KeyboardEvent<HTMLDivElement>) {
    const indice = abas.findIndex((a) => a.id === ativa);
    let proximo = -1;
    if (e.key === "ArrowRight") proximo = (indice + 1) % abas.length;
    else if (e.key === "ArrowLeft") proximo = (indice - 1 + abas.length) % abas.length;
    else if (e.key === "Home") proximo = 0;
    else if (e.key === "End") proximo = abas.length - 1;
    if (proximo < 0) return;
    e.preventDefault();
    aoTrocar(abas[proximo].id);
    lista.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[proximo]?.focus();
  }

  return (
    <div className="abas" role="tablist" aria-label={rotulo} ref={lista} onKeyDown={aoTeclar}>
      {abas.map((aba) => {
        const selecionada = aba.id === ativa;
        return (
          <button
            key={aba.id}
            type="button"
            role="tab"
            id={idDaAba(grupo, aba.id)}
            aria-selected={selecionada}
            aria-controls={idDoPainel(grupo)}
            tabIndex={selecionada ? 0 : -1}
            className={`abas__aba${selecionada ? " abas__aba--ativa" : ""}`}
            onClick={() => aoTrocar(aba.id)}
          >
            {selecionada && (
              <m.span
                layoutId={`indicador-${grupo}`}
                className="abas__indicador"
                transition={molaSemQuique}
              />
            )}
            <span className="abas__nome">{aba.nome}</span>
            {aba.contagem !== undefined && <span className="abas__contagem">{aba.contagem}</span>}
          </button>
        );
      })}
    </div>
  );
}
