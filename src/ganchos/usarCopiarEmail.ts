import { usarAviso } from "../componentes/Aviso";
import { perfil } from "../dados/perfil";

// Copia o e-mail da Júlia e confirma pelo aviso. Sem permissão de área de transferência, diz o e-mail no aviso.
export function usarCopiarEmail() {
  const { avisar } = usarAviso();
  return async function copiarEmail() {
    try {
      await navigator.clipboard.writeText(perfil.email);
      avisar("E-mail copiado");
    } catch {
      avisar(`Não deu para copiar. O e-mail é ${perfil.email}`, "erro");
    }
  };
}
