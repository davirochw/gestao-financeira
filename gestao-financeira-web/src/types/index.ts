/* Tipos que espelham os modelos do backend */

export enum Finalidade {
  Despesa = 1,
  Receita = 2,
  Ambas = 3,
}

export enum TipoTransacao {
  Despesa = 1,
  Receita = 2,
}

export interface Pessoa {
  id: string;
  nome: string;
  idade: number;
}

export interface Categoria {
  id: string;
  descricao: string;
  finalidade: Finalidade;
  finalidadeDescricao: string;
}

export interface Transacao {
  id: string;
  descricao: string;
  valor: number;
  tipo: TipoTransacao;
  tipoDescricao: string;
  categoriaId: string;
  categoriaNome: string;
  pessoaId: string;
  pessoaNome: string;
}

export interface CriarPessoaDto     { nome: string; idade: number; }
export interface AtualizarPessoaDto { nome: string; idade: number; }
export interface CriarCategoriaDto  { descricao: string; finalidade: Finalidade; }
export interface CriarTransacaoDto  {
  descricao: string;
  valor: number;
  tipo: TipoTransacao;
  categoriaId: string;
  pessoaId: string;
}

export interface ItemRelatorioPessoa {
  pessoaId: string;
  nome: string;
  idade: number;
  totalReceitas: number;
  totalDespesas: number;
  saldo: number;
}

export interface RelatoriosPessoas {
  pessoas: ItemRelatorioPessoa[];
  totalGeralReceitas: number;
  totalGeralDespesas: number;
  saldoLiquido: number;
}

export interface ItemRelatorioCategoria {
  categoriaId: string;
  descricao: string;
  finalidade: string;
  totalReceitas: number;
  totalDespesas: number;
  saldo: number;
}

export interface RelatoriosCategorias {
  categorias: ItemRelatorioCategoria[];
  totalGeralReceitas: number;
  totalGeralDespesas: number;
  saldoLiquido: number;
}
