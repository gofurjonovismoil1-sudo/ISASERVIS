import { useMemo, useState } from 'react';
import { Search, ShoppingBag, X } from 'lucide-react';
import { CategoryId, ProductItem } from '../data/catalog';

interface PriceGridProps {
  category: CategoryId;
  items: ProductItem[];
  onSelectItem: (item: ProductItem) => void;
}

const BUTTON_ACCENT: Record<CategoryId, string> = {
  robux:
    'bg-blue-600/15 text-blue-200 border-blue-500/35 hover:bg-blue-600 hover:text-white hover:border-blue-500',
  stars:
    'bg-amber-400/15 text-amber-200 border-amber-400/35 hover:bg-amber-500 hover:text-slate-950 hover:border-amber-400',
  accounts:
    'bg-purple-500/15 text-purple-200 border-purple-400/35 hover:bg-purple-600 hover:text-white hover:border-purple-500',
};

const CARD_HOVER_ACCENT: Record<CategoryId, string> = {
  robux: 'hover:border-blue-500/45',
  stars: 'hover:border-amber-400/45',
  accounts: 'hover:border-purple-400/45',
};

const PRICE_COLOR: Record<CategoryId, string> = {
  robux: 'text-blue-300',
  stars: 'text-amber-300',
  accounts: 'text-purple-300',
};

export function PriceGrid({ category, items, onSelectItem }: PriceGridProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    if (category !== 'accounts' || !searchQuery.trim()) {
      return items;
    }
    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => item.name.toLowerCase().includes(q));
  }, [category, items, searchQuery]);

  const sectionHeading =
    category === 'robux'
      ? 'Roblox Robux narxlar jadvali'
      : category === 'stars'
        ? 'Telegram Stars narxlar jadvali'
        : 'Davlatlar bo‘yicha narxlar jadvali';

  return (
    <div className="mt-6">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-baseline gap-3">
          <h3 className="font-display text-lg font-semibold text-white">
            {sectionHeading}
          </h3>
          <span className="font-mono text-xs tabular-nums text-slate-400">
            {filteredItems.length} ta
          </span>
        </div>

        {category === 'accounts' && (
          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Davlat nomi bo‘yicha qidirish..."
              aria-label="Davlat nomi bo‘yicha qidirish"
              className="h-11 w-full rounded-lg border border-white/[0.1] bg-[#101420] pl-10 pr-10 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-purple-400/70 focus:outline-none focus:ring-2 focus:ring-purple-500/25"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Qidiruvni tozalash"
                className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 hover:bg-white/[0.06] hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </div>

      {filteredItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-white/[0.08] bg-[#101420] px-6 py-12 text-center">
          <p className="text-sm font-medium text-slate-300">
            &ldquo;{searchQuery}&rdquo; bo‘yicha davlat topilmadi.
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Boshqa davlat nomini kiriting yoki qidiruvni tozalang.
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="mt-4 min-h-[40px] rounded-lg border border-white/[0.1] bg-white/[0.04] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/[0.08] cursor-pointer"
          >
            Filterni tozalash
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectItem(item)}
              className={`group flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#101420] p-4 transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#131827] cursor-pointer ${CARD_HOVER_ACCENT[category]}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-slate-400">
                    {item.meta ?? 'Raqamli xizmat'}
                  </span>
                </div>

                <div className="mt-2 flex items-center gap-2.5">
                  {item.flag && (
                    <span className="text-2xl leading-none" aria-hidden="true">
                      {item.flag}
                    </span>
                  )}
                  <h4 className="font-display text-base font-semibold tracking-tight text-white">
                    {item.name}
                  </h4>
                </div>

                <div
                  className={`mt-3 font-mono text-lg font-semibold tabular-nums ${PRICE_COLOR[category]}`}
                >
                  {item.priceText}
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectItem(item);
                }}
                className={`mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${BUTTON_ACCENT[category]}`}
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>Sotib olish</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
