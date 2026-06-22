import React, { useEffect } from 'react';
import { ShoppingBag, X } from 'lucide-react';

interface ToastProps {
  message: string;
  submessage?: string;
  isVisible: boolean;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, submessage, isVisible, onClose }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 flex max-w-md items-start gap-4 rounded-md border border-espresso/20 bg-cream-light p-4 shadow-lg animate-toast-in focus:outline-none"
      tabIndex={0}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-copper/15 text-copper">
        <ShoppingBag className="h-5 w-5" />
      </div>
      <div className="flex-1 pr-2">
        <h4 className="font-serif text-sm font-semibold text-espresso">{message}</h4>
        {submessage && (
          <p className="mt-1 text-xs text-espresso/70">{submessage}</p>
        )}
      </div>
      <button
        onClick={onClose}
        className="text-espresso/40 hover:text-espresso focus-visible:ring-1 focus-visible:ring-copper p-0.5 rounded transition-colors cursor-pointer"
        aria-label="Dismiss notification"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
};
