import { useEffect, useRef, useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import { useUI } from '@/contexts/UIContext';
import MobileMenu from './MobileMenu';
import MegaMenu from './MegaMenu';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const { totalItems } = useCart();
  const { cartOpen, setCartOpen, mobileMenuOpen, setMobileMenuOpen } = useUI();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          scrolled
            ? 'bg-warm-white/95 backdrop-blur-[12px] border-b border-black/[0.06]'
            : 'bg-transparent'
        }`}
        style={{ height: '80px' }}
      >
        <div className="max-w-[1400px] mx-auto h-full flex items-center justify-between page-padding">
          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-[5px] p-2 -ml-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block w-5 h-[1.5px] transition-all duration-300 ${scrolled || !mobileMenuOpen ? 'bg-deep-charcoal' : 'bg-warm-white'}`} />
            <span className={`block w-5 h-[1.5px] transition-all duration-300 ${scrolled || !mobileMenuOpen ? 'bg-deep-charcoal' : 'bg-warm-white'}`} />
            <span className={`block w-5 h-[1.5px] transition-all duration-300 ${scrolled || !mobileMenuOpen ? 'bg-deep-charcoal' : 'bg-warm-white'}`} />
          </button>

          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className={`label-style text-[14px] tracking-[0.25em] transition-colors duration-300 ${
              scrolled ? 'text-deep-charcoal' : 'text-warm-white'
            } md:text-deep-charcoal`}
          >
            MAREN
          </button>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-8">
            {[
              { label: 'Shop', action: () => scrollToSection('featured') },
              { label: 'Collections', action: () => scrollToSection('parallax-grid') },
              { label: 'Stories', action: () => scrollToSection('brand-story') },
              { label: 'About', action: () => scrollToSection('brand-story') },
            ].map((item) => (
              <button
                key={item.label}
                onClick={item.action}
                className={`label-style relative group transition-colors duration-300 ${
                  scrolled ? 'text-deep-charcoal' : 'text-warm-white'
                } md:text-deep-charcoal`}
              >
                {item.label}
                <span className="absolute bottom-[-4px] left-0 w-full h-[1px] bg-current origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)]" />
              </button>
            ))}
          </div>

          {/* Right icons */}
          <div className="flex items-center gap-5">
            {/* Search */}
            <button
              className={`transition-colors duration-300 ${
                scrolled ? 'text-deep-charcoal' : 'text-warm-white'
              } md:text-deep-charcoal`}
              aria-label="Search"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>

            {/* Cart */}
            <button
              onClick={() => setCartOpen(!cartOpen)}
              className={`relative transition-colors duration-300 ${
                scrolled ? 'text-deep-charcoal' : 'text-warm-white'
              } md:text-deep-charcoal`}
              aria-label="Cart"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-2 w-4 h-4 bg-gold-accent text-white text-[9px] font-medium rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      <MobileMenu />
      <MegaMenu />
    </>
  );
}
