import { useSearchParams } from "react-router-dom";
import { CabecaDePagina, Pagina } from "../componentes/Pagina";
import { Abas, idDaAba, idDoPainel } from "../componentes/Abas";
import { ListaDeProjetos } from "../componentes/ListaDeProjetos";
import { categorias, projetos, type Categoria } from "../dados/projetos";

type Filtro = Categoria | "todos";
const validas = categorias.map((c) => c.id);

export function Projetos() {
  // A aba fica na URL (?categoria=estudo), então o link compartilhado abre na mesma aba.
  const [params, setParams] = useSearchParams();
  const pedida = params.get("categoria") as Filtro | null;
  const ativa: Filtro = pedida && validas.includes(pedida) ? pedida : "todos";
  const lista = ativa === "todos" ? projetos : projetos.filter((p) => p.categoria === ativa);

  function trocar(id: string) {
    setParams(id === "todos" ? {} : { categoria: id }, { replace: true, preventScrollReset: true });
  }

  return (
    <Pagina titulo="Projetos">
      <CabecaDePagina titulo="Projetos">
        <p>
          Do trabalho profissional aos estudos que me trouxeram até aqui. Os repositórios públicos estão no meu GitHub.
        </p>
      </CabecaDePagina>
      <section className="secao secao--colada">
        <Abas
          grupo="projetos"
          rotulo="Categorias de projeto"
          abas={categorias.map((c) => ({
            id: c.id,
            nome: c.nome,
            contagem: c.id === "todos" ? projetos.length : projetos.filter((p) => p.categoria === c.id).length,
          }))}
          ativa={ativa}
          aoTrocar={trocar}
        />
        <div id={idDoPainel("projetos")} role="tabpanel" aria-labelledby={idDaAba("projetos", ativa)}>
          <ListaDeProjetos projetos={lista} />
        </div>
      </section>
    </Pagina>
  );
}
