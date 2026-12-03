import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, m } from "motion/react";
import { CircleAlert, Check } from "lucide-react";
import { curvaSaida, dur } from "../estilos/movimento";

type Tipo = "sucesso" | "erro";
type Contexto = { avisar: (texto: string, tipo?: Tipo) => void };

const AvisoContexto = createContext<Contexto | null>(null);

// Aviso embaixo, centrado, em pílula escura. Some sozinho em 3 s.
export function ProvedorDeAviso({ children }: { children: ReactNode }) {
  const [aviso, setAviso] = useState<{ id: number; texto: string; tipo: Tipo } | null>(null);
  const relogio = useRef<number | undefined>(undefined);

  const avisar = useCallback((texto: string, tipo: Tipo = "sucesso") => {
    window.clearTimeout(relogio.current);
    setAviso({ id: Date.now(), texto, tipo });
    // Erro fica mais tempo, para dar tempo de ler o e-mail.
    relogio.current = window.setTimeout(() => setAviso(null), tipo === "erro" ? 6000 : 3000);
  }, []);

  useEffect(() => () => window.clearTimeout(relogio.current), []);

  return (
    <AvisoContexto.Provider value={{ avisar }}>
      {children}
      <div className="aviso-area" role="status" aria-live="polite">
        <AnimatePresence>
          {aviso && (
            <m.div
              key={aviso.id}
              className="aviso"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0, transition: { duration: dur.base, ease: curvaSaida } }}
              exit={{ opacity: 0, transition: { duration: dur.rapida } }}
            >
              {aviso.tipo === "erro" ? (
                <CircleAlert size={16} aria-hidden="true" />
              ) : (
                <Check size={16} aria-hidden="true" />
              )}
              {aviso.texto}
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </AvisoContexto.Provider>
  );
}

export function usarAviso() {
  const contexto = useContext(AvisoContexto);
  if (!contexto) throw new Error("usarAviso precisa estar dentro do ProvedorDeAviso");
  return contexto;
}
