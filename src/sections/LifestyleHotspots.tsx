import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { hotspotProducts } from '@/data/products';
import HotspotMarker from '@/components/HotspotMarker';

gsap.registerPlugin(ScrollTrigger);

const hotspots = [
  { product: hotspotProducts[0], top: '62%', left: '35%' },
  { product: hotspotProducts[1], top: '74%', left: '52%' },
  { product: hotspotProducts[2], top: '38%', left: '72%' },
  { product: hotspotProducts[3], top: '85%', left: '48%' },
];

export default function LifestyleHotspots() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const hotspotsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!imageRef.current) return;

    const imgAnim = gsap.fromTo(
      imageRef.current,
      { scale: 0.95, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 1.4,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      }
    );

    // Hotspot stagger
    if (hotspotsRef.current) {
      const dots = hotspotsRef.current.querySelectorAll('.hotspot-container');
      const dotAnim = gsap.fromTo(
        dots,
        { opacity: 0, scale: 0 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          ease: 'back.out(1.7)',
          stagger: 0.15,
          delay: 0.5,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );
      return () => { imgAnim.kill(); dotAnim.kill(); };
    }

    return () => { imgAnim.kill(); };
  }, []);

  return (
    <section ref={sectionRef} className="bg-warm-white section-padding pb-0">
      <div className="max-w-[1400px] mx-auto page-padding">
        <span className="label-style text-muted-sage block mb-6">
          Shop the Room
        </span>

        <div
          ref={imageRef}
          className="relative w-full aspect-[16/9] md:aspect-[16/9] overflow-hidden"
          style={{ borderRadius: '2px', opacity: 0 }}
        >
          <img
            src="/assets/lifestyle-room.jpg"
            alt="Shop the Room - Living room styled with Maren products"
            className="w-full h-full object-cover"
          />

          {/* Hotspots */}
          <div ref={hotspotsRef}>
            {hotspots.map((h, i) => (
              <div key={i} className="hotspot-container" style={{ opacity: 0 }}>
                <HotspotMarker
                  product={h.product}
                  top={h.top}
                  left={h.left}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
