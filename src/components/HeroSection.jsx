import { ArrowRight, Sparkles, Star, Award, Coffee, Leaf, Truck } from 'lucide-react';

const HIGHLIGHTS = [
  { icon: Coffee, label: 'Small-Batch Roasted', value: 'Every Tuesday' },
  { icon: Leaf, label: 'Direct-Trade Farms', value: '100% Ethical' },
  { icon: Award, label: 'SCA Cupping Score', value: '87.5+ Specialty' },
  { icon: Truck, label: 'Free Fresh Delivery', value: 'Orders Rs. 5,000+' },
];

const MARQUEE_ITEMS = [
  'Coffee Bean & Brew by Tayyaba',
  'Single-Origin Ethiopia & Colombia',
  'Small-Batch Roasted in Lahore',
  'Raw Wildflower Honey Lattes',
  'Free Delivery Over Rs. 5,000',
  '15% Off With Code BREW15',
  'Direct-Trade Artisan Beans',
];

export default function HeroSection({ onExploreMenu, onOpenBrewGuide }) {
  return (
    <>
      <section
        id="home"
        className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 overflow-hidden bg-espresso-glow text-[#FFF9DB]"
      >
        {/* Decorative soft golden orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-[28rem] h-[28rem] rounded-full bg-[#F9E79F]/18 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-24 w-96 h-96 rounded-full bg-[#E5B84B]/12 blur-3xl"
        />
        {/* Delicate ornamental gold ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden xl:block absolute top-32 right-8 w-36 h-36 rounded-full border border-[#F9E79F]/15"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Copy Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F9E79F]/15 border border-[#F9E79F]/35 text-[#F9E79F] text-[11px] font-semibold tracking-[0.14em] uppercase backdrop-blur-sm">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Coffee Bean &amp; Brew by Tayyaba</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl xl:text-[64px] font-bold leading-[1.06] tracking-tight text-[#FFFDF5]">
                Golden Mornings,{' '}
                <span className="italic font-semibold text-gold-gradient">Slow-Roasted</span> to
                Perfection.
              </h1>

              <p className="text-base sm:text-lg text-[#FDF3C4]/85 max-w-xl leading-relaxed">
                Hand-selected single-origin beans roasted in warm copper drums and poured to order
                in velvety espresso, raw honey lattes, and luminous pour-overs across Pakistan.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={onExploreMenu}
                  className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#FFF9DB] via-[#F9E79F] to-[#F2D06B] text-[#2B1810] font-bold text-sm sm:text-base shadow-[0_14px_36px_rgba(249,231,159,0.28)] hover:shadow-[0_18px_44px_rgba(249,231,159,0.42)] hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  Explore Menu &amp; Shop
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  type="button"
                  onClick={onOpenBrewGuide}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#F9E79F]/45 text-[#FFF9DB] font-semibold text-sm sm:text-base hover:bg-[#F9E79F]/15 transition-colors cursor-pointer backdrop-blur-sm"
                >
                  Interactive Brew Guide
                </button>
              </div>

              {/* Social proof bar */}
              <div className="pt-5 flex flex-wrap items-center gap-6 border-t border-[#F9E79F]/18">
                <div className="flex items-center gap-2.5">
                  <div className="flex text-[#F2D06B]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-sm font-bold text-[#FFFDF5]">4.9 / 5</span>
                  <span className="text-xs text-[#FDF3C4]/70">from 1,950+ coffee lovers</span>
                </div>
                <div className="h-4 w-px bg-[#F9E79F]/20 hidden sm:block" />
                <div className="text-xs font-medium text-[#F9E79F]/95">
                  Use{' '}
                  <span className="px-2 py-0.5 rounded-md bg-[#F9E79F]/20 border border-[#F9E79F]/30 font-bold">
                    BREW15
                  </span>{' '}
                  for 15% off
                </div>
              </div>
            </div>

            {/* Visual Column */}
            <div className="lg:col-span-6 relative">
              <div className="relative p-2.5 rounded-[2.6rem] bg-gradient-to-br from-[#F9E79F]/35 via-[#E5B84B]/15 to-transparent shadow-[0_30px_75px_rgba(0,0,0,0.48)]">
                <div className="relative rounded-[2.1rem] overflow-hidden border border-[#F9E79F]/30 aspect-[4/3] sm:aspect-[16/12]">
                  <img
                    src="/images/hero-coffee.jpg"
                    alt="Handcrafted specialty latte art in an espresso ceramic cup beside golden coffee beans"
                    className="w-full h-full object-cover object-center scale-[1.01] hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A0E08]/80 via-[#1A0E08]/10 to-transparent" />

                  {/* Bottom caption inside hero photo */}
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                    <div className="bg-[#2B1810]/85 backdrop-blur-md border border-[#F9E79F]/30 rounded-2xl px-4 py-3 shadow-lg">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-[#F2D06B] font-bold">
                        Tayyaba&apos;s Signature Pour
                      </p>
                      <p className="font-serif text-lg sm:text-xl font-semibold text-[#FFFDF5]">
                        Golden Honey Latte
                      </p>
                    </div>
                    <div className="bg-gradient-to-br from-[#FFF9DB] to-[#F2D06B] text-[#2B1810] rounded-2xl px-4 py-2.5 text-center shadow-xl border border-white/60">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#6F4E37]">
                        From
                      </p>
                      <p className="font-serif text-xl font-bold leading-none">Rs. 850</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating tasting note badge */}
              <div className="hidden sm:flex items-center gap-3 absolute -top-4 -left-6 bg-[#FFFDF5] text-[#2B1810] rounded-2xl px-4 py-3 shadow-2xl border border-[#F2D06B]/70 animate-float-slow">
                <div className="w-10 h-10 rounded-xl bg-[#FFF9DB] border border-[#E5B84B]/40 flex items-center justify-center text-[#8B5E3C]">
                  <Coffee className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider font-bold text-[#8B5E3C]">
                    Tasting Notes
                  </p>
                  <p className="text-sm font-bold text-[#2B1810]">Honey • Hazelnut • Cacao</p>
                </div>
              </div>

              {/* Floating craft mark bottom-right */}
              <div className="hidden md:flex items-center gap-2 absolute -bottom-4 -right-3 bg-[#FFF9DB] text-[#2B1810] rounded-full px-4 py-2 shadow-xl border border-[#E5B84B]/60">
                <Sparkles className="w-3.5 h-3.5 text-[#8B5E3C]" />
                <span className="font-serif italic text-xs font-bold">Handcrafted by Tayyaba</span>
              </div>
            </div>
          </div>

          {/* Highlights Strip */}
          <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {HIGHLIGHTS.map((item) => {
              const HighlightIcon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-3.5 rounded-2xl bg-[#FFF9DB]/10 border border-[#F9E79F]/22 px-4 py-4 backdrop-blur-sm hover:bg-[#FFF9DB]/15 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#F9E79F]/20 text-[#F9E79F] flex items-center justify-center shrink-0">
                    <HighlightIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-[#FDF3C4]/75">{item.label}</p>
                    <p className="text-sm font-bold text-[#FFFDF5]">{item.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Warm Light-Yellow Artisan Marquee Ribbon */}
      <div
        aria-hidden="true"
        className="bg-gradient-to-r from-[#FDF3C4] via-[#F9E79F] to-[#FDF3C4] text-[#2B1810] py-3 border-y border-[#E5B84B]/50 overflow-hidden"
      >
        <div className="animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-6 px-6 text-xs sm:text-[13px] font-bold tracking-[0.14em] uppercase whitespace-nowrap"
            >
              <span>{text}</span>
              <span className="text-[#8B5E3C] text-sm">✦</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
