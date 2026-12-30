import { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Terminal } from 'lucide-react';
import BrandLogo from './BrandLogo.jsx';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#menu', label: 'Menu & Shop' },
  { href: '#origins', label: 'Origins' },
  { href: '#brew-guide', label: 'Brew Guide' },
  { href: '#story', label: 'Our Story' },
  { href: '#visit', label: 'Visit' },
];

export default function Navbar({ cartCount, onOpenCart, onOpenDevOps }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FFFDF5]/95 backdrop-blur-md shadow-[0_8px_30px_rgba(43,24,16,0.08)] border-b border-[#E5B84B]/25 py-3'
          : 'bg-[#FFFDF5]/80 backdrop-blur-sm py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <a
          href="#home"
          aria-label="Coffee Bean & Brew by Tayyaba home"
          className="focus:outline-none"
        >
          <BrandLogo variant="light" size={scrolled ? 'sm' : 'md'} />
        </a>

        <nav className="hidden lg:flex items-center gap-1 bg-[#FFF9DB]/70 border border-[#E5B84B]/30 rounded-full px-2 py-1.5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-1.5 text-sm font-medium text-[#4E342E] hover:text-[#2B1810] hover:bg-[#F9E79F]/60 rounded-full transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenDevOps}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-[#FFF9DB] text-[#4E342E] border border-[#E5B84B]/50 hover:bg-[#F9E79F] transition-colors cursor-pointer"
            title="Inspect Docker, GitHub Actions & Kubernetes Stack"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>DevOps Stack</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag with ${cartCount} items`}
            className="relative inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#2B1810] text-[#FFF9DB] hover:bg-[#4E342E] transition-all shadow-md hover:shadow-lg cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-[#F9E79F]" />
            <span className="text-sm font-semibold hidden sm:inline">Bag</span>
            <span
              data-testid="cart-badge"
              className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-[11px] font-bold rounded-full bg-[#F9E79F] text-[#2B1810]"
            >
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2.5 rounded-full bg-[#FFF9DB] border border-[#E5B84B]/40 text-[#2B1810] cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden mt-3 mx-4 rounded-3xl bg-[#2B1810] text-[#FFF9DB] p-4 shadow-2xl border border-[#F2D06B]/25">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-2xl text-sm font-medium hover:bg-[#4E342E] hover:text-[#F9E79F] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDevOps();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl text-sm font-semibold bg-[#F9E79F] text-[#2B1810] cursor-pointer"
            >
              <Terminal className="w-4 h-4" />
              View DevOps Stack &amp; K8s
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
