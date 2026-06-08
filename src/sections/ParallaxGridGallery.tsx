import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ParallaxCell from '@/components/ParallaxCell';

gsap.registerPlugin(ScrollTrigger);

const cells = [
  { image: '/assets/editorial-chair.jpg', colStart: 1, colEnd: 7, rowStart: 1, rowEnd: 5, yPercent: 14 },
  { image: '/assets/editorial-lamp.jpg', colStart: 7, colEnd: 13, rowStart: 2, rowEnd: 5, yPercent: 10 },
  { image: '/assets/editorial-shelf.jpg', colStart: 10, colEnd: 17, rowStart: 5, rowEnd: 10, yPercent: 12 },
  { image: '/assets/editorial-table.jpg', colStart: 1, colEnd: 10, rowStart: 6, rowEnd: 10, yPercent: 8 },
];

export default function ParallaxGridGallery() {
  const gridRef = useRef<HTMLDivElement>(null);
  const cellRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!gridRef.current) return;

    const animations = cellRefs.current.map((cell, i) => {
      if (!cell) return null;
      return gsap.fromTo(
        cell,
        { opacity: 0, scale: 0.97 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.0,
          ease: 'power3.out',
          delay: i * 0.15,
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );
    });

    return () => {
      animations.forEach((a) => a?.kill());
    };
  }, []);

  return (
    <section id="parallax-grid" className="bg-warm-white pb-[clamp(80px,10vw,160px)]">
      <div ref={gridRef} className="relative px-[5vw]">
        {/* Desktop Grid */}
        <div
          className="hidden md:grid gap-[2vw]"
          style={{
            gridTemplateColumns: 'repeat(16, 1fr)',
            gridAutoRows: '15vw',
          }}
        >
          {cells.map((cell, i) => (
            <div
              key={i}
              ref={(el) => { cellRefs.current[i] = el; }}
              style={{ opacity: 0 }}
            >
              <ParallaxCell
                image={cell.image}
                colStart={cell.colStart}
                colEnd={cell.colEnd}
                rowStart={cell.rowStart}
                rowEnd={cell.rowEnd}
                yPercent={cell.yPercent}
              />
            </div>
          ))}
        </div>

        {/* Mobile Grid */}
        <div className="grid grid-cols-2 gap-3 md:hidden">
          {cells.map((cell, i) => (
            <div
              key={`mobile-${i}`}
              ref={(el) => { if (!cellRefs.current[i]) cellRefs.current[i] = el; }}
              className="aspect-square overflow-hidden"
              style={{ opacity: 0 }}
            >
              <img
                src={cell.image}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Overlay label */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[5] pointer-events-none text-center">
          <h2
            className="font-display text-[clamp(2.5rem,6vw,6rem)] font-light text-warm-white leading-[1.05]"
            style={{ textShadow: '0 2px 30px rgba(0,0,0,0.3)' }}
          >
            The Collection
          </h2>
        </div>
      </div>
    </section>
  );
}
