import { useEffect, useState, type FormEvent } from "react";
import { Copy, FileText, Send } from "lucide-react";
import { CabecaDePagina, Pagina } from "../componentes/Pagina";
import { IconeRede } from "../componentes/Icones";
import { usarCopiarEmail } from "../ganchos/usarCopiarEmail";
import { perfil, redes } from "../dados/perfil";

const emailValido = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

// O envio vai para o FormSubmit (o mesmo serviço do site antigo, já ativado para o e-mail dela),
// que manda a mensagem por e-mail e devolve a pessoa para /obrigado.
export function Contato() {
  const copiarEmail = usarCopiarEmail();
  const [campos, setCampos] = useState({ nome: "", email: "", mensagem: "" });
  const [tocado, setTocado] = useState({ email: false });
  const [enviando, setEnviando] = useState(false);

  const completo = campos.nome.trim() !== "" && emailValido(campos.email) && campos.mensagem.trim().length >= 10;
  // O que falta para o botão acender, dito em uma frase (o primeiro item pendente).
  const faltaMensagem = 10 - campos.mensagem.trim().length;
  const falta =
    campos.nome.trim() === ""
      ? "Falta o seu nome."
      : !emailValido(campos.email)
        ? "Falta um e-mail válido."
        : faltaMensagem > 0
          ? `A mensagem precisa de mais ${faltaMensagem} ${faltaMensagem === 1 ? "caractere" : "caracteres"}.`
          : "";
  const erroEmail = tocado.email && campos.email !== "" && !emailValido(campos.email);
  const destino = `${window.location.origin}/obrigado`;

  // Voltar do FormSubmit pelo botão do navegador restaura a página do cache: o botão não pode ficar preso em "Enviando".
  useEffect(() => {
    const aoVoltar = (e: PageTransitionEvent) => e.persisted && setEnviando(false);
    window.addEventListener("pageshow", aoVoltar);
    return () => window.removeEventListener("pageshow", aoVoltar);
  }, []);

  function aoEnviar(e: FormEvent<HTMLFormElement>) {
    if (!completo) {
      e.preventDefault();
      return;
    }
    setEnviando(true);
  }

  return (
    <Pagina titulo="Contato">
      <CabecaDePagina titulo="Vamos conversar?">
        <p>Estou aberta a vagas, projetos e boas conversas sobre tecnologia. Respondo todas as mensagens.</p>
      </CabecaDePagina>

      <section className="contato">
        <div className="contato__canais">
          <div className="contato__bloco">
            <h2 className="contato__rotulo">E-mail</h2>
            <a className="contato__email" href={`mailto:${perfil.email}`}>
              {perfil.email}
            </a>
            <button type="button" className="botao botao--secundario botao--pequeno" onClick={copiarEmail}>
              <Copy size={16} aria-hidden="true" />
              Copiar e-mail
            </button>
          </div>
          <div className="contato__bloco">
            <h2 className="contato__rotulo">Currículo</h2>
            <a className="botao botao--secundario botao--pequeno" href={perfil.curriculo} target="_blank" rel="noopener noreferrer">
              <FileText size={16} aria-hidden="true" />
              Ver currículo
            </a>
          </div>
          <div className="contato__bloco">
            <h2 className="contato__rotulo">Redes</h2>
            <ul className="contato__redes">
              {redes.map((r) => (
                <li key={r.nome}>
                  <a href={r.url} target="_blank" rel="noopener noreferrer">
                    <IconeRede icone={r.icone} />
                    <span>
                      <strong>{r.nome}</strong>
                      <span>{r.rotulo}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <form
          className="formulario"
          action={`https://formsubmit.co/${perfil.email}`}
          method="POST"
          onSubmit={aoEnviar}
          noValidate
        >
          <h2 className="contato__rotulo">Mande uma mensagem</h2>
          <input type="hidden" name="_next" value={destino} />
          <input type="hidden" name="_subject" value="Nova mensagem pelo portfólio" />
          <input type="hidden" name="_template" value="table" />
          <input type="text" name="_honey" className="formulario__isca" tabIndex={-1} autoComplete="off" aria-hidden="true" />

          <div className="campo">
            <label htmlFor="nome">Seu nome</label>
            <input
              id="nome"
              name="nome"
              type="text"
              autoComplete="name"
              maxLength={120}
              value={campos.nome}
              onChange={(e) => setCampos({ ...campos, nome: e.target.value })}
            />
          </div>

          <div className="campo">
            <label htmlFor="email">Seu e-mail</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              maxLength={160}
              aria-invalid={erroEmail}
              aria-describedby={erroEmail ? "email-erro" : undefined}
              value={campos.email}
              onChange={(e) => setCampos({ ...campos, email: e.target.value })}
              onBlur={() => setTocado({ email: true })}
            />
            {erroEmail && (
              <p id="email-erro" className="campo__erro">
                Confira o e-mail: falta algo como nome@exemplo.com.
              </p>
            )}
          </div>

          <div className="campo">
            <label htmlFor="mensagem">Mensagem</label>
            <textarea
              id="mensagem"
              name="mensagem"
              rows={6}
              maxLength={4000}
              aria-describedby="mensagem-dica"
              value={campos.mensagem}
              onChange={(e) => setCampos({ ...campos, mensagem: e.target.value })}
            />
            <p id="mensagem-dica" className="campo__dica">
              Pelo menos 10 caracteres.
            </p>
          </div>

          <div className="formulario__rodape">
            <button
              type="submit"
              className="botao botao--principal"
              disabled={!completo || enviando}
              aria-describedby={falta ? "formulario-falta" : undefined}
            >
              <Send size={16} aria-hidden="true" />
              {enviando ? "Enviando..." : "Enviar mensagem"}
            </button>
            {falta && (
              <p id="formulario-falta" className="formulario__falta" aria-live="polite">
                {falta}
              </p>
            )}
          </div>
        </form>
      </section>
    </Pagina>
  );
}
