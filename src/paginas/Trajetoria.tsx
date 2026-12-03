import { useSearchParams } from "react-router-dom";
import { CabecaDePagina, Pagina } from "../componentes/Pagina";
import { Abas, idDaAba, idDoPainel } from "../componentes/Abas";
import { certificacoes, experiencias, formacao } from "../dados/trajetoria";

const abas = [
  { id: "experiencia", nome: "Experiência", contagem: experiencias.length },
  { id: "formacao", nome: "Formação", contagem: formacao.length },
  { id: "certificacoes", nome: "Certificações", contagem: certificacoes.length },
];

export function Trajetoria() {
  const [params, setParams] = useSearchParams();
  const pedida = params.get("aba");
  const ativa = abas.some((a) => a.id === pedida) ? (pedida as string) : "experiencia";

  return (
    <Pagina titulo="Trajetória">
      <CabecaDePagina titulo="Trajetória">
        <p>Onde trabalhei, o que estudo e os cursos que fui somando pelo caminho.</p>
      </CabecaDePagina>

      <section className="secao secao--colada">
        <Abas
          grupo="trajetoria"
          rotulo="Partes da trajetória"
          abas={abas}
          ativa={ativa}
          aoTrocar={(id) =>
            setParams(id === "experiencia" ? {} : { aba: id }, { replace: true, preventScrollReset: true })
          }
        />

        <div id={idDoPainel("trajetoria")} role="tabpanel" aria-labelledby={idDaAba("trajetoria", ativa)}>
          {ativa === "experiencia" && (
            <ol className="linha-do-tempo">
              {experiencias.map((e) => (
                <li key={e.cargo + e.periodo} className="linha-do-tempo__item">
                  <span className={`linha-do-tempo__marco${e.tecnologia ? " linha-do-tempo__marco--forte" : ""}`} />
                  <p className="linha-do-tempo__periodo">{e.periodo}</p>
                  <h2 className="linha-do-tempo__cargo">{e.cargo}</h2>
                  <p className="linha-do-tempo__empresa">
                    {e.empresa}, {e.local}. {e.modelo}
                  </p>
                  <ul className="linha-do-tempo__atividades">
                    {e.atividades.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          )}

          {ativa === "formacao" && (
            <ol className="linha-do-tempo">
              {formacao.map((f) => (
                <li key={f.curso} className="linha-do-tempo__item">
                  <span className="linha-do-tempo__marco linha-do-tempo__marco--forte" />
                  <p className="linha-do-tempo__periodo">{f.periodo}</p>
                  <h2 className="linha-do-tempo__cargo">{f.curso}</h2>
                  <p className="linha-do-tempo__empresa">
                    {f.instituicao}. {f.situacao}
                  </p>
                </li>
              ))}
            </ol>
          )}

          {ativa === "certificacoes" && (
            <ul className="certificacoes">
              {certificacoes.map((c) => (
                <li key={c.nome} className="certificacoes__item">
                  <span className="certificacoes__ano">{c.ano}</span>
                  <span className="certificacoes__nome">{c.nome}</span>
                  <span className="certificacoes__emissor">{c.emissor}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </Pagina>
  );
}
