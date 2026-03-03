import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { StatCard } from '../../components/UI/StatCard';
import { Transacao, Pessoa, Categoria, TipoTransacao } from '../../types';
import { moeda, badgeTipo } from '../../utils/formatters';
import { listarTransacoes } from '../../services/transacaoService';
import { listarPessoas } from '../../services/pessoaService';
import { listarCategorias } from '../../services/categoriaService';

export function DashboardPage() {
  const [transacoes, setTransacoes] = useState<Transacao[]>([]);
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregar() {
      try {
        const [t, p, c] = await Promise.all([
          listarTransacoes(),
          listarPessoas(),
          listarCategorias(),
        ]);
        setTransacoes(t);
        setPessoas(p);
        setCategorias(c);
      } catch {
        toast.error('Erro ao carregar dados.');
      } finally {
        setLoading(false);
      }
    }
    carregar();
  }, []);

  const totalReceitas = transacoes
    .filter(t => t.tipo === TipoTransacao.Receita)
    .reduce((soma, t) => soma + t.valor, 0);

  const totalDespesas = transacoes
    .filter(t => t.tipo === TipoTransacao.Despesa)
    .reduce((soma, t) => soma + t.valor, 0);

  const saldo = totalReceitas - totalDespesas;
  const ultimas = [...transacoes].reverse().slice(0, 6);

  return (
    <div className="stack">
      <div className="page-header">
        <div>
          <h1 className="page-header__title">Dashboard</h1>
          <p className="page-header__subtitle">Visão geral do controle financeiro</p>
        </div>
        <Link to="/transacoes" className="btn btn--primary">+ Nova Transação</Link>
      </div>

      <div className="grid-4">
        <StatCard icone="👥" rotulo="Pessoas"    valor={loading ? '—' : String(pessoas.length)}    sub="cadastradas"     cor="indigo" />
        <StatCard icone="🏷️" rotulo="Categorias" valor={loading ? '—' : String(categorias.length)} sub="cadastradas"     cor="yellow" />
        <StatCard icone="📈" rotulo="Receitas"   valor={loading ? '—' : moeda(totalReceitas)}       sub="total acumulado" cor="green"  />
        <StatCard icone="📉" rotulo="Despesas"   valor={loading ? '—' : moeda(totalDespesas)}       sub="total acumulado" cor="red"    />
      </div>

      <div className="grid-2">
        <StatCard icone="⚖️" rotulo="Saldo Líquido"       valor={loading ? '—' : moeda(saldo)}                  sub="receitas − despesas" cor={saldo >= 0 ? 'green' : 'red'} />
        <StatCard icone="💳" rotulo="Total de Transações" valor={loading ? '—' : String(transacoes.length)} sub="registradas"         cor="indigo" />
      </div>

      <div className="card">
        <div className="card__body">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h2 style={{ fontSize: 15, fontWeight: 600 }}>Últimas Transações</h2>
            <Link to="/transacoes" style={{ fontSize: 13, color: 'var(--primary)', textDecoration: 'none', fontWeight: 500 }}>
              Ver todas →
            </Link>
          </div>

          {loading ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[1, 2, 3].map(i => (
                <div key={i} className="skeleton" style={{ height: 44, borderRadius: 8 }} />
              ))}
            </div>
          ) : ultimas.length === 0 ? (
            <div className="table-empty">
              <div className="table-empty__icon">💸</div>
              Nenhuma transação ainda.{' '}
              <Link to="/transacoes" style={{ color: 'var(--primary)' }}>Registrar agora</Link>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Descrição</th>
                    <th>Pessoa</th>
                    <th>Categoria</th>
                    <th>Tipo</th>
                    <th>Valor</th>
                  </tr>
                </thead>
                <tbody>
                  {ultimas.map(t => (
                    <tr key={t.id}>
                      <td style={{ fontWeight: 500 }}>{t.descricao}</td>
                      <td style={{ color: 'var(--text-secondary)' }}>{t.pessoaNome}</td>
                      <td style={{ color: 'var(--text-secondary)' }}>{t.categoriaNome}</td>
                      <td><span className={badgeTipo(t.tipo)}>{t.tipoDescricao}</span></td>
                      <td>
                        <span className={t.tipo === TipoTransacao.Receita ? 'text-receita' : 'text-despesa'}>
                          {t.tipo === TipoTransacao.Receita ? '+' : '−'} {moeda(t.valor)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
