import { useState } from 'react';
import { Star, Quote, MapPin, Clock, Phone, Mail, CheckCircle2, ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/coffeeData.js';

export default function TestimonialsAndVisit({ onNotify }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      onNotify('Please enter a valid email address.', 'warning');
      return;
    }
    setSubscribed(true);
    setEmail('');
    onNotify('Welcome to the Roast Club! Check your inbox for code BREW15.', 'success');
  };

  return (
    <>
      {/* Testimonials */}
      <section className="py-20 bg-[#FDF3C4]/65 border-t border-[#E5B84B]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#2B1810] text-[#F9E79F] text-xs font-bold uppercase tracking-widest mb-3">
              Loved by Our Community
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#2B1810]">
              Stories Over <span className="italic text-[#8B5E3C]">Warm Cups</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <figure
                key={t.id}
                className="flex flex-col rounded-3xl bg-[#FFFDF5] p-7 border border-[#E5B84B]/40 shadow-[0_12px_32px_rgba(43,24,16,0.06)]"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex text-[#E5B84B]">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-[#F2D06B]" />
                </div>
                <blockquote className="text-[#4E342E] text-sm sm:text-base leading-relaxed flex-1">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 pt-4 border-t border-[#FDF3C4] flex items-center justify-between gap-2">
                  <div>
                    <p className="font-serif font-bold text-[#2B1810]">{t.name}</p>
                    <p className="text-xs text-[#8B5E3C]">{t.role}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#FFF9DB] text-[#6F4E37] text-[10px] font-bold">
                    {t.favorite}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Visit Us & Newsletter */}
      <section id="visit" className="scroll-mt-20 py-20 sm:py-24 bg-[#FFFDF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Cafe Info */}
            <div className="lg:col-span-5 rounded-[2rem] bg-[#2B1810] text-[#FFF9DB] p-8 shadow-xl border border-[#F9E79F]/20 flex flex-col justify-between gap-6">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#F9E79F]/15 text-[#F9E79F] text-xs font-bold uppercase tracking-widest mb-4">
                  Flagship Espresso Bar
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#FFFDF5]">
                  Visit Our Roastery Café
                </h2>
                <p className="text-[#FDF3C4]/80 text-sm mt-2 leading-relaxed">
                  Pull up a warm walnut stool for single-origin flights, fresh golden croissants,
                  and Friday afternoon cupping sessions.
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[#F9E79F]/15 text-[#F9E79F] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-[#FFFDF5]">Roastery House</p>
                    <p className="text-[#FDF3C4]/80">
                      248 Golden Roast Lane, Gulberg III, Lahore, Pakistan
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[#F9E79F]/15 text-[#F9E79F] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-[#FFFDF5]">Opening Hours</p>
                    <p className="text-[#FDF3C4]/80">Mon – Fri: 7:00 AM – 10:00 PM</p>
                    <p className="text-[#FDF3C4]/80">Sat – Sun: 8:00 AM – 11:00 PM</p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[#F9E79F]/15 text-[#F9E79F] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-[#FFFDF5]">Concierge</p>
                    <p className="text-[#FDF3C4]/80">+92-0000000000 • hello@coffeebeanandbrew.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Newsletter Banner */}
            <div className="lg:col-span-7 rounded-[2rem] bg-gradient-to-br from-[#FFF9DB] via-[#FDF3C4] to-[#F9E79F]/85 border border-[#E5B84B]/50 p-8 sm:p-10 shadow-xl flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-[#6F4E37] text-xs font-bold uppercase tracking-widest mb-3">
                <Mail className="w-4 h-4" />
                <span>Tuesday Roast Dispatch</span>
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#2B1810] leading-tight">
                Join the Roast Club &amp; Enjoy <span className="italic text-[#6F4E37]">15% Off</span>{' '}
                Your First Bag
              </h3>
              <p className="text-[#4E342E]/90 text-sm sm:text-base mt-3 max-w-xl leading-relaxed">
                Receive early access to micro-lot drops, seasonal honey latte recipes, and live
                cupping invites. Zero spam—just freshly brewed stories once a week.
              </p>

              {subscribed ? (
                <div className="mt-7 inline-flex items-center gap-3 px-5 py-4 rounded-2xl bg-[#2B1810] text-[#FFF9DB] max-w-md">
                  <CheckCircle2 className="w-6 h-6 text-[#F9E79F] shrink-0" />
                  <div className="text-sm">
                    <p className="font-bold text-[#F9E79F]">You&apos;re in the club!</p>
                    <p className="text-[#FDF3C4]/85">
                      Use promo code <strong>BREW15</strong> in your shopping bag.
                    </p>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="mt-7 flex flex-col sm:flex-row gap-3 max-w-xl"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    aria-label="Email address for newsletter"
                    className="flex-1 px-5 py-3.5 rounded-full bg-white text-[#2B1810] placeholder:text-[#A97B56] border border-[#C89B6E]/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#2B1810]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#2B1810] text-[#F9E79F] font-bold text-sm hover:bg-[#4E342E] transition-colors shadow-md cursor-pointer shrink-0"
                  >
                    Claim 15% Off
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}

              <p className="text-xs text-[#6F4E37]/80 mt-4">
                Already have a bag full? Apply code{' '}
                <span className="font-bold text-[#2B1810]">BREW15</span> directly inside the cart
                drawer.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
