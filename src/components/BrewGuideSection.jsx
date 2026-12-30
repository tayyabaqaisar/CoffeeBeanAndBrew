import { useState, useEffect } from 'react';
import { Flame, Droplets, Scale, Clock, Play, Pause, RotateCcw, Sparkles } from 'lucide-react';
import { BREW_METHODS } from '../data/coffeeData.js';
import { calculateBrewRecipe } from '../utils/coffeeMath.js';

function formatTimer(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function BrewGuideSection() {
  const [methodId, setMethodId] = useState(BREW_METHODS[0].id);
  const [servings, setServings] = useState(2);
  const [timerSeconds, setTimerSeconds] = useState(BREW_METHODS[0].timeSeconds);
  const [running, setRunning] = useState(false);

  const method = BREW_METHODS.find((m) => m.id === methodId) || BREW_METHODS[0];
  const recipe = calculateBrewRecipe(method, servings);

  useEffect(() => {
    setTimerSeconds(method.timeSeconds);
    setRunning(false);
  }, [method.id, method.timeSeconds]);

  useEffect(() => {
    if (!running || timerSeconds <= 0) {
      if (timerSeconds === 0 && running) setRunning(false);
      return undefined;
    }
    const id = window.setInterval(() => {
      setTimerSeconds((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, timerSeconds]);

  return (
    <section id="brew-guide" className="scroll-mt-20 py-20 sm:py-24 bg-[#FFF9DB]/65 border-y border-[#E5B84B]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#2B1810] text-[#F9E79F] text-xs font-bold uppercase tracking-widest mb-3">
              Interactive Brew Calculator
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#2B1810]">
              Dial In Your <span className="italic text-[#8B5E3C]">Golden Ratio</span>
            </h2>
            <p className="mt-3 text-[#6F4E37] text-base sm:text-lg">
              Pick your brewer and number of cups to calculate exact bean weight, water volume,
              bloom guide, and use the built-in barista timer.
            </p>
          </div>
        </div>

        {/* Method Tabs */}
        <div className="flex flex-wrap gap-2.5 mb-8">
          {BREW_METHODS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMethodId(m.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                m.id === method.id
                  ? 'bg-[#2B1810] text-[#F9E79F] shadow-md'
                  : 'bg-white text-[#4E342E] border border-[#E5B84B]/40 hover:bg-[#FDF3C4]'
              }`}
            >
              {m.name}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Calculator Card */}
          <div className="lg:col-span-7 rounded-[2rem] bg-white border border-[#E5B84B]/35 p-6 sm:p-8 shadow-[0_14px_40px_rgba(43,24,16,0.08)] space-y-7">
            {/* Servings Slider */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#FDF3C4]">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#8B5E3C]">
                  Servings
                </p>
                <p className="font-serif text-3xl font-bold text-[#2B1810]" data-testid="brew-servings">
                  {recipe.servings} {recipe.servings === 1 ? 'Cup' : 'Cups'}
                </p>
              </div>
              <div className="w-full sm:w-64">
                <input
                  type="range"
                  min={1}
                  max={6}
                  value={servings}
                  aria-label="Number of coffee servings"
                  onChange={(e) => setServings(Number(e.target.value))}
                  className="w-full coffee-slider"
                />
                <div className="flex justify-between text-[11px] font-semibold text-[#8B5E3C] mt-1.5">
                  <span>1 cup</span>
                  <span>3 cups</span>
                  <span>6 cups</span>
                </div>
              </div>
            </div>

            {/* Live Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              <div className="rounded-2xl bg-[#FFF9DB] border border-[#E5B84B]/40 p-4">
                <Scale className="w-4 h-4 text-[#8B5E3C] mb-2" />
                <p className="text-[11px] uppercase tracking-wider font-semibold text-[#6F4E37]">
                  Coffee Dose
                </p>
                <p
                  data-testid="brew-coffee-grams"
                  className="font-serif text-2xl font-bold text-[#2B1810] mt-0.5"
                >
                  {recipe.coffeeGrams}g
                </p>
              </div>

              <div className="rounded-2xl bg-[#FFF9DB] border border-[#E5B84B]/40 p-4">
                <Droplets className="w-4 h-4 text-[#8B5E3C] mb-2" />
                <p className="text-[11px] uppercase tracking-wider font-semibold text-[#6F4E37]">
                  Total Water
                </p>
                <p
                  data-testid="brew-water-ml"
                  className="font-serif text-2xl font-bold text-[#2B1810] mt-0.5"
                >
                  {recipe.totalWaterMl}ml
                </p>
              </div>

              <div className="rounded-2xl bg-[#FFF9DB] border border-[#E5B84B]/40 p-4">
                <Flame className="w-4 h-4 text-[#8B5E3C] mb-2" />
                <p className="text-[11px] uppercase tracking-wider font-semibold text-[#6F4E37]">
                  Water Temp
                </p>
                <p className="font-serif text-2xl font-bold text-[#2B1810] mt-0.5">
                  {method.tempC}°C
                </p>
              </div>

              <div className="rounded-2xl bg-[#FFF9DB] border border-[#E5B84B]/40 p-4">
                <Clock className="w-4 h-4 text-[#8B5E3C] mb-2" />
                <p className="text-[11px] uppercase tracking-wider font-semibold text-[#6F4E37]">
                  Brew Ratio
                </p>
                <p className="font-serif text-2xl font-bold text-[#2B1810] mt-0.5">
                  {recipe.ratioLabel}
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#2B1810] text-[#FFF9DB] p-4 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-[#F9E79F] shrink-0 mt-0.5" />
              <div className="text-sm leading-relaxed">
                <span className="font-bold text-[#F9E79F]">Grind: {method.grind}.</span>{' '}
                {method.tip}
              </div>
            </div>

            {/* Steps */}
            <ol className="space-y-3">
              {method.steps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3.5">
                  <span className="w-7 h-7 rounded-full bg-[#F9E79F] text-[#2B1810] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-sm text-[#4E342E] leading-relaxed pt-0.5">{step}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Photo + Barista Timer Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-[2rem] overflow-hidden border-2 border-[#E5B84B]/40 shadow-xl aspect-[4/3]">
              <img
                src="/images/pour-over.jpg"
                alt="Pour over coffee brewing with copper gooseneck kettle"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="rounded-[2rem] bg-[#2B1810] text-[#FFF9DB] p-6 sm:p-7 shadow-xl border border-[#F9E79F]/20">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#F2D06B] font-bold">
                    Live Brew Timer
                  </p>
                  <p className="text-sm text-[#FDF3C4]/80">{method.name}</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#F9E79F]/15 text-[#F9E79F] text-xs font-semibold">
                  Target: {method.timeLabel}
                </span>
              </div>

              {method.timeSeconds > 0 ? (
                <>
                  <div className="font-serif text-5xl font-bold text-[#F9E79F] tracking-wider text-center py-4">
                    {formatTimer(timerSeconds)}
                  </div>
                  <div className="flex items-center justify-center gap-3 mt-2">
                    <button
                      type="button"
                      onClick={() => setRunning((r) => !r)}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#F9E79F] text-[#2B1810] font-bold text-sm hover:bg-[#FFF9DB] transition-colors cursor-pointer"
                    >
                      {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      {running ? 'Pause' : 'Start Brew'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRunning(false);
                        setTimerSeconds(method.timeSeconds);
                      }}
                      className="p-2.5 rounded-full bg-[#4E342E] text-[#FFF9DB] hover:bg-[#6F4E37] transition-colors cursor-pointer"
                      aria-label="Reset brew timer"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center py-5">
                  <p className="font-serif text-2xl text-[#F9E79F]">Slow Fridge Steep</p>
                  <p className="text-sm text-[#FDF3C4]/80 mt-1">
                    Leave overnight for 16–18 hours for silky golden cold brew concentrate.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
