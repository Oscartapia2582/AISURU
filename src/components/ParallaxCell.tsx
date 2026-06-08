import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ParallaxCellProps {
  image: string;
  colStart: number;
  colEnd: number;
  rowStart: number;
  rowEnd: number;
  yPercent?: number;
  className?: string;
}

export default function ParallaxCell({
  image,
  colStart,
  colEnd,
  rowStart,
  rowEnd,
  yPercent = 12,
  className = '',
}: ParallaxCellProps) {
  const cellRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cellRef.current || !imgRef.current) return;

    const img = imgRef.current;
    const parent = cellRef.current;

    const st = ScrollTrigger.create({
      trigger: parent,
      scrub: true,
      onUpdate: (self) => {
        const y = gsap.utils.interpolate(-yPercent, yPercent, self.progress);
        gsap.set(img, { yPercent: y });
      },
    });

    return () => {
      st.kill();
    };
  }, [yPercent]);

  return (
    <div
      ref={cellRef}
      className={`relative overflow-hidden will-change-transform ${className}`}
      style={{
        gridColumn: `${colStart} / ${colEnd}`,
        gridRow: `${rowStart} / ${rowEnd}`,
      }}
    >
      <div
        ref={imgRef}
        className="w-full h-[124%] absolute top-[-12%] left-0 will-change-transform"
        style={{
          backgroundImage: `url(${image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
    </div>
  );
}
