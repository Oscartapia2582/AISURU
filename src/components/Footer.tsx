import { useState } from 'react';

const footerColumns = [
  {
    title: 'Shop',
    links: ['All Products', 'New Arrivals', 'Best Sellers', 'Sale'],
  },
  {
    title: 'Company',
    links: ['About Us', 'Sustainability', 'Careers', 'Press'],
  },
  {
    title: 'Support',
    links: ['Contact', 'Shipping', 'Returns', 'FAQ'],
  },
];

export default function Footer() {
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  return (
    <footer className="bg-warm-sand">
      <div className="max-w-[1400px] mx-auto pt-20 pb-10 page-padding">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] gap-10">
          {/* Brand column */}
          <div>
            <span className="label-style text-deep-charcoal text-[14px] tracking-[0.25em]">
              MAREN
            </span>
            <p className="mt-4 text-muted-sage text-[clamp(0.875rem,1vw,1rem)] leading-relaxed max-w-[280px]">
              Thoughtfully designed for the spaces that matter.
            </p>
            <div className="flex items-center gap-4 mt-6">
              {/* Instagram */}
              <a href="#" className="text-muted-sage hover:text-deep-charcoal transition-colors duration-300" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              {/* Pinterest */}
              <a href="#" className="text-muted-sage hover:text-deep-charcoal transition-colors duration-300" aria-label="Pinterest">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M8 12c0-2.2 1.8-4 4-4s4 1.8 4 4c0 2.2-1.8 4-4 4" />
                  <path d="M10 20l1-6" />
                </svg>
              </a>
            </div>
          </div>

          {/* Other columns */}
          {footerColumns.map((col) => (
            <div key={col.title}>
              {/* Desktop heading */}
              <h4 className="label-style text-deep-charcoal mb-4 hidden md:block">
                {col.title}
              </h4>
              {/* Mobile accordion */}
              <button
                className="label-style text-deep-charcoal mb-0 md:hidden flex items-center justify-between w-full py-3 border-b border-black/[0.06]"
                onClick={() => setOpenAccordion(openAccordion === col.title ? null : col.title)}
              >
                {col.title}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className={`transition-transform duration-300 ${openAccordion === col.title ? 'rotate-180' : ''}`}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              <ul
                className={`space-y-3 transition-all duration-300 md:max-h-none overflow-hidden ${
                  openAccordion === col.title ? 'max-h-[300px] mt-3' : 'max-h-0 md:max-h-none'
                }`}
              >
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-muted-sage text-[clamp(0.875rem,1vw,1rem)] hover:text-deep-charcoal transition-colors duration-300 relative group inline-block"
                    >
                      {link}
                      <span className="absolute bottom-[-2px] left-0 w-full h-[1px] bg-current origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-[400ms]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-6 border-t border-black/[0.08] flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="label-style text-muted-sage">
            2025 Maren. All rights reserved.
          </span>
          <div className="flex items-center gap-3 opacity-40">
            {/* Visa */}
            <svg width="32" height="20" viewBox="0 0 48 30" fill="none">
              <rect width="48" height="30" rx="4" fill="#1A1F71" />
              <path d="M20 20l-3-10h4l1.5 7 3-7h4l-5 10h-4.5zM30 20l2-10h3l-2 10h-3zM10 20l3-10h4l-4.5 10h-2.5z" fill="#fff" />
            </svg>
            {/* Mastercard */}
            <svg width="32" height="20" viewBox="0 0 48 30" fill="none">
              <rect width="48" height="30" rx="4" fill="#f5f5f5" />
              <circle cx="19" cy="15" r="8" fill="#EB001B" />
              <circle cx="29" cy="15" r="8" fill="#F79E1B" />
            </svg>
            {/* Amex */}
            <svg width="32" height="20" viewBox="0 0 48 30" fill="none">
              <rect width="48" height="30" rx="4" fill="#016FD0" />
              <text x="24" y="19" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">AMEX</text>
            </svg>
          </div>
        </div>
      </div>
    </footer>
  );
}
