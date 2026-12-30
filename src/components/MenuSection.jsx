import { useState, useMemo } from 'react';
import { Search, Star, Plus, Eye, X, Check } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/coffeeData.js';
import { formatCurrency } from '../utils/coffeeMath.js';

const ROAST_LEVELS = ['All', 'Light', 'Medium', 'Dark'];

const ROAST_DOTS = {
  Light: 'bg-[#F2D06B]',
  Medium: 'bg-[#A97B56]',
  Dark: 'bg-[#3E2723]',
};

export default function MenuSection({ onAddToCart }) {
  const [category, setCategory] = useState('all');
  const [roast, setRoast] = useState('All');
  const [query, setQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0);
  const [justAddedId, setJustAddedId] = useState(null);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchCat = category === 'all' || item.category === category;
      const matchRoast = roast === 'All' || item.roast === roast;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.origin.toLowerCase().includes(q) ||
        item.notes.some((n) => n.toLowerCase().includes(q));
      return matchCat && matchRoast && matchQuery;
    });
  }, [category, roast, query]);

  const handleQuickAdd = (item, sizeIndex = 0) => {
    const chosenSize = item.sizes[sizeIndex] || item.sizes[0];
    onAddToCart(item, chosenSize);
    setJustAddedId(item.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === item.id ? null : curr));
    }, 1100);
  };

  const openModal = (item) => {
    setSelectedItem(item);
    setSelectedSizeIdx(0);
  };

  return (
    <section id="menu" className="scroll-mt-20 py-20 sm:py-24 bg-cream-grid relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#FDF3C4] text-[#6F4E37] text-xs font-bold uppercase tracking-widest mb-3 border border-[#E5B84B]/40">
              Signature Menu &amp; Roastery Shop
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#2B1810] tracking-tight">
              Crafted for Every <span className="italic text-[#8B5E3C]">Golden Ritual</span>
            </h2>
            <p className="mt-3 text-[#6F4E37] text-base sm:text-lg">
              Filter by brew style, roast intensity, or tasting note. Every cup and bag ships fresh
              with balanced caramel sweetness.
            </p>
          </div>

          {/* Search box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#8B5E3C] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search honey, vanilla, Ethiopia..."
              aria-label="Search coffee menu"
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-[#E5B84B]/50 text-sm text-[#2B1810] placeholder:text-[#A97B56] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#E5B84B] focus:border-[#8B5E3C]"
            />
          </div>
        </div>

        {/* Category + Roast Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {MENU_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#2B1810] text-[#F9E79F] shadow-md'
                      : 'bg-[#FFF9DB] text-[#4E342E] border border-[#E5B84B]/35 hover:bg-[#FDF3C4]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center gap-1.5 bg-[#FFF9DB] border border-[#E5B84B]/35 rounded-full p-1 self-start">
            <span className="text-xs font-semibold text-[#8B5E3C] pl-3 pr-1">Roast:</span>
            {ROAST_LEVELS.map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setRoast(level)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  roast === level
                    ? 'bg-[#6F4E37] text-[#FFFDF5]'
                    : 'text-[#4E342E] hover:bg-[#F9E79F]/60'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {/* Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 rounded-3xl bg-[#FFF9DB]/70 border border-dashed border-[#C89B6E]">
            <p className="font-serif text-2xl text-[#2B1810]">No brews matched that filter</p>
            <p className="text-sm text-[#6F4E37] mt-1">
              Try clearing your search or choosing &ldquo;All Selections&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setRoast('All');
                setQuery('');
              }}
              className="mt-5 px-5 py-2.5 rounded-full bg-[#2B1810] text-[#F9E79F] text-sm font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredItems.map((item) => {
              const added = justAddedId === item.id;
              return (
                <article
                  key={item.id}
                  className="group flex flex-col rounded-3xl bg-white border border-[#E5B84B]/30 shadow-[0_10px_30px_rgba(43,24,16,0.06)] hover:shadow-[0_18px_40px_rgba(43,24,16,0.13)] hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                >
                  {/* Image */}
                  <div className="relative aspect-square bg-[#FFF9DB] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#2B1810]/90 text-[#F9E79F] text-[11px] font-bold tracking-wide">
                      {item.badge}
                    </span>
                    <button
                      type="button"
                      onClick={() => openModal(item)}
                      aria-label={`Quick view ${item.name}`}
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#FFFDF5]/95 text-[#2B1810] flex items-center justify-center shadow-md opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity hover:bg-[#F9E79F] cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Body */}
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#6F4E37]">
                        <span className={`w-2.5 h-2.5 rounded-full ${ROAST_DOTS[item.roast]}`} />
                        {item.roast} Roast
                      </span>
                      <span className="inline-flex items-center gap-1 font-bold text-[#2B1810]">
                        <Star className="w-3.5 h-3.5 text-[#E5B84B] fill-current" />
                        {item.rating.toFixed(1)}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl font-bold text-[#2B1810] leading-snug">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#8B5E3C] font-medium mt-0.5">{item.origin}</p>

                    <p className="text-sm text-[#4E342E]/85 mt-2.5 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {item.notes.slice(0, 2).map((note) => (
                        <span
                          key={note}
                          className="px-2.5 py-0.5 rounded-full bg-[#FFF9DB] text-[#6F4E37] text-[11px] font-semibold border border-[#E5B84B]/30"
                        >
                          {note}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto pt-4 flex items-center justify-between gap-2 border-t border-[#FDF3C4]">
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-[#8B5E3C] font-semibold">
                          {item.sizes[0].label}
                        </p>
                        <p className="font-serif text-xl font-bold text-[#2B1810]">
                          {formatCurrency(item.price)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleQuickAdd(item, 0)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                          added
                            ? 'bg-[#6F4E37] text-[#F9E79F]'
                            : 'bg-[#F9E79F] text-[#2B1810] hover:bg-[#2B1810] hover:text-[#F9E79F]'
                        }`}
                      >
                        {added ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            Added
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            Add
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Quick View Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1D100A]/70 backdrop-blur-sm"
          onClick={() => setSelectedItem(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-view-title"
        >
          <div
            className="animate-modal-in relative w-full max-w-2xl rounded-3xl bg-[#FFFDF5] overflow-hidden shadow-2xl border border-[#F2D06B]/60 grid sm:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close modal"
              className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-[#2B1810]/90 text-[#F9E79F] flex items-center justify-center cursor-pointer hover:bg-[#4E342E]"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="bg-[#FFF9DB] aspect-square sm:aspect-auto">
              <img
                src={selectedItem.image}
                alt={selectedItem.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-7 flex flex-col">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#8B5E3C]">
                {selectedItem.origin} • {selectedItem.roast} Roast
              </span>
              <h3
                id="quick-view-title"
                className="font-serif text-2xl font-bold text-[#2B1810] mt-1"
              >
                {selectedItem.name}
              </h3>
              <p className="text-sm text-[#4E342E]/90 mt-3 leading-relaxed">
                {selectedItem.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-4">
                {selectedItem.notes.map((n) => (
                  <span
                    key={n}
                    className="px-2.5 py-1 rounded-full bg-[#FFF9DB] border border-[#E5B84B]/40 text-[#6F4E37] text-xs font-semibold"
                  >
                    {n}
                  </span>
                ))}
              </div>

              <div className="mt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#6F4E37] mb-2">
                  Choose Size
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {selectedItem.sizes.map((size, idx) => {
                    const price = selectedItem.price + size.delta;
                    return (
                      <button
                        key={size.label}
                        type="button"
                        onClick={() => setSelectedSizeIdx(idx)}
                        className={`px-3 py-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                          selectedSizeIdx === idx
                            ? 'bg-[#2B1810] text-[#F9E79F] border-[#2B1810]'
                            : 'bg-white text-[#4E342E] border-[#E5B84B]/40 hover:bg-[#FFF9DB]'
                        }`}
                      >
                        {size.label} — {formatCurrency(price)}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-auto pt-6 flex items-center justify-between gap-4">
                <span className="font-serif text-2xl font-bold text-[#2B1810]">
                  {formatCurrency(
                    selectedItem.price + (selectedItem.sizes[selectedSizeIdx]?.delta || 0)
                  )}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    handleQuickAdd(selectedItem, selectedSizeIdx);
                    setSelectedItem(null);
                  }}
                  className="px-6 py-3 rounded-full bg-[#F9E79F] text-[#2B1810] font-bold text-sm hover:bg-[#2B1810] hover:text-[#F9E79F] transition-colors shadow-md cursor-pointer"
                >
                  Add to Bag
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
