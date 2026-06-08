import React from 'react';

interface ButtonProps {
  variant?: 'primaryDark' | 'primaryLight' | 'ghost' | 'textLink';
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit';
  fullWidth?: boolean;
  compact?: boolean;
  arrow?: boolean;
}

export default function Button({
  variant = 'primaryDark',
  children,
  onClick,
  className = '',
  type = 'button',
  fullWidth = false,
  compact = false,
  arrow = false,
}: ButtonProps) {
  const baseClasses = `label-style inline-flex items-center justify-center transition-all duration-300 cursor-pointer ${
    fullWidth ? 'w-full' : ''
  } ${compact ? 'py-1.5 px-4 text-[11px]' : 'py-3.5 px-9'} ${className}`;

  const variantClasses = {
    primaryDark: 'bg-near-black text-warm-white hover:bg-deep-charcoal',
    primaryLight: 'bg-warm-white text-near-black hover:bg-cream',
    ghost: 'bg-transparent border border-deep-charcoal text-deep-charcoal hover:bg-deep-charcoal hover:text-warm-white',
    textLink: 'bg-transparent text-deep-charcoal p-0 relative group',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]}`}
    >
      {children}
      {arrow && (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="ml-2 group-hover:translate-x-1 transition-transform duration-300"
        >
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      )}
      {variant === 'textLink' && (
        <span className="absolute bottom-[-2px] left-0 w-full h-[1px] bg-current origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-[400ms] ease-[cubic-bezier(0.25,0.1,0.25,1)]" />
      )}
    </button>
  );
}
