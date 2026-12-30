import { useState } from 'react';
import { MapPin, Mountain, Sun, Calendar } from 'lucide-react';
import { ORIGINS } from '../data/coffeeData.js';

const PROFILE_LABELS = [
  { key: 'aroma', label: 'Aroma' },
  { key: 'sweetness', label: 'Sweetness' },
  { key: 'acidity', label: 'Brightness' },
  { key: 'body', label: 'Body' },
];

export default function OriginsSection() {
  const [activeId, setActiveId] = useState(ORIGINS[0].id);
  const active = ORIGINS.find((o) => o.id === activeId) || ORIGINS[0];

  return (
    <section id="origins" className="scroll-mt-20 py-20 sm:py-24 bg-[#2B1810] text-[#FFF9DB] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-96 h-96 rounded-full bg-[#F9E79F]/10 blur-3xl"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#F9E79F]/15 border border-[#F9E79F]/35 text-[#F9E79F] text-xs font-bold uppercase tracking-widest mb-3">
            Single-Origin Bean Atlas
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#FFFDF5]">
            From Sunlit Highlands to <span className="italic text-[#F9E79F]">Warm Espresso</span>
          </h2>
          <p className="mt-3 text-[#FDF3C4]/80">
            Explore the micro-lots behind our signature blends, harvested by family growers and
            roasted to honor each region&apos;s golden terroir.
          </p>
        </div>

        {/* Region Selector Pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {ORIGINS.map((origin) => {
            const isSelected = origin.id === active.id;
            return (
              <button
                key={origin.id}
                type="button"
                onClick={() => setActiveId(origin.id)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#F9E79F] text-[#2B1810] shadow-[0_8px_24px_rgba(249,231,159,0.25)]'
                    : 'bg-[#3E2723] text-[#FFF9DB] border border-[#F9E79F]/20 hover:bg-[#4E342E]'
                }`}
              >
                <MapPin className="w-4 h-4" />
                {origin.country}
              </button>
            );
          })}
        </div>

        {/* Active Origin Showcase Card */}
        <div className="grid lg:grid-cols-12 gap-8 items-center rounded-[2rem] bg-[#3B2218]/90 border border-[#F9E79F]/25 p-6 sm:p-10 shadow-2xl">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-[#F9E79F] text-[#2B1810] text-xs font-bold">
                {active.roast}
              </span>
              <span className="text-xs font-semibold text-[#F2D06B] uppercase tracking-widest">
                Direct-Trade Micro-Lot
              </span>
            </div>

            <div>
              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#FFFDF5]">
                {active.country} — {active.region}
              </h3>
              <p className="mt-3 text-[#FDF3C4]/85 text-base leading-relaxed max-w-2xl">
                {active.summary}
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div className="rounded-2xl bg-[#2B1810]/80 border border-[#F9E79F]/15 p-4">
                <Mountain className="w-4 h-4 text-[#F9E79F] mb-2" />
                <p className="text-[11px] uppercase tracking-wider text-[#FDF3C4]/65">Elevation</p>
                <p className="text-sm font-bold text-[#FFFDF5] mt-0.5">{active.altitude}</p>
              </div>
              <div className="rounded-2xl bg-[#2B1810]/80 border border-[#F9E79F]/15 p-4">
                <Sun className="w-4 h-4 text-[#F9E79F] mb-2" />
                <p className="text-[11px] uppercase tracking-wider text-[#FDF3C4]/65">Process</p>
                <p className="text-sm font-bold text-[#FFFDF5] mt-0.5">{active.process}</p>
              </div>
              <div className="rounded-2xl bg-[#2B1810]/80 border border-[#F9E79F]/15 p-4">
                <Calendar className="w-4 h-4 text-[#F9E79F] mb-2" />
                <p className="text-[11px] uppercase tracking-wider text-[#FDF3C4]/65">Harvest</p>
                <p className="text-sm font-bold text-[#FFFDF5] mt-0.5">{active.harvest}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {active.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1.5 rounded-full bg-[#F9E79F]/15 border border-[#F9E79F]/30 text-[#F9E79F] text-xs font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Tasting Profile Bars */}
          <div className="lg:col-span-5 rounded-3xl bg-[#FFFDF5] text-[#2B1810] p-6 sm:p-7 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#8B5E3C]">
                  Cupping Profile
                </p>
                <h4 className="font-serif text-2xl font-bold text-[#2B1810]">Sensory Balance</h4>
              </div>
              <div className="w-16 h-16 rounded-2xl overflow-hidden border border-[#E5B84B]/50 shrink-0">
                <img
                  src="/images/whole-beans.jpg"
                  alt="Roasted whole beans"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-4">
              {PROFILE_LABELS.map(({ key, label }) => {
                const value = active.scores[key];
                return (
                  <div key={key}>
                    <div className="flex items-center justify-between text-sm mb-1.5">
                      <span className="font-semibold text-[#4E342E]">{label}</span>
                      <span className="font-bold text-[#2B1810]">{value}/100</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-[#FDF3C4] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#E5B84B] to-[#6F4E37] transition-all duration-500"
                        style={{ width: `${value}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
