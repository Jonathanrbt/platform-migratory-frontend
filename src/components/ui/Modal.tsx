import type { ReactNode } from 'react';
import { X } from 'lucide-react';
import { Button } from './Button';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'primary' | 'default';
  isConfirmDisabled?: boolean;
  maxWidth?: string;
  children?: ReactNode;
  isLoading?: boolean;
}

export const Modal = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmText = 'Confirmar',
  cancelText = 'Cancelar',
  variant = 'primary',
  isConfirmDisabled = false,
  maxWidth = 'max-w-md',
  children,
  isLoading = false
}: ModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-foreground/40 transition-opacity"
        onClick={onClose}
      />

      <div className={`relative bg-surface rounded-xl shadow-xl border border-border w-full p-6 overflow-hidden ${maxWidth}`}>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-muted hover:text-foreground transition-colors"
          aria-label="Cerrar"
        >
          <X size={20} />
        </button>

        <div className="mb-6">
          <h3 className="text-xl font-semibold text-foreground mb-2 font-display">
            {title}
          </h3>
          {description && (
            <p className="text-muted mb-4 text-sm">
              {description}
            </p>
          )}
          {children}
        </div>

        <div className="flex gap-3 justify-end">
          <Button
            variant="ghost"
            onClick={onClose}
            disabled={isLoading}
          >
            {cancelText}
          </Button>
          <Button
            variant={variant === 'danger' ? 'danger' : 'primary'}
            onClick={onConfirm}
            disabled={isConfirmDisabled}
            isLoading={isLoading}
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </div>
  );
};
