import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Modal } from '../../components/UI/Modal';
import { Categoria, CriarCategoriaDto, Finalidade } from '../../types';
import { badgeFinalidade, textoFinalidade } from '../../utils/formatters';
import * as svc from '../../services/categoriaService';

interface FormCategoria {
  descricao: string;
  finalidade: string;
}

export function CategoriasPage() {
  const [categorias, setCategorias]   = useState<Categoria[]>([]);
  const [loading, setLoading]         = useState(true);
  const [modalAberto, setModalAberto] = useState(false);
  const [salvando, setSalvando]       = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormCategoria>();

  async function carregar() {
    try {
      setLoading(true);
      setCategorias(await svc.listarCategorias());
    } catch {
      toast.error('Erro ao carregar categorias.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  async function salvar(form: FormCategoria) {
    try {
      setSalvando(true);
      const dto: CriarCategoriaDto = {
        descricao: form.descricao,
        finalidade: Number(form.finalidade) as Finalidade,
      };
      await svc.criarCategoria(dto);
      toast.success('Categoria criada!');
      setModalAberto(false);
      await carregar();
    } catch (e: any) {
      toast.error(e.response?.data?.message || 'Erro ao criar.');
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div className="stack">
      <div className="page-header">
        <div>
          <h1 className="page-header__title">Categorias</h1>
          <p className="page-header__subtitle">Classifique receitas e despesas</p>
        </div>
        <button className="btn btn--primary" onClick={() => { reset(); setModalAberto(true); }}>
          + Nova Categoria
        </button>
      </div>

      <div className="card">
        <div className="card__body" style={{ padding: 0 }}>
          <div className="table-wrapper" style={{ border: 'none', borderRadius: 'var(--radius-lg)' }}>
            <table>
              <thead>
                <tr>
                  <th>Descrição</th>
                  <th>Finalidade</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  [1, 2, 3].map(i => (
                    <tr key={i}>
                      {[1, 2].map(j => (
                        <td key={j}><div className="skeleton" style={{ height: 16 }} /></td>
                      ))}
                    </tr>
                  ))
                ) : categorias.length === 0 ? (
                  <tr>
                    <td colSpan={2}>
                      <div className="table-empty">
                        <div className="table-empty__icon">🏷️</div>
                        Nenhuma categoria cadastrada.
                      </div>
                    </td>
                  </tr>
                ) : (
                  categorias.map(c => (
                    <tr key={c.id}>
                      <td style={{ fontWeight: 500 }}>{c.descricao}</td>
                      <td>
                        <span className={badgeFinalidade(c.finalidade)}>
                          {textoFinalidade(c.finalidade)}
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

      <Modal aberto={modalAberto} onFechar={() => setModalAberto(false)} titulo="Nova Categoria">
        <form onSubmit={handleSubmit(salvar)}>
          <div className="modal__body">
            <div className="form-group">
              <label className="form-label">Descrição *</label>
              <input
                className={`form-input${errors.descricao ? ' error' : ''}`}
                placeholder="Ex: Alimentação, Aluguel, Salário…"
                {...register('descricao', {
                  required: 'Descrição obrigatória',
                  maxLength: { value: 400, message: 'Máximo 400 caracteres' },
                })}
              />
              {errors.descricao && <p className="form-error">{errors.descricao.message}</p>}
            </div>

            <div className="form-group">
              <label className="form-label">Finalidade *</label>
              <select
                className={`form-select${errors.finalidade ? ' error' : ''}`}
                {...register('finalidade', { required: 'Finalidade obrigatória' })}
              >
                <option value="">Selecione…</option>
                <option value={Finalidade.Despesa}>Despesa — apenas saídas</option>
                <option value={Finalidade.Receita}>Receita — apenas entradas</option>
                <option value={Finalidade.Ambas}>Ambas — qualquer tipo</option>
              </select>
              {errors.finalidade && <p className="form-error">{errors.finalidade.message}</p>}
              <p className="form-hint">Define em quais transações esta categoria pode ser usada.</p>
            </div>
          </div>

          <div className="modal__footer">
            <button type="button" className="btn btn--secondary" onClick={() => setModalAberto(false)}>
              Cancelar
            </button>
            <button type="submit" className="btn btn--primary" disabled={salvando}>
              {salvando ? 'Criando…' : 'Criar Categoria'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
