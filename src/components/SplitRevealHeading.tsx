import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SplitRevealHeadingProps {
  children: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  duration?: number;
  stagger?: number;
  ease?: string;
  rotation?: number;
  triggerOnScroll?: boolean;
  delay?: number;
}

export default function SplitRevealHeading({
  children,
  as: Tag = 'h2',
  className = '',
  duration = 1,
  stagger = 0.03,
  ease = 'expo.out',
  rotation = 3,
  triggerOnScroll = true,
  delay = 0,
}: SplitRevealHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!containerRef.current || hasAnimated.current) return;

    const words = containerRef.current.querySelectorAll('.split-word');
    if (words.length === 0) return;

    const anim = gsap.fromTo(
      words,
      { yPercent: 50, rotation, opacity: 0 },
      {
        yPercent: 0,
        rotation: 0,
        opacity: 1,
        duration,
        ease,
        stagger,
        delay,
        scrollTrigger: triggerOnScroll
          ? {
              trigger: containerRef.current,
              start: 'top 85%',
              once: true,
            }
          : undefined,
        onComplete: () => {
          hasAnimated.current = true;
        },
      }
    );

    return () => {
      anim.kill();
    };
  }, [duration, stagger, ease, rotation, triggerOnScroll, delay]);

  const words = children.split(' ');

  return (
    <div ref={containerRef} className="overflow-hidden">
      <Tag className={className}>
        {words.map((word, i) => (
          <span
            key={i}
            className="split-word inline-block mr-[0.3em]"
            style={{ opacity: triggerOnScroll ? 0 : 1 }}
          >
            {word}
          </span>
        ))}
      </Tag>
    </div>
  );
}
