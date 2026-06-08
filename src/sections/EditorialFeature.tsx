import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitRevealHeading from '@/components/SplitRevealHeading';
import Button from '@/components/Button';

gsap.registerPlugin(ScrollTrigger);

export default function EditorialFeature() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!imageRef.current) return;

    const anim = gsap.fromTo(
      imageRef.current,
      { scale: 0.95, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: imageRef.current,
          start: 'top 80%',
          once: true,
        },
      }
    );

    return () => { anim.kill(); };
  }, []);

  return (
    <section ref={sectionRef} className="bg-warm-white section-padding">
      <div className="max-w-[1400px] mx-auto page-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">
          {/* Image */}
          <div ref={imageRef} className="overflow-hidden" style={{ opacity: 0 }}>
            <img
              src="/assets/editorial-chair.jpg"
              alt="The Linden Lounge Chair"
              className="w-full aspect-[3/4] md:aspect-[3/4] object-cover"
            />
          </div>

          {/* Text */}
          <div className="md:pl-0">
            <span className="label-style text-gold-accent block mb-5">
              New Arrival
            </span>

            <SplitRevealHeading
              as="h2"
              className="font-display text-[clamp(2rem,4.5vw,4.5rem)] font-light text-deep-charcoal leading-[1.1]"
            >
              The Linden Lounge Chair
            </SplitRevealHeading>

            <p className="text-deep-charcoal/75 text-[clamp(1rem,1.2vw,1.25rem)] leading-[1.7] max-w-[480px] mt-6">
              Sculptural oak frame meets hand-woven paper cord in a chair that
              honors Danish craft tradition. Each piece is made to order by
              artisans in our Copenhagen workshop, with a 6-8 week lead time
              that ensures every detail is considered.
            </p>

            <div className="mt-8">
              <Button variant="textLink" arrow>
                Discover the Linden
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
