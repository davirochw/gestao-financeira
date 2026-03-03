import React, { useEffect } from 'react';

interface ModalProps {
  aberto: boolean;
  onFechar: () => void;
  titulo: string;
  children: React.ReactNode;
  tamanho?: 'md' | 'lg';
}

export function Modal({ aberto, onFechar, titulo, children, tamanho = 'md' }: ModalProps) {
  useEffect(() => {
    document.body.style.overflow = aberto ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [aberto]);

  if (!aberto) return null;

  return (
    <div className="modal-overlay" onClick={onFechar}>
      <div
        className={`modal${tamanho === 'lg' ? ' modal--lg' : ''}`}
        onClick={e => e.stopPropagation()}
      >
        <div className="modal__header">
          <span className="modal__title">{titulo}</span>
          <button className="modal__close" onClick={onFechar}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}
