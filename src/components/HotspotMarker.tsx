import { useState } from 'react';
import type { Product } from '@/data/products';
import { useCart } from '@/contexts/CartContext';
import { useUI } from '@/contexts/UIContext';
import Button from './Button';

interface HotspotMarkerProps {
  product: Product;
  top: string;
  left: string;
}

export default function HotspotMarker({ product, top, left }: HotspotMarkerProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { addItem } = useCart();
  const { setCartOpen } = useUI();

  const handleQuickAdd = () => {
    addItem(product);
    setCartOpen(true);
  };

  return (
    <div
      className="absolute z-10"
      style={{ top, left, transform: 'translate(-50%, -50%)' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Pulse ring */}
      <div className="absolute top-1/2 left-1/2 w-3 h-3 animate-hotspot-pulse pointer-events-none">
        <div className="w-full h-full rounded-full border border-white/60" />
      </div>
      {/* Dot */}
      <div
        className="w-3 h-3 bg-white rounded-full relative cursor-pointer shadow-[0_2px_8px_rgba(0,0,0,0.2)]"
        onClick={() => setIsHovered(!isHovered)}
      />

      {/* Tooltip */}
      <div
        className={`absolute bottom-7 left-1/2 -translate-x-1/2 bg-white px-4 py-3 shadow-[0_4px_20px_rgba(0,0,0,0.12)] min-w-[180px] transition-all duration-300 ${
          isHovered
            ? 'opacity-100 pointer-events-auto -translate-x-1/2 translate-y-[-4px]'
            : 'opacity-0 pointer-events-none translate-x-1/2 translate-y-[8px]'
        }`}
        style={{ borderRadius: '2px' }}
      >
        <p className="text-deep-charcoal text-[clamp(0.875rem,1vw,1rem)]">
          {product.name}
        </p>
        <p className="text-gold-accent text-[clamp(0.875rem,1vw,1rem)] mt-1">
          ${product.price.toLocaleString()}
        </p>
        <Button
          variant="ghost"
          compact
          className="mt-3 text-[11px]"
          onClick={handleQuickAdd}
        >
          Quick Add
        </Button>
      </div>
    </div>
  );
}
