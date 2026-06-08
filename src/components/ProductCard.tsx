import type { Product } from '@/data/products';
import { useUI } from '@/contexts/UIContext';
import { useCart } from '@/contexts/CartContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { setQuickViewProduct, setCartOpen } = useUI();
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem(product);
    setCartOpen(true);
  };

  return (
    <div className="flex-shrink-0 w-[calc(50%-12px)] md:w-[calc(33.333%-16px)] lg:w-[calc(25%-18px)] snap-start group cursor-pointer">
      <div className="relative overflow-hidden aspect-[3/4]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-[1.04]"
        />
        {/* Quick add overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-out">
          <button
            onClick={handleAddToCart}
            className="w-full bg-warm-white/95 backdrop-blur-sm py-3 label-style text-deep-charcoal text-center hover:bg-near-black hover:text-warm-white transition-colors duration-300"
          >
            Quick Add
          </button>
        </div>
      </div>
      <div className="mt-4">
        <button
          onClick={() => setQuickViewProduct(product.id)}
          className="font-display text-[clamp(1.25rem,2vw,1.75rem)] font-light text-deep-charcoal relative group/name"
        >
          {product.name}
          <span className="absolute bottom-[-2px] left-0 w-full h-[1px] bg-current origin-left scale-x-0 group-hover/name:scale-x-100 transition-transform duration-[400ms]" />
        </button>
        <p className="text-gold-accent text-[clamp(0.875rem,1vw,1rem)] mt-1">
          ${product.price.toLocaleString()}
        </p>
      </div>
    </div>
  );
}
