import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Modal }         from '../../components/UI/Modal';
import { ConfirmDialog } from '../../components/UI/ConfirmDialog';
import { Pessoa, CriarPessoaDto, AtualizarPessoaDto } from '../../types';
import * as svc from '../../services/pessoaService';

interface FormPessoa {
  nome: string;
  idade: number;
}

export function PessoasPage() {
  const [pessoas, setPessoas]         = useState<Pessoa[]>([]);
  const [loading, setLoading]         = useState(true);
  const [modalAberto, setModalAberto] = useState(false);
  const [editando, setEditando]       = useState<Pessoa | null>(null);
  const [deletando, setDeletando]     = useState<Pessoa | null>(null);
  const [salvando, setSalvando]       = useState(false);
  const [removendo, setRemovendo]     = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormPessoa>();

  async function carregar() {
    try {
      setLoading(true);
      setPessoas(await svc.listarPessoas());
    } catch {
      toast.error('Erro ao carregar pessoas.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  function abrirCriacao() {
    setEditando(null);
    reset({ nome: '', idade: undefined });
    setModalAberto(true);
  }

  function abrirEdicao(p: Pessoa) {
    setEditando(p);
    reset({ nome: p.nome, idade: p.idade });
    setModalAberto(true);
  }

  async function salvar(form: FormPessoa) {
    try {
      setSalvando(true);
      if (editando) {
        await svc.atualizarPessoa(editando.id, form as AtualizarPessoaDto);
        toast.success('Pessoa atualizada!');
      } else {
        await svc.criarPessoa(form as CriarPessoaDto);
        toast.success('Pessoa criada!');
      }
      setModalAberto(false);
      await carregar();
    } catch (e: any) {
      toast.error(e.response?.data?.message || 'Erro ao salvar.');
    } finally {
      setSalvando(false);
    }
  }

  // Ao deletar pessoa, o backend remove todas as transações dela (cascade delete)
  async function confirmarDelete() {
    if (!deletando) return;
    try {
      setRemovendo(true);
      await svc.deletarPessoa(deletando.id);
      toast.success('Pessoa removida!');
      setDeletando(null);
      await carregar();
    } catch {
      toast.error('Erro ao remover.');
    } finally {
      setRemovendo(false);
    }
  }

  return (
    <div className="stack">
      <div className="page-header">
        <div>
          <h1 className="page-header__title">Pessoas</h1>
          <p className="page-header__subtitle">Gerencie as pessoas do controle de gastos</p>
        </div>
        <button className="btn btn--primary" onClick={abrirCriacao}>+ Nova Pessoa</button>
      </div>

      <div className="card">
        <div className="card__body" style={{ padding: 0 }}>
          <div className="table-wrapper" style={{ border: 'none', borderRadius: 'var(--radius-lg)' }}>
            <table>
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>Idade</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  [1, 2, 3].map(i => (
                    <tr key={i}>
                      {[1, 2, 3].map(j => (
                        <td key={j}><div className="skeleton" style={{ height: 16 }} /></td>
                      ))}
                    </tr>
                  ))
                ) : pessoas.length === 0 ? (
                  <tr>
                    <td colSpan={3}>
                      <div className="table-empty">
                        <div className="table-empty__icon">👥</div>
                        Nenhuma pessoa cadastrada.
                      </div>
                    </td>
                  </tr>
                ) : (
                  pessoas.map(p => (
                    <tr key={p.id}>
                      <td style={{ fontWeight: 500 }}>{p.nome}</td>
                      <td>
                        {p.idade} anos{' '}
                        {p.idade < 18 && <span className="badge badge--menor">Menor</span>}
                      </td>
                      <td>
                        <div className="row-actions">
                          <button className="action-btn action-btn--edit"   onClick={() => abrirEdicao(p)}  title="Editar">✏️</button>
                          <button className="action-btn action-btn--delete" onClick={() => setDeletando(p)} title="Remover">🗑️</button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Modal
        aberto={modalAberto}
        onFechar={() => setModalAberto(false)}
        titulo={editando ? 'Editar Pessoa' : 'Nova Pessoa'}
      >
        <form onSubmit={handleSubmit(salvar)}>
          <div className="modal__body">
            <div className="form-group">
              <label className="form-label">Nome *</label>
              <input
                className={`form-input${errors.nome ? ' error' : ''}`}
                placeholder="Ex: João da Silva"
                {...register('nome', {
                  required: 'Nome obrigatório',
                  maxLength: { value: 200, message: 'Máximo 200 caracteres' },
                })}
              />
              {errors.nome && <p className="form-error">{errors.nome.message}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Idade *</label>
              <input
                type="number"
                className={`form-input${errors.idade ? ' error' : ''}`}
                placeholder="Ex: 30"
                {...register('idade', {
                  required: 'Idade obrigatória',
                  min: { value: 0, message: 'Idade inválida' },
                })}
              />
              {errors.idade && <p className="form-error">{errors.idade.message}</p>}
              <p className="form-hint">⚠️ Menores de 18 anos só podem ter despesas.</p>
            </div>
          </div>

          <div className="modal__footer">
            <button type="button" className="btn btn--secondary" onClick={() => setModalAberto(false)}>
              Cancelar
            </button>
            <button type="submit" className="btn btn--primary" disabled={salvando}>
              {salvando ? 'Salvando…' : editando ? 'Salvar Alterações' : 'Criar Pessoa'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        aberto={!!deletando}
        onFechar={() => setDeletando(null)}
        onConfirmar={confirmarDelete}
        titulo="Remover Pessoa"
        mensagem={`Deseja remover "${deletando?.nome}"? Todas as transações desta pessoa também serão removidas.`}
        carregando={removendo}
      />
    </div>
  );
}
