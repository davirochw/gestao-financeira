import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { StatCard } from '../../components/UI/StatCard';
import { RelatoriosPessoas } from '../../types';
import { moeda, classeSaldo } from '../../utils/formatters';
import { relatorioPessoas } from '../../services/relatorioService';

export function RelatorioPessoasPage() {
  const [dados, setDados]         = useState<RelatoriosPessoas | null>(null);
  const [loading, setLoading]     = useState(true);

  useEffect(() => {
    relatorioPessoas()
      .then(setDados)
      .catch(() => toast.error('Erro ao carregar relatório.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="stack">
      <div className="page-header">
        <div>
          <h1 className="page-header__title">Relatório por Pessoa</h1>
          <p className="page-header__subtitle">Resumo financeiro individual de cada pessoa</p>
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
                  <th>Nome</th>
                  <th>Idade</th>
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
                ) : dados?.pessoas.length === 0 ? (
                  <tr>
                    <td colSpan={5}>
                      <div className="table-empty">
                        <div className="table-empty__icon">👥</div>
                        Nenhuma pessoa cadastrada.
                      </div>
                    </td>
                  </tr>
                ) : (
                  <>
                    {dados?.pessoas.map(p => (
                      <tr key={p.pessoaId}>
                        <td style={{ fontWeight: 500 }}>{p.nome}</td>
                        <td style={{ color: 'var(--text-secondary)' }}>{p.idade} anos</td>
                        <td className="text-receita" style={{ textAlign: 'right' }}>{moeda(p.totalReceitas)}</td>
                        <td className="text-despesa" style={{ textAlign: 'right' }}>{moeda(p.totalDespesas)}</td>
                        <td className={classeSaldo(p.saldo)} style={{ textAlign: 'right' }}>{moeda(p.saldo)}</td>
                      </tr>
                    ))}
                    {dados && dados.pessoas.length > 0 && (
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
