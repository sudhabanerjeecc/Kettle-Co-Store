import React, { useEffect, useState } from 'react';
import { ShoppingBag, X } from 'lucide-react';

export interface CartItem {
  id: string;
  name: string;
  variantName: string;
  price: number;
  quantity: number;
  imageUrl: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onRemoveItem,
  onClearAll,
}) => {
  const [shouldRender, setShouldRender] = useState(isOpen);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      // Disable background scrolling when drawer is open
      document.body.style.overflow = 'hidden';
    } else {
      // Keep rendered for closing animation to play
      const timer = setTimeout(() => setShouldRender(false), 300);
      document.body.style.overflow = '';
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Handle escape key to close drawer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!shouldRender) return null;

  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
      {/* Backdrop with Fade Animation */}
      <div
        className={`absolute inset-0 bg-espresso/40 backdrop-blur-xs transition-opacity duration-300 ${
          isOpen ? 'opacity-100 animate-fade-in' : 'opacity-0 animate-fade-out'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel Container */}
      <div className="absolute inset-y-0 right-0 flex max-w-full pl-10">
        <div
          className={`w-screen max-w-md bg-[#faf7f2] border-l border-espresso/15 flex flex-col justify-between shadow-2xl transition-transform duration-300 ${
            isOpen ? 'translate-x-0 animate-drawer-in' : 'translate-x-full animate-drawer-out'
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-6 border-b border-espresso/10">
            <div className="flex items-center gap-2 text-espresso">
              <ShoppingBag className="h-5 w-5 text-copper" />
              <h2 id="drawer-title" className="font-serif text-xl font-bold tracking-tight text-espresso">
                Your Shopping Bag
              </h2>
            </div>
            <button
              onClick={onClose}
              className="text-espresso/50 hover:text-espresso p-1.5 rounded transition-colors cursor-pointer"
              aria-label="Close shopping bag drawer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center text-espresso/60 py-12">
                <ShoppingBag className="h-10 w-10 text-espresso/30 mb-4" />
                <p className="font-serif text-base font-semibold">Your bag is empty</p>
                <p className="text-xs mt-1">Add crafted brewing gear to start your ritual.</p>
              </div>
            ) : (
              <div className="divide-y divide-espresso/10">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 py-5 first:pt-2 last:pb-2 relative group">
                    {/* Item Image */}
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded border border-espresso/10 bg-cream-light">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>

                    {/* Item Details */}
                    <div className="flex-1 flex flex-col justify-between text-left">
                      <div>
                        <div className="flex justify-between pr-6">
                          <h3 className="font-serif text-sm font-semibold text-espresso leading-tight">
                            {item.name}
                          </h3>
                        </div>
                        <p className="text-xs text-espresso/70 mt-1 font-medium">
                          Colour: {item.variantName}
                        </p>
                      </div>
                      
                      <div className="flex justify-between items-baseline mt-2">
                        <span className="text-xs text-espresso/70 font-mono">
                          Qty: {item.quantity}
                        </span>
                        <span className="text-sm font-serif font-bold text-espresso">
                          £{item.price * item.quantity}
                        </span>
                      </div>
                    </div>

                    {/* Remove Item Button */}
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="absolute top-4 right-0 text-espresso/40 hover:text-red-700 p-1 rounded transition-colors cursor-pointer"
                      aria-label={`Remove ${item.name} (${item.variantName})`}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Panel */}
          {items.length > 0 && (
            <div className="border-t border-espresso/10 bg-cream/15 px-6 py-6 flex flex-col gap-4 text-left">
              {/* Subtotal */}
              <div className="flex items-baseline justify-between">
                <span className="font-serif text-sm font-semibold text-espresso uppercase tracking-wider">
                  Subtotal
                </span>
                <span className="font-serif text-xl font-bold text-espresso">
                  £{subtotal.toFixed(2)}
                </span>
              </div>

              {/* Notice */}
              <p className="text-xs text-espresso/60 leading-relaxed font-sans">
                Shipping and taxes calculated at checkout.
              </p>

              {/* Checkout Button */}
              <button
                onClick={() => alert('Proceeding to checkout simulation...')}
                className="w-full h-12 bg-espresso hover:bg-espresso-light text-cream font-serif font-medium text-base rounded shadow tracking-wide uppercase transition-all duration-300 cursor-pointer active:scale-[0.99]"
              >
                Proceed to Checkout
              </button>

              {/* Clear Cart Button */}
              <button
                onClick={onClearAll}
                className="text-xs text-espresso/50 hover:text-espresso font-semibold underline underline-offset-4 cursor-pointer text-center py-1 transition-colors"
              >
                Clear All Bag Items
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
