import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useUI } from '@/contexts/UIContext';

const categories = [
  {
    title: 'Furniture',
    links: ['Lounge Chairs', 'Sofas', 'Tables', 'Stools', 'Shelving'],
  },
  {
    title: 'Lighting',
    links: ['Floor Lamps', 'Table Lamps', 'Pendant Lights', 'Wall Lights'],
  },
  {
    title: 'Decor',
    links: ['Vases', 'Bowls', 'Wall Art', 'Mirrors', 'Candles'],
  },
  {
    title: 'Textiles',
    links: ['Throws', 'Cushions', 'Rugs', 'Curtains'],
  },
];

export default function MegaMenu() {
  const { megaMenuOpen, setMegaMenuOpen } = useUI();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!panelRef.current) return;
    if (megaMenuOpen) {
      gsap.to(panelRef.current, {
        opacity: 1,
        y: 0,
        pointerEvents: 'auto',
        duration: 0.3,
        ease: 'power2.out',
      });
    } else {
      gsap.to(panelRef.current, {
        opacity: 0,
        y: -10,
        pointerEvents: 'none',
        duration: 0.2,
        ease: 'power2.in',
      });
    }
  }, [megaMenuOpen]);

  return (
    <div
      ref={panelRef}
      className="fixed top-[80px] left-0 right-0 z-[95] bg-warm-white shadow-[0_8px_40px_rgba(0,0,0,0.06)] opacity-0 pointer-events-none -translate-y-[10px]"
      onMouseEnter={() => setMegaMenuOpen(true)}
      onMouseLeave={() => setMegaMenuOpen(false)}
    >
      <div className="max-w-[1400px] mx-auto page-padding py-12">
        <div className="grid grid-cols-5 gap-10">
          {categories.map((cat) => (
            <div key={cat.title}>
              <h4 className="label-style text-deep-charcoal mb-4">{cat.title}</h4>
              <ul className="space-y-3">
                {cat.links.map((link) => (
                  <li key={link}>
                    <button className="text-muted-sage text-[clamp(0.875rem,1vw,1rem)] hover:text-deep-charcoal transition-colors duration-300 relative group">
                      {link}
                      <span className="absolute bottom-[-2px] left-0 w-full h-[1px] bg-current origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-[400ms]" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="relative aspect-[3/4] overflow-hidden">
            <img
              src="/assets/editorial-chair.jpg"
              alt="New Arrivals"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20 flex items-end p-4">
              <span className="label-style text-warm-white">New Arrivals</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
