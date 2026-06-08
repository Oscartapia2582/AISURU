import { useState } from 'react';
import SplitRevealHeading from '@/components/SplitRevealHeading';
import AnimatedSection, { AnimatedItem } from '@/components/AnimatedSection';
import Button from '@/components/Button';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <section className="bg-warm-sand section-padding">
      <div className="max-w-[600px] mx-auto page-padding text-center">
        <AnimatedSection stagger={0.1} duration={0.8}>
          <AnimatedItem>
            <SplitRevealHeading
              as="h2"
              className="font-display text-[clamp(2rem,4.5vw,4.5rem)] font-light text-deep-charcoal leading-[1.1]"
            >
              Join the Maren Studio
            </SplitRevealHeading>
          </AnimatedItem>

          <AnimatedItem>
            <p className="text-deep-charcoal/70 text-[clamp(0.875rem,1vw,1rem)] mt-5 max-w-[480px] mx-auto">
              Be the first to discover new collections, artisan stories, and
              exclusive offers. We write rarely, but always with intention.
            </p>
          </AnimatedItem>

          <AnimatedItem>
            {submitted ? (
              <div className="mt-10">
                <p className="text-gold-accent label-style">
                  Thank you for subscribing.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-10">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  className="w-full max-w-[400px] bg-transparent border-0 border-b border-deep-charcoal py-4 text-deep-charcoal text-[clamp(0.875rem,1vw,1rem)] placeholder:text-deep-charcoal/40 focus:outline-none focus:border-gold-accent transition-colors duration-300"
                />
                <div className="mt-6">
                  <Button variant="primaryDark" type="submit">
                    Subscribe
                  </Button>
                </div>
              </form>
            )}
          </AnimatedItem>

          <AnimatedItem>
            <p className="text-muted-sage text-[clamp(0.625rem,0.65vw,0.75rem)] mt-4 tracking-[0.05em]">
              No spam, ever. Unsubscribe anytime.
            </p>
          </AnimatedItem>
        </AnimatedSection>
      </div>
    </section>
  );
}
