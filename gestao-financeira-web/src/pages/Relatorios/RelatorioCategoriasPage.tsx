import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { StatCard } from '../../components/UI/StatCard';
import { RelatoriosCategorias } from '../../types';
import { moeda, classeSaldo, badgeFinalidade } from '../../utils/formatters';
import { relatorioCategorias } from '../../services/relatorioService';

export function RelatorioCategoriasPage() {
  const [dados, setDados]     = useState<RelatoriosCategorias | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    relatorioCategorias()
      .then(setDados)
      .catch(() => toast.error('Erro ao carregar relatório.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="stack">
      <div className="page-header">
        <div>
          <h1 className="page-header__title">Relatório por Categoria</h1>
          <p className="page-header__subtitle">Resumo financeiro agrupado por categoria</p>
        </div>
      </div>

      {loading ? (
        <div className="grid-3">
          {[1, 2, 3].map(i => <div key={i} className="skeleton" style={{ height: 80, borderRadius: 14 }} />)}
        </div>
      ) : dados && (
        <div className="grid-3">
          <StatCard icone="📈" rotulo="Total Receitas" valor={moeda(dados.totalGeralReceitas)} cor="green" />
          <StatCard icone="📉" rotulo="Total Despesas" valor={moeda(dados.totalGeralDespesas)} cor="red" />
          <StatCard icone="⚖️" rotulo="Saldo Líquido"  valor={moeda(dados.saldoLiquido)} cor={dados.saldoLiquido >= 0 ? 'green' : 'red'} />
        </div>
      )}

      <div className="card">
        <div className="card__body" style={{ padding: 0 }}>
          <div className="table-wrapper" style={{ border: 'none', borderRadius: 'var(--radius-lg)' }}>
            <table>
              <thead>
                <tr>
                  <th>Categoria</th>
                  <th>Finalidade</th>
                  <th style={{ textAlign: 'right', color: 'var(--success)' }}>Receitas</th>
                  <th style={{ textAlign: 'right', color: 'var(--danger)' }}>Despesas</th>
                  <th style={{ textAlign: 'right' }}>Saldo</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  [1, 2, 3].map(i => (
                    <tr key={i}>
                      {[1, 2, 3, 4, 5].map(j => (
                        <td key={j}><div className="skeleton" style={{ height: 16 }} /></td>
                      ))}
                    </tr>
                  ))
                ) : dados?.categorias.length === 0 ? (
                  <tr>
                    <td colSpan={5}>
                      <div className="table-empty">
                        <div className="table-empty__icon">🏷️</div>
                        Nenhuma categoria cadastrada.
                      </div>
                    </td>
                  </tr>
                ) : (
                  <>
                    {dados?.categorias.map(c => (
                      <tr key={c.categoriaId}>
                        <td style={{ fontWeight: 500 }}>{c.descricao}</td>
                        <td>
                          <span className={badgeFinalidade(c.finalidade)}>{c.finalidade}</span>
                        </td>
                        <td className="text-receita" style={{ textAlign: 'right' }}>{moeda(c.totalReceitas)}</td>
                        <td className="text-despesa" style={{ textAlign: 'right' }}>{moeda(c.totalDespesas)}</td>
                        <td className={classeSaldo(c.saldo)} style={{ textAlign: 'right' }}>{moeda(c.saldo)}</td>
                      </tr>
                    ))}
                    {dados && dados.categorias.length > 0 && (
                      <tr className="tr-total">
                        <td colSpan={2}>Total Geral</td>
                        <td className="text-receita" style={{ textAlign: 'right' }}>{moeda(dados.totalGeralReceitas)}</td>
                        <td className="text-despesa" style={{ textAlign: 'right' }}>{moeda(dados.totalGeralDespesas)}</td>
                        <td className={classeSaldo(dados.saldoLiquido)} style={{ textAlign: 'right' }}>{moeda(dados.saldoLiquido)}</td>
                      </tr>
                    )}
                  </>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
