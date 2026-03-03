import { Modal } from './Modal';

interface Props {
  aberto: boolean;
  onFechar: () => void;
  onConfirmar: () => void;
  titulo: string;
  mensagem: string;
  carregando?: boolean;
}

export function ConfirmDialog({ aberto, onFechar, onConfirmar, titulo, mensagem, carregando }: Props) {
  return (
    <Modal aberto={aberto} onFechar={onFechar} titulo={titulo}>
      <div className="modal__body">
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          {mensagem}
        </p>
      </div>
      <div className="modal__footer">
        <button className="btn btn--secondary" onClick={onFechar} disabled={carregando}>
          Cancelar
        </button>
        <button className="btn btn--danger" onClick={onConfirmar} disabled={carregando}>
          {carregando ? 'Removendo…' : 'Confirmar'}
        </button>
      </div>
    </Modal>
  );
}
