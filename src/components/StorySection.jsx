import { CRAFT_MILESTONES } from '../data/coffeeData.js';
import { Award, Sprout, HeartHandshake } from 'lucide-react';

const STATS = [
  { icon: Sprout, value: '14', label: 'Partner Family Farms' },
  { icon: Award, value: '2,400+', label: 'Small Batches Roasted' },
  { icon: HeartHandshake, value: '100%', label: 'Traceable Direct Trade' },
];

export default function StorySection() {
  return (
    <section id="story" className="scroll-mt-20 py-20 sm:py-24 bg-[#FFFDF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left image stack */}
          <div className="lg:col-span-6 relative">
            <div className="rounded-[2.25rem] overflow-hidden border-2 border-[#E5B84B]/40 shadow-[0_24px_60px_rgba(43,24,16,0.16)]">
              <img
                src="/images/roastery-story.jpg"
                alt="Freshly roasted coffee beans cooling inside a vintage brass coffee roaster tray"
                className="w-full h-[380px] sm:h-[440px] object-cover"
              />
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {STATS.map((stat) => {
                const StatIcon = stat.icon;
                return (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-[#2B1810] text-[#FFF9DB] p-4 text-center shadow-lg border border-[#F9E79F]/20"
                >
                  <StatIcon className="w-5 h-5 text-[#F9E79F] mx-auto mb-1.5" />
                  <p className="font-serif text-2xl font-bold text-[#F9E79F]">{stat.value}</p>
                  <p className="text-[11px] text-[#FDF3C4]/80 mt-0.5 leading-snug">{stat.label}</p>
                </div>
                );
              })}
            </div>
          </div>

          {/* Right narrative & timeline */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#FDF3C4] text-[#6F4E37] text-xs font-bold uppercase tracking-widest mb-3 border border-[#E5B84B]/40">
                Our Roastery Story
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#2B1810] leading-tight">
                Warm Craftsmanship in <span className="italic text-[#8B5E3C]">Every Bean</span>
              </h2>
              <p className="mt-4 text-[#4E342E]/90 leading-relaxed text-base">
                Coffee Bean &amp; Brew began with one simple belief: specialty coffee should feel
                warm, unhurried, and deeply connected to the people who grow it. Every Tuesday, our
                roasters monitor drum temperature by ear and sight to bring out natural butterscotch
                and honey sweetness—never burnt bitterness.
              </p>
            </div>

            <div className="space-y-4 pt-2 border-l-2 border-[#E5B84B]/60 pl-6">
              {CRAFT_MILESTONES.map((item) => (
                <div key={item.year} className="relative">
                  <span className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#2B1810] ring-4 ring-[#F9E79F]" />
                  <p className="text-xs font-bold uppercase tracking-widest text-[#8B5E3C]">
                    {item.year}
                  </p>
                  <h3 className="font-serif text-xl font-bold text-[#2B1810]">{item.title}</h3>
                  <p className="text-sm text-[#4E342E]/85 leading-relaxed mt-0.5">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
