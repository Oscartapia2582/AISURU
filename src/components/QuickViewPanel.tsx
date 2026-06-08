import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { products } from '@/data/products';
import { useCart } from '@/contexts/CartContext';
import { useUI } from '@/contexts/UIContext';
import Button from './Button';

export default function QuickViewPanel() {
  const { quickViewProduct, setQuickViewProduct } = useUI();
  const { addItem } = useCart();
  const panelRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [selectedColor, setSelectedColor] = useState<string | undefined>();
  const [quantity, setQuantity] = useState(1);

  const product = quickViewProduct
    ? products.find((p) => p.id === quickViewProduct) || null
    : null;

  useEffect(() => {
    if (product?.colors && product.colors.length > 0) {
      setSelectedColor(product.colors[0].name);
    } else {
      setSelectedColor(undefined);
    }
    setQuantity(1);
  }, [product]);

  useEffect(() => {
    if (!panelRef.current || !overlayRef.current) return;

    if (quickViewProduct) {
      gsap.to(overlayRef.current, { opacity: 1, pointerEvents: 'auto', duration: 0.3 });
      gsap.to(panelRef.current, { x: 0, duration: 0.5, ease: 'power3.out' });
    } else {
      gsap.to(overlayRef.current, { opacity: 0, pointerEvents: 'none', duration: 0.25 });
      gsap.to(panelRef.current, { x: '100%', duration: 0.4, ease: 'power3.in' });
    }
  }, [quickViewProduct]);

  if (!product) return null;

  return (
    <>
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[149] bg-black/40 opacity-0 pointer-events-none"
        onClick={() => setQuickViewProduct(null)}
      />
      <div
        ref={panelRef}
        className="fixed top-0 right-0 h-screen w-full md:w-[60vw] bg-warm-white z-[150] translate-x-full overflow-y-auto"
      >
        <button
          onClick={() => setQuickViewProduct(null)}
          className="absolute top-6 right-6 z-10 p-1 text-deep-charcoal hover:text-muted-sage transition-colors"
          aria-label="Close quick view"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="flex flex-col md:flex-row h-full">
          {/* Image */}
          <div className="w-full md:w-1/2 h-[50vh] md:h-full shrink-0">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
            <h2 className="font-display text-[clamp(1.5rem,3vw,2.5rem)] font-light text-deep-charcoal">
              {product.name}
            </h2>
            <p className="text-gold-accent text-[clamp(0.875rem,1vw,1rem)] mt-2">
              ${product.price.toLocaleString()}
            </p>
            <p className="text-deep-charcoal/70 text-[clamp(0.875rem,1vw,1rem)] leading-relaxed mt-6 max-w-[400px]">
              {product.description}
            </p>

            {/* Color selector */}
            {product.colors && product.colors.length > 0 && (
              <div className="mt-8">
                <span className="label-style text-deep-charcoal mb-3 block">
                  Color: {selectedColor}
                </span>
                <div className="flex gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`w-5 h-5 rounded-full border transition-all duration-200 ${
                        selectedColor === color.name
                          ? 'border-deep-charcoal border-2'
                          : 'border-black/10 hover:border-black/30'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                      aria-label={`Select ${color.name}`}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mt-8">
              <span className="label-style text-deep-charcoal mb-3 block">Quantity</span>
              <div className="flex items-center border border-muted-sage w-fit">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center text-deep-charcoal"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="w-10 h-10 flex items-center justify-center text-deep-charcoal border-x border-muted-sage">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center text-deep-charcoal"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-8 space-y-4">
              <Button
                variant="primaryDark"
                fullWidth
                onClick={() => {
                  addItem(product, selectedColor);
                  setQuickViewProduct(null);
                }}
              >
                Add to Cart
              </Button>
              <Button variant="textLink" arrow onClick={() => setQuickViewProduct(null)}>
                View Full Details
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
