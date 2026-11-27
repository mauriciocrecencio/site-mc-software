/**
 * Dados da empresa num lugar só. A verificação da Google Play compara estes
 * campos com o CNPJ e o D-U-N-S, então eles precisam bater letra por letra
 * com o cadastro na Receita.
 */
export const empresa = {
  razaoSocial: "Mauricio Crecencio Desenvolvimento de Software Ltda",
  nomeCurto: "Mauricio Crecencio Software",
  cnpj: "67.997.299/0001-71",
  email: "dev@mauriciotech.com.br",
  /** Sem telefone por enquanto; preencha os dois campos para ele aparecer no site. */
  telefone: null as string | null,
  telefoneLink: null as string | null, // só dígitos, com +55
  endereco: [
    "Rua Visconde do Rio Branco, 1488, Conj. 909, 9º andar",
    "Cond. Universe Life Square, Bloco Comercial",
    "Bairro, Cidade – UF, CEP 00000-000", // TODO: confirmar no cartão CNPJ
  ],
} as const;

export const atualizacaoDocumentosRodagem = "27 de novembro de 2026";
