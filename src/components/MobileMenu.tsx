import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useUI } from '@/contexts/UIContext';

export default function MobileMenu() {
  const { mobileMenuOpen, setMobileMenuOpen } = useUI();
  const overlayRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!overlayRef.current || !linksRef.current) return;
    const links = linksRef.current.querySelectorAll('.mobile-link');

    if (mobileMenuOpen) {
      gsap.to(overlayRef.current, {
        opacity: 1,
        pointerEvents: 'auto',
        duration: 0.4,
        ease: 'power3.out',
      });
      gsap.fromTo(
        links,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.6,
          ease: 'power3.out',
          delay: 0.15,
        }
      );
    } else {
      gsap.to(overlayRef.current, {
        opacity: 0,
        pointerEvents: 'none',
        duration: 0.3,
        ease: 'power3.in',
      });
    }
  }, [mobileMenuOpen]);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 400);
  };

  const menuItems = [
    { label: 'Shop', id: 'featured' },
    { label: 'Collections', id: 'parallax-grid' },
    { label: 'Stories', id: 'brand-story' },
    { label: 'About', id: 'brand-story' },
  ];

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[99] bg-warm-white opacity-0 pointer-events-none md:hidden"
    >
      <button
        onClick={() => setMobileMenuOpen(false)}
        className="absolute top-6 right-6 p-2 text-deep-charcoal"
        aria-label="Close menu"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
      <div
        ref={linksRef}
        className="flex flex-col items-center justify-center h-full gap-8"
      >
        {menuItems.map((item) => (
          <button
            key={item.label}
            onClick={() => scrollTo(item.id)}
            className="mobile-link font-display text-[clamp(2rem,8vw,4rem)] font-light text-deep-charcoal opacity-0"
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
