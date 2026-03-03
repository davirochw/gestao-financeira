import { Finalidade, TipoTransacao } from '../types';

export function moeda(valor: number): string {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valor);
}

export function textoFinalidade(f: Finalidade | string | number): string {
  if (f === Finalidade.Despesa || f === 'Despesa') return 'Despesa';
  if (f === Finalidade.Receita || f === 'Receita') return 'Receita';
  if (f === Finalidade.Ambas   || f === 'Ambas')   return 'Ambas';
  return String(f);
}

export function classeSaldo(saldo: number): string {
  if (saldo > 0) return 'text-saldo-pos';
  if (saldo < 0) return 'text-saldo-neg';
  return 'text-saldo-zero';
}

export function badgeFinalidade(f: Finalidade | string | number): string {
  if (f === Finalidade.Receita || f === 'Receita') return 'badge badge--receita';
  if (f === Finalidade.Despesa || f === 'Despesa') return 'badge badge--despesa';
  return 'badge badge--ambas';
}

export function badgeTipo(t: TipoTransacao | string | number): string {
  return t === TipoTransacao.Receita || t === 'Receita'
    ? 'badge badge--receita'
    : 'badge badge--despesa';
}
