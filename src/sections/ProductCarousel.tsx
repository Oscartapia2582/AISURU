import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import SplitRevealHeading from '@/components/SplitRevealHeading';
import Button from '@/components/Button';

gsap.registerPlugin(ScrollTrigger);

export default function ProductCarousel() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardsRef.current) return;

    const cards = cardsRef.current.querySelectorAll('.product-card-anim');
    const anim = gsap.fromTo(
      cards,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: carouselRef.current,
          start: 'top 80%',
          once: true,
        },
      }
    );

    return () => { anim.kill(); };
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (!cardsRef.current) return;
    const cardWidth = cardsRef.current.children[0]?.clientWidth || 300;
    const gap = 24;
    cardsRef.current.scrollBy({
      left: direction === 'left' ? -(cardWidth + gap) : cardWidth + gap,
      behavior: 'smooth',
    });
  };

  return (
    <section id="featured" ref={carouselRef} className="bg-cream section-padding">
      <div className="max-w-[1400px] mx-auto page-padding">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <SplitRevealHeading
            as="h2"
            className="font-display text-[clamp(2rem,4.5vw,4.5rem)] font-light text-deep-charcoal leading-[1.1]"
          >
            Featured
          </SplitRevealHeading>
          <Button variant="textLink" arrow className="hidden md:inline-flex">
            View All Products
          </Button>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Arrows */}
          <button
            onClick={() => scroll('left')}
            className="hidden lg:flex absolute -left-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full border border-muted-sage items-center justify-center bg-warm-white/80 hover:bg-deep-charcoal hover:text-warm-white hover:border-deep-charcoal transition-all duration-300"
            aria-label="Scroll left"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button
            onClick={() => scroll('right')}
            className="hidden lg:flex absolute -right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full border border-muted-sage items-center justify-center bg-warm-white/80 hover:bg-deep-charcoal hover:text-warm-white hover:border-deep-charcoal transition-all duration-300"
            aria-label="Scroll right"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          {/* Track */}
          <div
            ref={cardsRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4"
          >
            {products.map((product) => (
              <div key={product.id} className="product-card-anim" style={{ opacity: 0 }}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 md:hidden">
          <Button variant="textLink" arrow>
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
}
