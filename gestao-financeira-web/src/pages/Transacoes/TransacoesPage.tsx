import { useState, useEffect } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Modal } from '../../components/UI/Modal';
import { Transacao, Categoria, Pessoa, CriarTransacaoDto, TipoTransacao, Finalidade } from '../../types';
import { moeda, badgeTipo } from '../../utils/formatters';
import * as tSvc from '../../services/transacaoService';
import * as cSvc from '../../services/categoriaService';
import * as pSvc from '../../services/pessoaService';

interface Form {
  descricao: string;
  valor: string;
  tipo: string;
  categoriaId: string;
  pessoaId: string;
}

export function TransacoesPage() {
  const [transacoes, setTransacoes]   = useState<Transacao[]>([]);
  const [categorias, setCategorias]   = useState<Categoria[]>([]);
  const [pessoas, setPessoas]         = useState<Pessoa[]>([]);
  const [loading, setLoading]         = useState(true);
  const [modalAberto, setModalAberto] = useState(false);
  const [salvando, setSalvando]       = useState(false);

  const { register, handleSubmit, reset, control, setValue, formState: { errors } } = useForm<Form>();

  const tipoSelecionado     = useWatch({ control, name: 'tipo' });
  const pessoaIdSelecionada = useWatch({ control, name: 'pessoaId' });

  async function carregar() {
    try {
      setLoading(true);
      const [t, c, p] = await Promise.all([
        tSvc.listarTransacoes(),
        cSvc.listarCategorias(),
        pSvc.listarPessoas(),
      ]);
      setTransacoes(t);
      setCategorias(c);
      setPessoas(p);
    } catch {
      toast.error('Erro ao carregar dados.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  const pessoaSelecionada = pessoas.find(p => p.id === pessoaIdSelecionada);

  // Regra: menor de idade só pode ter Despesa
  const menorDeIdade = (pessoaSelecionada?.idade ?? 99) < 18;

  useEffect(() => {
    if (menorDeIdade) setValue('tipo', String(TipoTransacao.Despesa));
  }, [menorDeIdade, setValue]);

  // Filtra as categorias conforme o tipo selecionado
  const categoriasFiltradas = categorias.filter(c => {
    const tipo = Number(tipoSelecionado);
    if (!tipo) return true;
    if (tipo === TipoTransacao.Despesa) return c.finalidade === Finalidade.Despesa || c.finalidade === Finalidade.Ambas;
    if (tipo === TipoTransacao.Receita) return c.finalidade === Finalidade.Receita || c.finalidade === Finalidade.Ambas;
    return true;
  });

  // Limpa a categoria ao mudar o tipo para evitar seleção incompatível
  useEffect(() => {
    setValue('categoriaId', '');
  }, [tipoSelecionado, setValue]);

  async function salvar(form: Form) {
    try {
      setSalvando(true);
      const dto: CriarTransacaoDto = {
        descricao:   form.descricao,
        valor:       parseFloat(form.valor),
        tipo:        Number(form.tipo) as TipoTransacao,
        categoriaId: form.categoriaId,
        pessoaId:    form.pessoaId,
      };
      await tSvc.criarTransacao(dto);
      toast.success('Transação registrada!');
      setModalAberto(false);
      await carregar();
    } catch (e: any) {
      toast.error(e.response?.data?.message || 'Erro ao registrar.');
    } finally {
      setSalvando(false);
    }
  }

  function abrirModal() {
    reset({ descricao: '', valor: '', tipo: '', categoriaId: '', pessoaId: '' });
    setModalAberto(true);
  }

  return (
    <div className="stack">
      <div className="page-header">
        <div>
          <h1 className="page-header__title">Transações</h1>
          <p className="page-header__subtitle">Registre receitas e despesas do domicílio</p>
        </div>
        <button className="btn btn--primary" onClick={abrirModal}>+ Nova Transação</button>
      </div>

      <div className="card">
        <div className="card__body" style={{ padding: 0 }}>
          <div className="table-wrapper" style={{ border: 'none', borderRadius: 'var(--radius-lg)' }}>
            <table>
              <thead>
                <tr>
                  <th>Descrição</th>
                  <th>Tipo</th>
                  <th>Categoria</th>
                  <th>Pessoa</th>
                  <th>Valor</th>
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
                ) : transacoes.length === 0 ? (
                  <tr>
                    <td colSpan={5}>
                      <div className="table-empty">
                        <div className="table-empty__icon">💳</div>
                        Nenhuma transação registrada.
                      </div>
                    </td>
                  </tr>
                ) : (
                  transacoes.map(t => (
                    <tr key={t.id}>
                      <td style={{ fontWeight: 500 }}>{t.descricao}</td>
                      <td><span className={badgeTipo(t.tipo)}>{t.tipoDescricao}</span></td>
                      <td style={{ color: 'var(--text-secondary)' }}>{t.categoriaNome}</td>
                      <td style={{ color: 'var(--text-secondary)' }}>{t.pessoaNome}</td>
                      <td>
                        <span className={t.tipo === TipoTransacao.Receita ? 'text-receita' : 'text-despesa'}>
                          {t.tipo === TipoTransacao.Receita ? '+' : '−'} {moeda(t.valor)}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Modal aberto={modalAberto} onFechar={() => setModalAberto(false)} titulo="Nova Transação" tamanho="lg">
        <form onSubmit={handleSubmit(salvar)}>
          <div className="modal__body">
            <div className="form-group">
              <label className="form-label">Pessoa *</label>
              <select
                className={`form-select${errors.pessoaId ? ' error' : ''}`}
                {...register('pessoaId', { required: 'Pessoa obrigatória' })}
              >
                <option value="">Selecione a pessoa…</option>
                {pessoas.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.nome} ({p.idade} anos{p.idade < 18 ? ' — Menor' : ''})
                  </option>
                ))}
              </select>
              {errors.pessoaId && <p className="form-error">{errors.pessoaId.message}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Tipo *</label>
              <select
                className={`form-select${errors.tipo ? ' error' : ''}`}
                disabled={menorDeIdade}
                {...register('tipo', { required: 'Tipo obrigatório' })}
              >
                <option value="">Selecione o tipo…</option>
                <option value={TipoTransacao.Despesa}>Despesa</option>
                {!menorDeIdade && <option value={TipoTransacao.Receita}>Receita</option>}
              </select>
              {errors.tipo && <p className="form-error">{errors.tipo.message}</p>}
              {menorDeIdade && (
                <div className="form-alert">
                  ⚠️ Menor de 18 anos — somente Despesas são permitidas.
                </div>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Categoria *</label>
              <select
                className={`form-select${errors.categoriaId ? ' error' : ''}`}
                disabled={!tipoSelecionado}
                {...register('categoriaId', { required: 'Categoria obrigatória' })}
              >
                <option value="">
                  {tipoSelecionado ? 'Selecione a categoria…' : 'Selecione o tipo primeiro'}
                </option>
                {categoriasFiltradas.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.descricao} ({c.finalidadeDescricao})
                  </option>
                ))}
              </select>
              {errors.categoriaId && <p className="form-error">{errors.categoriaId.message}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Descrição *</label>
              <input
                className={`form-input${errors.descricao ? ' error' : ''}`}
                placeholder="Ex: Compra no mercado"
                {...register('descricao', {
                  required: 'Descrição obrigatória',
                  maxLength: { value: 400, message: 'Máximo 400 caracteres' },
                })}
              />
              {errors.descricao && <p className="form-error">{errors.descricao.message}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Valor (R$) *</label>
              <input
                type="number"
                step="0.01"
                className={`form-input${errors.valor ? ' error' : ''}`}
                placeholder="Ex: 150.00"
                {...register('valor', {
                  required: 'Valor obrigatório',
                  min: { value: 0.01, message: 'Valor deve ser maior que zero' },
                })}
              />
              {errors.valor && <p className="form-error">{errors.valor.message}</p>}
            </div>
          </div>

          <div className="modal__footer">
            <button type="button" className="btn btn--secondary" onClick={() => setModalAberto(false)}>
              Cancelar
            </button>
            <button type="submit" className="btn btn--primary" disabled={salvando}>
              {salvando ? 'Registrando…' : 'Registrar Transação'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
