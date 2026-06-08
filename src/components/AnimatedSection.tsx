import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AnimatedSectionProps {
  children: React.ReactNode;
  variant?: 'fadeUp' | 'scaleReveal';
  stagger?: number;
  duration?: number;
  delay?: number;
  className?: string;
  triggerStart?: string;
}

export default function AnimatedSection({
  children,
  variant = 'fadeUp',
  stagger = 0.1,
  duration = 0.8,
  delay = 0,
  className = '',
  triggerStart = 'top 85%',
}: AnimatedSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const childElements = containerRef.current.querySelectorAll('.anim-child');
    if (childElements.length === 0) return;

    const fromVars =
      variant === 'fadeUp'
        ? { y: 40, opacity: 0 }
        : { scale: 0.95, opacity: 0 };

    const toVars =
      variant === 'fadeUp'
        ? { y: 0, opacity: 1, duration, ease: 'power3.out', stagger, delay }
        : { scale: 1, opacity: 1, duration, ease: 'power3.out', stagger, delay };

    const anim = gsap.fromTo(childElements, fromVars, {
      ...toVars,
      scrollTrigger: {
        trigger: containerRef.current,
        start: triggerStart,
        once: true,
      },
    });

    return () => {
      anim.kill();
    };
  }, [variant, stagger, duration, delay, triggerStart]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

export function AnimatedItem({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`anim-child ${className}`}>{children}</div>;
}
