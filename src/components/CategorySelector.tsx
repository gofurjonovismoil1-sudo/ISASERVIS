import { useState } from 'react';
import { Gamepad2, ShieldCheck, Star } from 'lucide-react';
import { CATEGORIES, CategoryId, CategoryMeta } from '../data/catalog';

interface CategorySelectorProps {
  activeCategory: CategoryId;
  onSelectCategory: (id: CategoryId) => void;
}

const ACCENT_STYLES: Record<
  CategoryMeta['accent'],
  {
    activeBorder: string;
    activeGlow: string;
    hoverBorder: string;
    indicatorText: string;
    fallbackBg: string;
  }
> = {
  'blue-purple': {
    activeBorder: 'border-blue-500/70 bg-[#121728]',
    activeGlow: 'shadow-[0_0_28px_-6px_rgba(59,130,246,0.35)]',
    hoverBorder: 'hover:border-blue-500/40',
    indicatorText: 'text-blue-400',
    fallbackBg: 'from-blue-950/80 via-[#111522] to-purple-950/70',
  },
  gold: {
    activeBorder: 'border-amber-400/75 bg-[#17151B]',
    activeGlow: 'shadow-[0_0_28px_-6px_rgba(245,158,11,0.32)]',
    hoverBorder: 'hover:border-amber-400/40',
    indicatorText: 'text-amber-400',
    fallbackBg: 'from-amber-950/70 via-[#15131B] to-stone-950/80',
  },
  'cyan-purple': {
    activeBorder: 'border-purple-400/75 bg-[#131426]',
    activeGlow: 'shadow-[0_0_28px_-6px_rgba(168,85,247,0.32)]',
    hoverBorder: 'hover:border-purple-400/40',
    indicatorText: 'text-purple-300',
    fallbackBg: 'from-cyan-950/70 via-[#111522] to-purple-950/70',
  },
};

function FallbackVisual({ id }: { id: CategoryId }) {
  if (id === 'robux') {
    return <Gamepad2 className="h-10 w-10 text-blue-400/80" aria-hidden="true" />;
  }
  if (id === 'stars') {
    return <Star className="h-10 w-10 text-amber-400/80" aria-hidden="true" />;
  }
  return <ShieldCheck className="h-10 w-10 text-purple-400/80" aria-hidden="true" />;
}

export function CategorySelector({
  activeCategory,
  onSelectCategory,
}: CategorySelectorProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="katalog" aria-label="Xizmat kategoriyalari" className="mb-8">
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h2 className="font-display text-lg font-semibold tracking-tight text-white sm:text-xl">
          Xizmat turini tanlang
        </h2>
        <span className="text-xs text-slate-400">3 ta yo‘nalish</span>
      </div>

      <div
        role="tablist"
        aria-label="Raqamli xizmat kategoriyalari"
        className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5"
      >
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category.id;
          const style = ACCENT_STYLES[category.accent];
          const imageFailed = failedImages[category.id];

          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${category.id}`}
              onClick={() => onSelectCategory(category.id)}
              className={`group relative flex flex-col overflow-hidden rounded-xl border text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                isActive
                  ? `${style.activeBorder} ${style.activeGlow}`
                  : `border-white/[0.08] bg-[#101420] ${style.hoverBorder} hover:bg-[#131827]`
              }`}
            >
              <div
                className={`relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br ${style.fallbackBg}`}
              >
                {!imageFailed ? (
                  <img
                    src={category.imageUrl}
                    alt={category.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [category.id]: true }))
                    }
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <FallbackVisual id={category.id} />
                  </div>
                )}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101420] via-[#101420]/30 to-transparent"
                  aria-hidden="true"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
                      <span className="mr-2" aria-hidden="true">
                        {category.emoji}
                      </span>
                      {category.title}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    {category.summary}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3 text-xs">
                  <span className="text-slate-400">{category.countLabel} · Tezkor</span>
                  <span
                    className={`font-semibold transition-colors ${
                      isActive
                        ? style.indicatorText
                        : 'text-slate-300 group-hover:text-white'
                    }`}
                  >
                    {isActive ? 'Tanlangan' : 'Ko‘rish →'}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
