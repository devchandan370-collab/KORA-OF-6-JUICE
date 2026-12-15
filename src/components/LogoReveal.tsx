import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ANIMATION_CONFIG } from '../data/beverages';

interface LogoRevealProps {
  onComplete: () => void;
}

export function LogoReveal({ onComplete }: LogoRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const emblemRef = useRef<SVGSVGElement | null>(null);
  const wordmarkRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const finishedRef = useRef(false);

  const triggerExit = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    const container = containerRef.current;
    if (!container) {
      onComplete();
      return;
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      onComplete();
      return;
    }
    gsap.to(container, {
      opacity: 0,
      scale: 1.02,
      duration: 0.42,
      ease: 'power2.inOut',
      onComplete,
    });
  };

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      const timer = window.setTimeout(triggerExit, 450);
      return () => window.clearTimeout(timer);
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          triggerExit();
        },
      });

      tl.fromTo(
        emblemRef.current,
        { scale: 0.84, opacity: 0, rotate: -8 },
        { scale: 1, opacity: 1, rotate: 0, duration: 0.55, ease: 'power3.out' }
      )
        .fromTo(
          wordmarkRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' },
          '-=0.3'
        )
        .fromTo(
          barRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: ANIMATION_CONFIG.introRevealDuration * 0.6,
            ease: 'power2.inOut',
          },
          '-=0.15'
        );
    }, containerRef);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        triggerExit();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      ctx.revert();
      window.removeEventListener('keydown', handleKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-label="Brand introduction"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#18291D] text-[#E3EBCB] px-6"
    >
      <div className="flex flex-col items-center gap-5 text-center">
        <svg
          ref={emblemRef}
          viewBox="0 0 80 80"
          className="w-16 h-16 opacity-0"
          aria-hidden="true"
        >
          <rect
            x="16"
            y="16"
            width="48"
            height="48"
            rx="12"
            fill="none"
            stroke="#E3EBCB"
            strokeWidth="2.5"
          />
          <path
            d="M24 44 C34 32, 46 52, 56 36"
            fill="none"
            stroke="#8EA85D"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="40" cy="27" r="3" fill="#E3EBCB" />
        </svg>

        <div ref={wordmarkRef} className="opacity-0">
          <p className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#F7FAF2]">
            KŌRĪ
          </p>
          <p className="mt-2 text-xs tracking-widest text-[#C3D7A6]">
            Six Flavour Universes
          </p>
        </div>

        <div className="w-40 h-0.5 bg-[#E3EBCB]/20 overflow-hidden rounded-full mt-2">
          <div
            ref={barRef}
            className="w-full h-full bg-[#E3EBCB] origin-left scale-x-0"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={triggerExit}
        className="mt-10 px-5 py-2.5 text-sm font-medium rounded-full border border-[#E3EBCB]/30 text-[#E3EBCB] hover:bg-[#E3EBCB] hover:text-[#18291D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
      >
        Skip intro
      </button>
    </div>
  );
}
