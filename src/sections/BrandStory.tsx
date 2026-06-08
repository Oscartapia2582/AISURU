import SplitRevealHeading from '@/components/SplitRevealHeading';
import AnimatedSection, { AnimatedItem } from '@/components/AnimatedSection';
import Button from '@/components/Button';

export default function BrandStory() {
  return (
    <section id="brand-story" className="bg-warm-sand section-padding">
      <div className="max-w-[800px] mx-auto page-padding text-center">
        <AnimatedSection stagger={0.1} duration={0.8}>
          <AnimatedItem>
            <span className="label-style text-gold-accent block mb-6">
              Our Story
            </span>
          </AnimatedItem>

          <AnimatedItem>
            <SplitRevealHeading
              as="h2"
              className="font-display text-[clamp(2rem,4.5vw,4.5rem)] font-light text-deep-charcoal leading-[1.1]"
            >
              Made with Intention
            </SplitRevealHeading>
          </AnimatedItem>

          <AnimatedItem>
            <p className="text-deep-charcoal/80 text-[clamp(1rem,1.2vw,1.25rem)] leading-[1.8] mt-8">
              Maren began in a small Copenhagen workshop, where founder Elise
              Maren believed that the objects we live with should be crafted as
              carefully as the lives we build around them. Every piece in our
              collection is designed to last — not just in material, but in
              meaning. We partner with artisans across Scandinavia and Japan,
              combining traditional techniques with modern sensibility.
            </p>
          </AnimatedItem>

          <AnimatedItem>
            <div className="mt-10 inline-block">
              <Button variant="ghost">Read Our Story</Button>
            </div>
          </AnimatedItem>
        </AnimatedSection>
      </div>
    </section>
  );
}
