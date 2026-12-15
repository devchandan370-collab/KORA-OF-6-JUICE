import { FormEvent, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { FLAVOUR_UNIVERSES } from '../data/beverages';
import { IngredientArtwork } from './IngredientArtwork';

gsap.registerPlugin(ScrollTrigger);

interface EditorialSectionsProps {
  onSelectHeroUniverse: (universeId: string) => void;
}

export function EditorialSections({ onSelectHeroUniverse }: EditorialSectionsProps) {
  const craftSectionRef = useRef<HTMLElement | null>(null);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !craftSectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = craftSectionRef.current?.querySelectorAll<HTMLElement>('[data-craft-card]');
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: craftSectionRef.current,
              start: 'top 78%',
              once: true,
            },
          }
        );
      }
    }, craftSectionRef);

    return () => ctx.revert();
  }, []);

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');
    setSubscribedEmail(cleaned);
    setEmail('');
  };

  return (
    <>
      {/* Ingredient Editorial */}
      <section
        id="craft"
        ref={craftSectionRef}
        aria-labelledby="craft-heading"
        className="bg-[#F4F1EA] text-stone-950 py-20 sm:py-28 px-5 sm:px-8 border-b border-stone-200"
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-stone-500">
              Ingredient Editorial
            </p>
            <h2
              id="craft-heading"
              className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-balance"
            >
              Six colour worlds built from distinct raw textures.
            </h2>
            <p className="mt-3 text-base text-stone-600 leading-relaxed">
              Each universe pairs a primary botanical or roasted base with contrasting
              temperature, cream density, and aromatic garnishes.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FLAVOUR_UNIVERSES.map((universe) => {
              const leadKind = universe.particles[2]?.kind ?? universe.particles[0].kind;
              return (
                <article
                  key={universe.id}
                  data-craft-card
                  className="bg-white rounded-2xl border border-stone-200/90 p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span
                        style={{
                          backgroundColor: universe.palette.deep,
                          color: universe.palette.light,
                        }}
                        className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                      >
                        <IngredientArtwork kind={leadKind} className="w-8 h-8" />
                      </span>
                      <span className="font-mono text-xs text-stone-500 tabular-nums">
                        {String(universe.index + 1).padStart(2, '0')} / 06
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-bold text-stone-950">
                      {universe.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-stone-500">
                      {universe.ingredientSummary}
                    </p>
                    <p className="mt-3 text-sm text-stone-600 leading-relaxed">
                      {universe.editorialPrep}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectHeroUniverse(universe.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-900 hover:underline underline-offset-4 self-start cursor-pointer"
                  >
                    <span>Explore {universe.heroWord.toLowerCase()} universe</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section
        id="story"
        aria-labelledby="story-heading"
        className="bg-[#181715] text-[#F5F2EA] py-20 sm:py-28 px-5 sm:px-8"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-widest uppercase text-stone-400">
              Brand Story
            </p>
            <h2
              id="story-heading"
              className="mt-3 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-balance"
            >
              Designed for slow melting, clear layers, and honest ingredients.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-6 text-base sm:text-lg text-stone-300 leading-relaxed">
            <p>
              KŌRĪ began as a cold-bar study in how texture changes flavour perception.
              Rather than blending everything into a single uniform shade, every drink is
              constructed in visible strata—dense fruit purees or molten ganache at the
              base, chilled milk or sparkling mineral through the center, and aromatic
              whisked tea or salted cold foam at the crown.
            </p>
            <p>
              Our six signature universes explore distinct thermal and chromatic moods:
              emerald ceremonial matcha, warm salted caramel espresso, crushed ruby
              strawberry cream, sunlit mango passion fruit, indigo wild blueberry
              lavender, and dark roasted mocha.
            </p>

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-stone-800">
              <div>
                <p className="font-mono text-2xl font-bold tabular-nums text-white">06</p>
                <p className="mt-1 text-xs text-stone-400">
                  Signature flavour palettes
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold tabular-nums text-white">
                  12 / 16 / 20 oz
                </p>
                <p className="mt-1 text-xs text-stone-400">
                  Calibrated pour ratios
                </p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold tabular-nums text-white">
                  5 Levels
                </p>
                <p className="mt-1 text-xs text-stone-400">
                  Adjustable sweetness scale
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter & Footer */}
      <footer className="bg-[#121110] text-stone-300 pt-16 pb-12 px-5 sm:px-8 border-t border-stone-800/80">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-stone-800">
            <div className="lg:col-span-5">
              <p className="font-display text-2xl font-extrabold text-white">KŌRĪ</p>
              <p className="mt-2 text-sm text-stone-400 max-w-sm leading-relaxed">
                Seasonal tasting notes, new iced beverage drops, and small-batch menu
                previews. Demonstration storefront—no real subscriptions or payments are
                processed.
              </p>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleNewsletterSubmit}
                noValidate
                className="flex flex-col sm:flex-row gap-3 max-w-lg lg:ml-auto"
              >
                <div className="flex-1">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address for seasonal tasting notes
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError('');
                    }}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-full bg-stone-900 border border-stone-700 text-sm text-white placeholder:text-stone-500 focus:border-white"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-[#E3EBCB] text-[#18291D] text-sm font-bold hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
                >
                  Join Tasting List
                </button>
              </form>

              {emailError && (
                <p
                  role="alert"
                  className="mt-2 text-xs text-rose-400 max-w-lg lg:ml-auto"
                >
                  {emailError}
                </p>
              )}

              {subscribedEmail && (
                <p
                  data-testid="newsletter-success"
                  className="mt-2.5 flex items-center gap-2 text-xs text-emerald-300 max-w-lg lg:ml-auto"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    Demo confirmation: {subscribedEmail} added to preview list.
                  </span>
                </p>
              )}
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone-500">
            <p>© {new Date().getFullYear()} KŌRĪ Beverage Atelier. Interactive storefront demo.</p>
            <div className="flex flex-wrap items-center gap-6">
              <a href="#hero" className="hover:text-stone-200 transition-colors">
                Flavour Universes
              </a>
              <a href="#menu" className="hover:text-stone-200 transition-colors">
                Full Menu
              </a>
              <a href="#craft" className="hover:text-stone-200 transition-colors">
                Ingredients
              </a>
              <a href="#story" className="hover:text-stone-200 transition-colors">
                Story
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
