import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { testimonials } from '@/data/products';
import SplitRevealHeading from '@/components/SplitRevealHeading';

gsap.registerPlugin(ScrollTrigger);

export default function Testimonials() {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardsRef.current) return;

    const cards = cardsRef.current.querySelectorAll('.testimonial-card');
    const anim = gsap.fromTo(
      cards,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: cardsRef.current,
          start: 'top 85%',
          once: true,
        },
      }
    );

    return () => { anim.kill(); };
  }, []);

  return (
    <section className="bg-cream section-padding">
      <div className="max-w-[1400px] mx-auto page-padding">
        <div className="text-center mb-14">
          <SplitRevealHeading
            as="h2"
            className="font-display text-[clamp(2rem,4.5vw,4.5rem)] font-light text-deep-charcoal leading-[1.1]"
          >
            What Our Customers Say
          </SplitRevealHeading>
        </div>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="testimonial-card bg-warm-white p-10 relative"
              style={{ opacity: 0, borderRadius: '2px' }}
            >
              {/* Quote icon */}
              <span
                className="absolute top-6 left-6 text-[40px] text-muted-sage/30 font-serif leading-none select-none"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                "
              </span>

              <p className="text-deep-charcoal text-[clamp(0.95rem,1.1vw,1.1rem)] leading-[1.7] italic mt-8">
                {t.quote}
              </p>

              <div className="flex items-center gap-4 mt-8">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-deep-charcoal text-[clamp(0.875rem,1vw,1rem)] font-medium">
                    {t.name}
                  </p>
                  <p className="text-muted-sage text-[clamp(0.75rem,0.8vw,0.875rem)]">
                    {t.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
