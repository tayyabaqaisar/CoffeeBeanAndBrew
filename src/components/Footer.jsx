import { Terminal, Heart, ShieldCheck, Sparkles } from 'lucide-react';
import BrandLogo from './BrandLogo.jsx';

export default function Footer({ onOpenDevOps }) {
  return (
    <footer className="relative bg-[#1A0E08] text-[#FDF3C4]/80 pt-16 pb-9 border-t border-[#F9E79F]/20 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 w-96 h-96 rounded-full bg-[#F9E79F]/6 blur-3xl"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#F9E79F]/15">
          <div className="space-y-4">
            <BrandLogo variant="dark" size="md" />
            <p className="text-sm text-[#FDF3C4]/70 leading-relaxed">
              Small-batch specialty coffee roasted in Lahore with warmth and precision—powered by a
              Docker, GitHub Actions, and Kubernetes delivery pipeline.
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F9E79F]/12 border border-[#F9E79F]/30 text-[#F9E79F] text-xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span className="font-serif italic font-semibold">Signature Roast by Tayyaba</span>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold text-[#F9E79F] mb-4">Explore</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#menu" className="hover:text-[#F9E79F] transition-colors">
                  Menu &amp; Bean Shop
                </a>
              </li>
              <li>
                <a href="#origins" className="hover:text-[#F9E79F] transition-colors">
                  Single-Origin Atlas
                </a>
              </li>
              <li>
                <a href="#brew-guide" className="hover:text-[#F9E79F] transition-colors">
                  Interactive Brew Guide
                </a>
              </li>
              <li>
                <a href="#story" className="hover:text-[#F9E79F] transition-colors">
                  Our Roastery Story
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold text-[#F9E79F] mb-4">
              Café &amp; Contact
            </h4>
            <ul className="space-y-2.5 text-sm text-[#FDF3C4]/75">
              <li>Gulberg III, Lahore, Pakistan</li>
              <li>Mon – Fri: 7:00 AM – 10:00 PM</li>
              <li>Sat – Sun: 8:00 AM – 11:00 PM</li>
              <li className="text-[#F9E79F] font-medium">+92-0000000000</li>
              <li>Free Delivery: Orders Rs. 5,000+</li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold text-[#F9E79F] mb-4">
              DevOps Architecture
            </h4>
            <p className="text-xs text-[#FDF3C4]/70 mb-3 leading-relaxed">
              Built with multi-stage Docker, GHCR automated CI/CD, Trivy scans, Kustomize, Helm, and
              multi-node Kubernetes clusters.
            </p>
            <button
              type="button"
              onClick={onOpenDevOps}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F9E79F]/15 border border-[#F9E79F]/35 text-[#F9E79F] text-xs font-semibold hover:bg-[#F9E79F] hover:text-[#2B1810] transition-colors cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5" />
              Open Pipeline &amp; Cluster View
            </button>
          </div>
        </div>

        {/* Bottom signature bar */}
        <div className="pt-7 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#FDF3C4]/65">
          <p className="inline-flex flex-wrap items-center justify-center gap-1.5">
            <span>© 2026 Coffee Bean &amp; Brew</span>
            <span className="font-serif italic font-semibold text-[#F9E79F] text-sm">
              by Tayyaba
            </span>
            <span>• Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-[#F2D06B] fill-current" />
            <span>in Pakistan.</span>
          </p>

          <div className="inline-flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-[#2B1810] border border-[#F9E79F]/30 font-serif italic text-[#F9E79F] text-xs font-semibold tracking-wide">
              ✦ Designed &amp; Engineered by Tayyaba
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#F2D06B]" />
              <span className="text-[#F9E79F] font-semibold">/healthz</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
