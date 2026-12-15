import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { ArrowLeft, ArrowRight, Plus, SlidersHorizontal } from 'lucide-react';
import {
  ANIMATION_CONFIG,
  CupSizeId,
  FLAVOUR_UNIVERSES,
  FlavourUniverse,
  SIZE_OPTIONS,
} from '../data/beverages';
import {
  calculateItemUnitPrice,
  formatCurrency,
  formatProgressIndicator,
  getDefaultCustomization,
  wrapIndex,
} from '../utils/pricing';
import { getAlphaCutoutUrl, preloadFlavourCutouts } from '../utils/alphaCutout';
import { IngredientArtwork } from './IngredientArtwork';

gsap.registerPlugin(Draggable);

interface HeroStageProps {
  activeIndex: number;
  transitionDirection: 1 | -1;
  onSelectUniverse: (index: number, direction?: 1 | -1) => void;
  selectedSize: CupSizeId;
  onSelectSize: (size: CupSizeId) => void;
  onOpenCustomizer: (universe: FlavourUniverse, size: CupSizeId) => void;
  onQuickAdd: (universe: FlavourUniverse, size: CupSizeId) => void;
}

export function HeroStage({
  activeIndex,
  transitionDirection,
  onSelectUniverse,
  selectedSize,
  onSelectSize,
  onOpenCustomizer,
  onQuickAdd,
}: HeroStageProps) {
  const activeUniverse = FLAVOUR_UNIVERSES[activeIndex];
  const [cutoutUrls, setCutoutUrls] = useState<Record<string, string>>({});
  const [outgoingUniverse, setOutgoingUniverse] = useState<FlavourUniverse | null>(
    null
  );
  const [isMobile, setIsMobile] = useState(false);

  const stageRef = useRef<HTMLElement | null>(null);
  const bgWipeRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLDivElement | null>(null);
  const outgoingHeadlineRef = useRef<HTMLDivElement | null>(null);
  const cupStageRef = useRef<HTMLDivElement | null>(null);
  const outgoingCupRef = useRef<HTMLDivElement | null>(null);
  const shadowRef = useRef<HTMLDivElement | null>(null);
  const detailsRef = useRef<HTMLDivElement | null>(null);
  const particlesLayerRef = useRef<HTMLDivElement | null>(null);
  const outgoingParticlesRef = useRef<HTMLDivElement | null>(null);

  const isTransitioningRef = useRef(false);
  const prevIndexRef = useRef(activeIndex);
  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;

  const masterTlRef = useRef<gsap.core.Timeline | null>(null);
  const floatTweensRef = useRef<gsap.core.Tween[]>([]);
  const pointerQuickRef = useRef<{
    bgX: gsap.QuickToFunc;
    bgY: gsap.QuickToFunc;
    midX: gsap.QuickToFunc;
    midY: gsap.QuickToFunc;
    fgX: gsap.QuickToFunc;
    fgY: gsap.QuickToFunc;
    cupRot: gsap.QuickToFunc;
    cupX: gsap.QuickToFunc;
  } | null>(null);

  useEffect(() => {
    const updateViewport = () => {
      setIsMobile(window.innerWidth < 768);
    };
    updateViewport();
    window.addEventListener('resize', updateViewport);
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  // Load & cache alpha-cutout PNG URLs for active + adjacent universes first, then all 6
  useEffect(() => {
    const prevIdx = wrapIndex(activeIndex, -1, FLAVOUR_UNIVERSES.length);
    const nextIdx = wrapIndex(activeIndex, 1, FLAVOUR_UNIVERSES.length);
    const priorityPaths = [
      FLAVOUR_UNIVERSES[activeIndex].cupImagePath,
      FLAVOUR_UNIVERSES[nextIdx].cupImagePath,
      FLAVOUR_UNIVERSES[prevIdx].cupImagePath,
    ];
    const remainingPaths = FLAVOUR_UNIVERSES.map((u) => u.cupImagePath).filter(
      (p) => !priorityPaths.includes(p)
    );

    let cancelled = false;
    const loadPaths = async (paths: string[]) => {
      await Promise.all(
        paths.map(async (path) => {
          const cutout = await getAlphaCutoutUrl(path);
          if (!cancelled) {
            setCutoutUrls((prev) =>
              prev[path] === cutout ? prev : { ...prev, [path]: cutout }
            );
          }
        })
      );
    };

    void loadPaths(priorityPaths).then(() => {
      preloadFlavourCutouts(remainingPaths);
      void loadPaths(remainingPaths);
    });

    return () => {
      cancelled = true;
    };
  }, [activeIndex]);

  const requestNavigate = (targetIndex: number, forcedDir?: 1 | -1) => {
    const cur = activeIndexRef.current;
    const normalized = wrapIndex(targetIndex, 0, FLAVOUR_UNIVERSES.length);
    if (normalized === cur || isTransitioningRef.current) return;
    const dir = forcedDir ?? (normalized > cur ? 1 : -1);
    onSelectUniverse(normalized, dir);
  };

  // Keyboard arrow navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        requestNavigate(wrapIndex(activeIndexRef.current, 1, FLAVOUR_UNIVERSES.length), 1);
      } else if (e.key === 'ArrowLeft') {
        requestNavigate(wrapIndex(activeIndexRef.current, -1, FLAVOUR_UNIVERSES.length), -1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // GSAP Draggable on the cup + horizontal swipe support on stage (preserves mobile vertical scroll)
  useEffect(() => {
    const cupEl = cupStageRef.current;
    const stage = stageRef.current;
    if (!cupEl || !stage) return;

    const draggableInstances = Draggable.create(cupEl, {
      type: 'x',
      allowNativeTouchScrolling: true,
      dragResistance: 0.35,
      onPress() {
        if (isTransitioningRef.current) {
          this.endDrag(new Event('pointerup'));
        }
      },
      onDrag() {
        const clampedX = Math.max(-110, Math.min(110, this.x));
        gsap.set(cupEl, { rotation: clampedX * 0.08 });
      },
      onDragEnd() {
        const dx = this.x;
        if (Math.abs(dx) >= ANIMATION_CONFIG.swipeThresholdPx && !isTransitioningRef.current) {
          gsap.set(cupEl, { x: 0, rotation: 0 });
          if (dx < 0) {
            requestNavigate(
              wrapIndex(activeIndexRef.current, 1, FLAVOUR_UNIVERSES.length),
              1
            );
          } else {
            requestNavigate(
              wrapIndex(activeIndexRef.current, -1, FLAVOUR_UNIVERSES.length),
              -1
            );
          }
        } else {
          gsap.to(cupEl, {
            x: 0,
            rotation: 0,
            duration: 0.32,
            ease: 'power3.out',
          });
        }
      },
    });

    // Also allow horizontal swipe anywhere in open stage background
    let startX = 0;
    let startY = 0;
    let tracking = false;
    let lockedHorizontal = false;

    const onStagePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        !target ||
        target.closest('button, a, input, select') ||
        cupEl.contains(target) ||
        isTransitioningRef.current
      ) {
        return;
      }
      startX = e.clientX;
      startY = e.clientY;
      tracking = true;
      lockedHorizontal = false;
    };

    const onStagePointerMove = (e: PointerEvent) => {
      if (!tracking) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (!lockedHorizontal) {
        if (Math.abs(dx) > 14 && Math.abs(dx) > Math.abs(dy) * 1.15) {
          lockedHorizontal = true;
        } else if (Math.abs(dy) > 16) {
          tracking = false;
        }
      }
    };

    const onStagePointerUp = (e: PointerEvent) => {
      if (!tracking) return;
      tracking = false;
      const dx = e.clientX - startX;
      if (lockedHorizontal && Math.abs(dx) >= ANIMATION_CONFIG.swipeThresholdPx) {
        if (dx < 0) {
          requestNavigate(
            wrapIndex(activeIndexRef.current, 1, FLAVOUR_UNIVERSES.length),
            1
          );
        } else {
          requestNavigate(
            wrapIndex(activeIndexRef.current, -1, FLAVOUR_UNIVERSES.length),
            -1
          );
        }
      }
    };

    stage.addEventListener('pointerdown', onStagePointerDown);
    window.addEventListener('pointermove', onStagePointerMove);
    window.addEventListener('pointerup', onStagePointerUp);
    window.addEventListener('pointercancel', onStagePointerUp);

    return () => {
      draggableInstances.forEach((d) => d.kill());
      stage.removeEventListener('pointerdown', onStagePointerDown);
      window.removeEventListener('pointermove', onStagePointerMove);
      window.removeEventListener('pointerup', onStagePointerUp);
      window.removeEventListener('pointercancel', onStagePointerUp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Subtle desktop pointer parallax
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || isMobile) return;

    const bgEl = stage.querySelector<HTMLElement>('[data-parallax-layer="background"]');
    const midEl = stage.querySelector<HTMLElement>('[data-parallax-layer="midground"]');
    const fgEl = stage.querySelector<HTMLElement>('[data-parallax-layer="foreground"]');
    const cupEl = cupStageRef.current;

    if (!bgEl || !midEl || !fgEl || !cupEl) return;

    pointerQuickRef.current = {
      bgX: gsap.quickTo(bgEl, 'x', {
        duration: ANIMATION_CONFIG.pointerParallaxEase,
        ease: 'power2.out',
      }),
      bgY: gsap.quickTo(bgEl, 'y', {
        duration: ANIMATION_CONFIG.pointerParallaxEase,
        ease: 'power2.out',
      }),
      midX: gsap.quickTo(midEl, 'x', {
        duration: ANIMATION_CONFIG.pointerParallaxEase,
        ease: 'power2.out',
      }),
      midY: gsap.quickTo(midEl, 'y', {
        duration: ANIMATION_CONFIG.pointerParallaxEase,
        ease: 'power2.out',
      }),
      fgX: gsap.quickTo(fgEl, 'x', {
        duration: ANIMATION_CONFIG.pointerParallaxEase,
        ease: 'power2.out',
      }),
      fgY: gsap.quickTo(fgEl, 'y', {
        duration: ANIMATION_CONFIG.pointerParallaxEase,
        ease: 'power2.out',
      }),
      cupRot: gsap.quickTo(cupEl, 'rotation', { duration: 0.65, ease: 'power2.out' }),
      cupX: gsap.quickTo(cupEl, 'x', { duration: 0.65, ease: 'power2.out' }),
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (isTransitioningRef.current || !pointerQuickRef.current) return;
      const rect = stage.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      pointerQuickRef.current.bgX(nx * -10);
      pointerQuickRef.current.bgY(ny * -8);
      pointerQuickRef.current.midX(nx * -22);
      pointerQuickRef.current.midY(ny * -14);
      pointerQuickRef.current.fgX(nx * -34);
      pointerQuickRef.current.fgY(ny * -22);
      pointerQuickRef.current.cupRot(nx * 2.2);
      pointerQuickRef.current.cupX(nx * 8);
    };

    stage.addEventListener('mousemove', handleMouseMove);
    return () => {
      stage.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isMobile]);

  // Master GSAP transition timeline + independent particle floating loops
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isUniverseChange = prevIndexRef.current !== activeIndex;
    const oldUniverse = isUniverseChange
      ? FLAVOUR_UNIVERSES[prevIndexRef.current]
      : null;
    prevIndexRef.current = activeIndex;

    if (oldUniverse) {
      setOutgoingUniverse(oldUniverse);
    }

    floatTweensRef.current.forEach((tw) => tw.kill());
    floatTweensRef.current = [];
    if (masterTlRef.current) {
      masterTlRef.current.kill();
    }

    const startFloating = () => {
      if (reduced) return;
      if (cupStageRef.current) {
        const cupFloat = gsap.to(cupStageRef.current, {
          y: -ANIMATION_CONFIG.cupFloatDistance,
          duration: ANIMATION_CONFIG.cupFloatDuration,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        floatTweensRef.current.push(cupFloat);
      }
      if (shadowRef.current) {
        const shadowFloat = gsap.to(shadowRef.current, {
          scaleX: 0.9,
          opacity: 0.42,
          duration: ANIMATION_CONFIG.cupFloatDuration,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        floatTweensRef.current.push(shadowFloat);
      }

      const particleEls = particlesLayerRef.current?.querySelectorAll<HTMLElement>(
        '[data-particle-id]'
      );
      particleEls?.forEach((el, idx) => {
        const ampY = Number(el.dataset.ampY ?? 14);
        const ampX = Number(el.dataset.ampX ?? 8);
        const rot = Number(el.dataset.rot ?? 8);
        const dur = Number(el.dataset.dur ?? 4);
        const baseRot = Number(el.dataset.baseRot ?? 0);

        const tw = gsap.to(el, {
          y: ampY,
          x: ampX,
          rotation: baseRot + rot,
          duration: dur,
          delay: (idx % 4) * 0.18,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        floatTweensRef.current.push(tw);
      });
    };

    if (!isUniverseChange || reduced) {
      isTransitioningRef.current = false;
      setOutgoingUniverse(null);
      startFloating();
      return;
    }

    isTransitioningRef.current = true;
    const dir = transitionDirection;
    const dur = ANIMATION_CONFIG.heroTransitionDuration;

    // Wait one animation frame so outgoing refs mount cleanly
    const rafId = requestAnimationFrame(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          isTransitioningRef.current = false;
          setOutgoingUniverse(null);
          startFloating();
        },
      });
      masterTlRef.current = tl;

      // Outgoing cup & particles slide out opposite direction (-dir)
      if (outgoingCupRef.current) {
        tl.fromTo(
          outgoingCupRef.current,
          { x: 0, opacity: 1, scale: 1, rotation: 0 },
          {
            x: -dir * 260,
            opacity: 0,
            scale: 0.88,
            rotation: -dir * 7,
            duration: dur * 0.72,
            ease: 'power2.in',
          },
          0
        );
      }

      if (outgoingHeadlineRef.current) {
        tl.fromTo(
          outgoingHeadlineRef.current,
          { x: 0, opacity: 0.9 },
          {
            x: -dir * 160,
            opacity: 0,
            duration: dur * 0.65,
            ease: 'power2.in',
          },
          0
        );
      }

      if (outgoingParticlesRef.current) {
        tl.fromTo(
          outgoingParticlesRef.current,
          { x: 0, opacity: 1 },
          {
            x: -dir * 190,
            opacity: 0,
            duration: dur * 0.68,
            ease: 'power2.in',
          },
          0
        );
      }

      // Directional background clip-path wipe reveal
      if (bgWipeRef.current) {
        const startClip =
          dir === 1 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)';
        tl.fromTo(
          bgWipeRef.current,
          { clipPath: startClip },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: dur * 0.85,
            ease: 'power3.inOut',
          },
          0
        );
      }

      // Incoming oversized typography
      if (headlineRef.current) {
        tl.fromTo(
          headlineRef.current,
          { x: dir * 150, opacity: 0 },
          { x: 0, opacity: 1, duration: dur * 0.85, ease: 'power3.out' },
          0.08
        );
      }

      // Incoming cup from right (for left swipe) or left (for right swipe)
      if (cupStageRef.current) {
        tl.fromTo(
          cupStageRef.current,
          { x: dir * 250, y: 16, scale: 0.88, rotation: dir * 7, opacity: 0 },
          {
            x: 0,
            y: 0,
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: dur,
            ease: 'power3.out',
          },
          0.06
        );
      }

      if (shadowRef.current) {
        tl.fromTo(
          shadowRef.current,
          { x: dir * 160, scaleX: 0.72, opacity: 0.15 },
          { x: 0, scaleX: 1, opacity: 0.55, duration: dur, ease: 'power3.out' },
          0.06
        );
      }

      const particleEls = particlesLayerRef.current?.querySelectorAll<HTMLElement>(
        '[data-particle-id]'
      );
      if (particleEls && particleEls.length > 0) {
        tl.fromTo(
          particleEls,
          { x: dir * 150, opacity: 0, scale: 0.72 },
          {
            x: 0,
            opacity: 1,
            scale: 1,
            duration: dur * 0.88,
            stagger: 0.025,
            ease: 'power3.out',
          },
          0.08
        );
      }

      if (detailsRef.current) {
        tl.fromTo(
          detailsRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: dur * 0.65, ease: 'power2.out' },
          0.16
        );
      }
    });

    return () => {
      cancelAnimationFrame(rafId);
      if (masterTlRef.current) masterTlRef.current.kill();
      floatTweensRef.current.forEach((tw) => tw.kill());
    };
  }, [activeIndex, transitionDirection]);

  const activeCupSrc =
    cutoutUrls[activeUniverse.cupImagePath] ?? activeUniverse.cupImagePath;

  const outgoingCupSrc = outgoingUniverse
    ? (cutoutUrls[outgoingUniverse.cupImagePath] ?? outgoingUniverse.cupImagePath)
    : '';

  const currentPrice = calculateItemUnitPrice(
    activeUniverse.basePrice,
    getDefaultCustomization(activeUniverse.category, selectedSize)
  );

  const renderParticlesForUniverse = (
    universe: FlavourUniverse,
    layer: 'background' | 'midground' | 'foreground',
    interactiveAttrs: boolean
  ) => {
    const items = universe.particles.filter(
      (p) => p.layer === layer && (!isMobile || p.mobileVisible)
    );
    const layerStyle =
      layer === 'background'
        ? 'opacity-70'
        : layer === 'midground'
          ? 'opacity-95'
          : 'opacity-100';

    return (
      <div
        data-parallax-layer={interactiveAttrs ? layer : undefined}
        className={`absolute inset-0 pointer-events-none ${layerStyle}`}
      >
        {items.map((p) => (
          <div
            key={`${universe.id}-${p.id}`}
            data-particle-id={interactiveAttrs ? p.id : undefined}
            data-amp-y={p.floatAmpY}
            data-amp-x={p.floatAmpX}
            data-rot={p.floatRot}
            data-dur={p.floatDuration}
            data-base-rot={p.rotation}
            style={{
              left: `${50 + p.xPct}%`,
              top: `${48 + p.yPct}%`,
              transform: `translate(-50%, -50%) scale(${p.scale}) rotate(${p.rotation}deg)`,
            }}
            className="absolute gpu-layer"
          >
            <IngredientArtwork
              kind={p.kind}
              className={
                layer === 'background'
                  ? 'w-14 h-14 sm:w-20 sm:h-20'
                  : layer === 'midground'
                    ? 'w-14 h-14 sm:w-20 sm:h-20'
                    : 'w-16 h-16 sm:w-24 sm:h-24'
              }
            />
          </div>
        ))}
      </div>
    );
  };

  const palette = activeUniverse.palette;

  return (
    <section
      id="hero"
      ref={stageRef}
      data-testid="hero-stage"
      data-active-universe={activeUniverse.id}
      style={{
        background: outgoingUniverse
          ? `radial-gradient(circle at 54% 45%, ${outgoingUniverse.palette.spotlight} 0%, ${outgoingUniverse.palette.deep} 72%)`
          : `radial-gradient(circle at 54% 45%, ${palette.spotlight} 0%, ${palette.deep} 72%)`,
        color: palette.textPrimary,
      }}
      className="relative min-h-[100svh] w-full overflow-hidden flex flex-col justify-between pt-20 pb-8 px-5 sm:px-8 select-none touch-pan-y"
    >
      {/* Directional reveal background layer */}
      <div
        ref={bgWipeRef}
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle at 54% 45%, ${palette.spotlight} 0%, ${palette.deep} 74%)`,
        }}
        className="absolute inset-0 pointer-events-none"
      />

      {/* Subtle ambient glow behind cup */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle, ${palette.light}36 0%, ${palette.light}10 42%, transparent 70%)`,
        }}
        className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] sm:w-[560px] sm:h-[560px] rounded-full pointer-events-none"
      />

      {/* Center Stage: Oversized Typography + Layered Ingredients + Floating Cup */}
      <div className="relative flex-1 flex flex-col items-center justify-center w-full max-w-7xl mx-auto my-auto pt-2 pb-4">
        {/* Outgoing transitional elements */}
        {outgoingUniverse && (
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none z-25 overflow-visible"
          >
            <div
              ref={outgoingParticlesRef}
              className="absolute inset-0 pointer-events-none"
            >
              {renderParticlesForUniverse(outgoingUniverse, 'midground', false)}
              {renderParticlesForUniverse(outgoingUniverse, 'foreground', false)}
            </div>

            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center overflow-hidden">
              <div ref={outgoingHeadlineRef} className="gpu-layer">
                <span
                  style={{ color: outgoingUniverse.palette.headlineColor }}
                  className={`block font-display font-extrabold tracking-tighter uppercase leading-[0.86] opacity-90 whitespace-nowrap ${
                    outgoingUniverse.heroWord.length > 7
                      ? 'text-[clamp(2.85rem,12.8vw,13.5rem)]'
                      : 'text-[clamp(4.2rem,16.5vw,14.5rem)]'
                  }`}
                >
                  {outgoingUniverse.heroWord}
                </span>
              </div>
            </div>

            <div className="absolute inset-0 flex items-center justify-center">
              <div
                ref={outgoingCupRef}
                className="w-[220px] h-[294px] sm:w-[310px] sm:h-[413px] lg:w-[350px] lg:h-[466px] flex items-center justify-center"
              >
                <img
                  src={outgoingCupSrc}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        )}

        {/* Background + Midground + Foreground Active Particles anchored to cup stage */}
        <div ref={particlesLayerRef} className="absolute inset-0 pointer-events-none z-10">
          {renderParticlesForUniverse(activeUniverse, 'background', true)}
          {renderParticlesForUniverse(activeUniverse, 'midground', true)}
          {renderParticlesForUniverse(activeUniverse, 'foreground', true)}
        </div>

        {/* Oversized Flavour Typography clipped mask */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center overflow-hidden pointer-events-none z-10"
        >
          <div ref={headlineRef} className="gpu-layer">
            <span
              style={{ color: palette.headlineColor }}
              className={`block font-display font-extrabold tracking-tighter uppercase leading-[0.86] opacity-90 whitespace-nowrap ${
                activeUniverse.heroWord.length > 7
                  ? 'text-[clamp(2.85rem,12.8vw,13.5rem)]'
                  : 'text-[clamp(4.2rem,16.5vw,14.5rem)]'
              }`}
            >
              {activeUniverse.heroWord}
            </span>
          </div>
        </div>

        {/* Large Floating Cup (in front of oversized typography) */}
        <div className="relative z-30 flex flex-col items-center justify-center my-2 sm:my-4">
          <div
            ref={cupStageRef}
            className="relative gpu-layer w-[220px] h-[294px] sm:w-[310px] sm:h-[413px] lg:w-[350px] lg:h-[466px] flex items-center justify-center cursor-grab active:cursor-grabbing"
          >
            <img
              src={activeCupSrc}
              alt={`${activeUniverse.name} iced beverage cup`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain pointer-events-none"
            />
          </div>

          {/* Grounded Soft Product Shadow */}
          <div
            ref={shadowRef}
            aria-hidden="true"
            className="-mt-4 w-44 sm:w-56 h-7 rounded-full opacity-55 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(0,0,0,0.48) 0%, rgba(0,0,0,0.18) 45%, rgba(0,0,0,0) 74%)',
            }}
          />
        </div>
      </div>

      {/* Bottom Interactive Dock */}
      <div className="relative z-40 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pt-2">
        {/* Left: Product details, size selection & ordering CTA */}
        <div ref={detailsRef} className="lg:col-span-6 flex flex-col gap-3.5 max-w-2xl">
          <div
            style={{ color: palette.textMuted }}
            className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide"
          >
            <span>{activeUniverse.category}</span>
            <span aria-hidden="true">·</span>
            <span>{activeUniverse.tastingNotes.join(' · ')}</span>
          </div>

          <div className="flex items-baseline justify-between gap-4">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight leading-[1.05] text-balance">
              {activeUniverse.name}
            </h1>
            <span
              data-testid="hero-price"
              className="font-mono text-xl sm:text-2xl font-semibold tabular-nums shrink-0"
            >
              {formatCurrency(currentPrice)}
            </span>
          </div>

          <p
            style={{ color: palette.textMuted }}
            className="text-sm sm:text-base leading-relaxed max-w-lg"
          >
            {activeUniverse.description}
          </p>

          {/* Size Selector + Ordering CTAs */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <div
              role="group"
              aria-label="Cup size selection"
              style={{
                backgroundColor: palette.surfaceTint,
                borderColor: palette.borderTint,
              }}
              className="inline-flex items-center p-1 rounded-full border backdrop-blur-sm"
            >
              {SIZE_OPTIONS.map((size) => {
                const isSelected = selectedSize === size.id;
                return (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => onSelectSize(size.id)}
                    aria-pressed={isSelected}
                    style={
                      isSelected
                        ? {
                            backgroundColor: palette.ctaBg,
                            color: palette.ctaText,
                          }
                        : undefined
                    }
                    className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isSelected ? 'shadow-sm' : 'opacity-85 hover:opacity-100'
                    }`}
                  >
                    {size.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onOpenCustomizer(activeUniverse, selectedSize)}
              style={{
                backgroundColor: palette.ctaBg,
                color: palette.ctaText,
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold shadow-md hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
            >
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              <span>Customize & Order</span>
            </button>

            <button
              type="button"
              onClick={() => onQuickAdd(activeUniverse, selectedSize)}
              style={{
                borderColor: palette.borderTint,
                backgroundColor: palette.surfaceTint,
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full text-sm font-semibold border hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Quick Add</span>
            </button>
          </div>
        </div>

        {/* Right: 01 / 06 Indicator, Prev/Next Arrows & 6 Flavour Thumbnails */}
        <div className="lg:col-span-6 flex flex-col items-start lg:items-end gap-3.5">
          <div className="flex items-center gap-4">
            <span
              data-testid="hero-progress"
              className="font-mono text-sm font-semibold tabular-nums tracking-wider"
            >
              {formatProgressIndicator(activeIndex, FLAVOUR_UNIVERSES.length)}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  requestNavigate(
                    wrapIndex(activeIndex, -1, FLAVOUR_UNIVERSES.length),
                    -1
                  )
                }
                aria-label="Previous flavour"
                style={{
                  borderColor: palette.borderTint,
                  backgroundColor: palette.surfaceTint,
                }}
                className="w-11 h-11 rounded-full border flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  requestNavigate(
                    wrapIndex(activeIndex, 1, FLAVOUR_UNIVERSES.length),
                    1
                  )
                }
                aria-label="Next flavour"
                style={{
                  borderColor: palette.borderTint,
                  backgroundColor: palette.surfaceTint,
                }}
                className="w-11 h-11 rounded-full border flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* 6 Flavour Thumbnails */}
          <div
            role="tablist"
            aria-label="Select flavour universe"
            className="flex flex-wrap lg:flex-nowrap items-center gap-1.5"
          >
            {FLAVOUR_UNIVERSES.map((universe, idx) => {
              const isCurrent = idx === activeIndex;
              const thumbSrc =
                cutoutUrls[universe.cupImagePath] ?? universe.cupImagePath;
              return (
                <button
                  key={universe.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Select ${universe.name}`}
                  onClick={() => requestNavigate(idx, idx > activeIndex ? 1 : -1)}
                  style={{
                    borderColor: isCurrent ? palette.ctaBg : palette.borderTint,
                    backgroundColor: isCurrent
                      ? palette.surfaceTint
                      : 'rgba(255,255,255,0.06)',
                  }}
                  className={`group relative flex items-center gap-1.5 p-1 sm:pl-1 sm:pr-2.5 sm:py-1 rounded-full border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    isCurrent ? 'scale-[1.03] shadow-sm' : 'opacity-80 hover:opacity-100'
                  }`}
                >
                  <span
                    style={{ backgroundColor: universe.palette.deep }}
                    className="w-7 h-7 rounded-full flex items-center justify-center overflow-hidden shrink-0"
                  >
                    <img
                      src={thumbSrc}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="w-6 h-6 object-contain"
                    />
                  </span>
                  <span className="text-xs font-semibold hidden sm:inline">
                    {universe.heroWord.charAt(0) +
                      universe.heroWord.slice(1).toLowerCase()}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
