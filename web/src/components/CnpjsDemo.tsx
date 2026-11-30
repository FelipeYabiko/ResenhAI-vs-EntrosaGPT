"use client";

import { mascararCnpj } from "@/lib/cnpj";
import { CNPJS_EMPRESAS_GRANDES, CNPJS_FICTICIOS, type CnpjDemo } from "@/lib/cnpjs-demo";
import estilos from "./CnpjsDemo.module.css";

type Props = {
  aberto: boolean;
  aoAbrir: (aberto: boolean) => void;
  aoEscolher: (empresa: CnpjDemo) => void;
};

/** The demo only accepts a fixed list of CNPJs, so the list is on screen: one tap fills the field. */
export function CnpjsDemo({ aberto, aoAbrir, aoEscolher }: Props) {
  function grupo(titulo: string, empresas: CnpjDemo[]) {
    return (
      <div className={estilos.grupo}>
        <h3>{titulo}</h3>
        <ul>
          {empresas.map((empresa) => (
            <li key={empresa.cnpj}>
              <button type="button" className={estilos.opcao} onClick={() => aoEscolher(empresa)}>
                <span className={estilos.nome}>{empresa.nome}</span>
                <span>{mascararCnpj(empresa.cnpj)}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <details className={estilos.lista} open={aberto} onToggle={(e) => aoAbrir(e.currentTarget.open)}>
      <summary>Ver os CNPJs que funcionam na demonstração</summary>
      <div className={estilos.conteudo}>
        <p>Escolha um para preencher o campo CNPJ. Depois informe o faturamento e clique em Analisar.</p>
        {grupo("Empresas fictícias (dados inventados)", CNPJS_FICTICIOS)}
        {grupo("Empresas grandes reais (dados públicos de cadastro)", CNPJS_EMPRESAS_GRANDES)}
      </div>
    </details>
  );
}
