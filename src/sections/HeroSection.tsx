import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitRevealHeading from '@/components/SplitRevealHeading';
import Button from '@/components/Button';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const cta1Ref = useRef<HTMLDivElement>(null);
  const cta2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !videoRef.current) return;

    // Hero parallax on scroll
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        if (videoRef.current) {
          gsap.set(videoRef.current, { yPercent: self.progress * 10 });
        }
        if (overlayRef.current) {
          const baseOpacity = 0;
          gsap.set(overlayRef.current, { opacity: baseOpacity + self.progress * 0.1 });
        }
      },
    });

    return () => { st.kill(); };
  }, []);

  useEffect(() => {
    // Entrance animations
    if (subRef.current) {
      gsap.fromTo(subRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.8 }
      );
    }
    if (cta1Ref.current) {
      gsap.fromTo(cta1Ref.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 1.0 }
      );
    }
    if (cta2Ref.current) {
      gsap.fromTo(cta2Ref.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 1.2 }
      );
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden"
    >
      {/* Video background */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        poster="/assets/hero-bg.jpg"
        className="absolute inset-0 w-full h-full object-cover will-change-transform"
      >
        <source src="/assets/hero-video.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to right, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.2) 60%, rgba(0,0,0,0.05) 100%)',
        }}
      />
      <div ref={overlayRef} className="absolute inset-0 bg-black/0" />

      {/* Content */}
      <div className="relative z-[2] flex items-center h-full page-padding">
        <div className="max-w-[600px]">
          <SplitRevealHeading
            as="h1"
            className="font-display text-[clamp(2.5rem,6vw,6rem)] font-light text-warm-white leading-[1.05]"
            duration={1.2}
            stagger={0.04}
            rotation={2}
            triggerOnScroll={false}
            delay={0.2}
          >
            Design for the Everyday
          </SplitRevealHeading>

          <p
            ref={subRef}
            className="text-warm-white/85 text-[clamp(1rem,1.2vw,1.25rem)] leading-[1.7] max-w-[420px] mt-6 opacity-0"
          >
            Handcrafted furniture and homeware, designed with intention for the
            spaces you inhabit.
          </p>

          <div ref={cta1Ref} className="mt-10 opacity-0">
            <Button variant="primaryLight">Comprar ahora</Button>
          </div>

          <div ref={cta2Ref} className="mt-4 opacity-0">
            <Button
              variant="ghost"
              className="!border-warm-white !text-warm-white hover:!bg-warm-white hover:!text-near-black"
            >
              Explorar colección
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
