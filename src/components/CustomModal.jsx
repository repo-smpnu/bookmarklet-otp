import { useEffect, useCallback } from 'react';

/**
 * Custom Modal component to replace native alerts
 * Keyboard accessible and animated
 */
export default function CustomModal({ isOpen, onClose, message, title = 'Pemberitahuan' }) {
  // Handle escape key
  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') {
      onClose();
    }
  }, [onClose]);

  // Handle backdrop click
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Add/remove event listener for escape key
  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4
                 bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="w-full max-w-sm bg-surface-800 border border-surface-600 
                   rounded-2xl p-6 shadow-2xl shadow-black/50 animate-scale-in"
      >
        {/* Modal Title */}
        <h2
          id="modal-title"
          className="text-lg font-semibold text-primary-300 mb-4 text-center"
        >
          {title}
        </h2>

        {/* Modal Message */}
        <p className="text-surface-200 text-center mb-6 leading-relaxed">
          {message}
        </p>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="w-full py-2.5 px-4 
                     bg-gradient-to-r from-primary-600 to-primary-700
                     hover:from-primary-500 hover:to-primary-600
                     text-white font-semibold rounded-xl
                     transition-all duration-200
                     focus:outline-none focus:ring-2 focus:ring-primary-500/50"
          autoFocus
        >
          Tutup
        </button>
      </div>
    </div>
  );
}
