import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitRevealHeading from '@/components/SplitRevealHeading';
import AnimatedSection, { AnimatedItem } from '@/components/AnimatedSection';
import Button from '@/components/Button';

gsap.registerPlugin(ScrollTrigger);

export default function SplitFeature() {
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!imageRef.current) return;

    const anim = gsap.fromTo(
      imageRef.current,
      { x: -60, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1.0,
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
    <section className="bg-warm-white">
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-[600px]">
        {/* Image */}
        <div ref={imageRef} className="overflow-hidden" style={{ opacity: 0 }}>
          <img
            src="/assets/collection-dining.jpg"
            alt="The Dining Edit"
            className="w-full h-full min-h-[400px] md:min-h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center px-[clamp(40px,6vw,100px)] py-16 md:py-0">
          <AnimatedSection stagger={0.15} duration={0.8} triggerStart="top 80%">
            <AnimatedItem>
              <span className="label-style text-gold-accent block mb-5">
                The Dining Edit
              </span>
            </AnimatedItem>

            <AnimatedItem>
              <SplitRevealHeading
                as="h2"
                className="font-display text-[clamp(2rem,4.5vw,4.5rem)] font-light text-deep-charcoal leading-[1.1]"
              >
                Gather Around
              </SplitRevealHeading>
            </AnimatedItem>

            <AnimatedItem>
              <p className="text-deep-charcoal/75 text-[clamp(1rem,1.2vw,1.25rem)] leading-[1.7] max-w-[460px] mt-6">
                From handmade ceramic tableware to solid walnut dining tables,
                our dining collection is designed for the moments that bring
                people together. Each piece is food-safe, sustainably sourced,
                and built to become part of your family's story.
              </p>
            </AnimatedItem>

            <AnimatedItem>
              <div className="mt-8">
                <Button variant="primaryDark">Explore Dining</Button>
              </div>
            </AnimatedItem>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
