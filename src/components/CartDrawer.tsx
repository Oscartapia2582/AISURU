import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useCart } from '@/contexts/CartContext';
import { useUI } from '@/contexts/UIContext';
import Button from './Button';

export default function CartDrawer() {
  const { cartOpen, setCartOpen } = useUI();
  const { items, removeItem, updateQuantity, subtotal } = useCart();
  const drawerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!drawerRef.current || !overlayRef.current) return;

    if (cartOpen) {
      gsap.to(overlayRef.current, { opacity: 1, pointerEvents: 'auto', duration: 0.3 });
      gsap.to(drawerRef.current, { x: 0, duration: 0.45, ease: 'power3.out' });
    } else {
      gsap.to(overlayRef.current, { opacity: 0, pointerEvents: 'none', duration: 0.25 });
      gsap.to(drawerRef.current, { x: '100%', duration: 0.35, ease: 'power3.in' });
    }
  }, [cartOpen]);

  return (
    <>
      {/* Overlay */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[199] bg-black/40 opacity-0 pointer-events-none"
        onClick={() => setCartOpen(false)}
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        className="fixed top-0 right-0 h-screen w-full md:w-[420px] bg-warm-white z-[200] translate-x-full flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-black/[0.06] shrink-0">
          <h3 className="font-display text-[clamp(1.25rem,2vw,1.75rem)] font-light text-deep-charcoal">
            Your Cart
          </h3>
          <button
            onClick={() => setCartOpen(false)}
            className="p-1 text-deep-charcoal hover:text-muted-sage transition-colors"
            aria-label="Close cart"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full px-6">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#B5BFB4" strokeWidth="1" className="mb-4">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              <p className="text-muted-sage text-[clamp(0.875rem,1vw,1rem)] mb-4">
                Your cart is empty
              </p>
              <button
                onClick={() => setCartOpen(false)}
                className="text-deep-charcoal text-[clamp(0.75rem,0.8vw,0.875rem)] label-style relative group"
              >
                Continue Shopping
                <span className="absolute bottom-[-2px] left-0 w-full h-[1px] bg-current origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-[400ms]" />
              </button>
            </div>
          ) : (
            <div className="divide-y divide-black/[0.04]">
              {items.map((item) => (
                <div key={item.product.id} className="flex gap-4 p-6">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-[100px] object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-deep-charcoal text-[clamp(0.875rem,1vw,1rem)] font-medium truncate">
                          {item.product.name}
                        </p>
                        {item.color && (
                          <p className="text-muted-sage text-xs mt-0.5">{item.color}</p>
                        )}
                      </div>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="text-muted-sage hover:text-deep-charcoal transition-colors shrink-0 mt-1"
                        aria-label={`Remove ${item.product.name}`}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-muted-sage">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center text-deep-charcoal text-sm"
                          aria-label="Decrease quantity"
                        >
                          -
                        </button>
                        <span className="w-8 h-8 flex items-center justify-center text-deep-charcoal text-sm border-x border-muted-sage">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center text-deep-charcoal text-sm"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-gold-accent text-[clamp(0.875rem,1vw,1rem)]">
                        ${(item.product.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-black/[0.06] shrink-0">
            <div className="flex items-center justify-between mb-2">
              <span className="text-deep-charcoal text-[clamp(0.875rem,1vw,1rem)]">Subtotal</span>
              <span className="text-deep-charcoal text-[clamp(0.875rem,1vw,1rem)] font-medium">
                ${subtotal.toLocaleString()}
              </span>
            </div>
            <p className="text-muted-sage text-xs mb-4">Shipping calculated at checkout</p>
            <Button variant="primaryDark" fullWidth>
              Checkout
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
