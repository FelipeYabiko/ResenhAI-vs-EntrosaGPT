// CNPJs the API accepts in demo mode. Copy of fixtures/cnpjs_demo.json, kept in sync by e2e/cnpjs-demo.spec.ts.
// Only fictitious companies and large companies already checked in the public source (docs/DADOS.md).

export type CnpjDemo = { cnpj: string; nome: string };

export const CNPJS_FICTICIOS: CnpjDemo[] = [
  { cnpj: "98765432000198", nome: "Mercadinho Boa Vista" },
  { cnpj: "98765433000132", nome: "Salão Beleza Pura" },
  { cnpj: "98765434000187", nome: "Depósito Material Central" },
];

export const CNPJS_EMPRESAS_GRANDES: CnpjDemo[] = [
  { cnpj: "00000000000191", nome: "Banco do Brasil" },
  { cnpj: "00360305000104", nome: "Caixa Econômica Federal" },
  { cnpj: "33000167000101", nome: "Petrobras" },
  { cnpj: "34028316000103", nome: "Correios" },
];
