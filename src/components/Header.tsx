import { Send } from 'lucide-react';
import {
  CategoryId,
  TELEGRAM_ADMIN_HANDLE,
  TELEGRAM_ADMIN_URL,
  TELEGRAM_REVIEWS_URL,
} from '../data/catalog';

interface HeaderProps {
  activeCategory: CategoryId;
  onSelectCategory: (id: CategoryId) => void;
}

export function Header({ activeCategory, onSelectCategory }: HeaderProps) {
  const handleNavCategory = (id: CategoryId) => {
    onSelectCategory(id);
    const el = document.getElementById('katalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#080A10]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        <a
          href="#"
          className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm"
        >
          ISA DANAT SERVIS
        </a>

        <nav
          aria-label="Asosiy menyu"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300"
        >
          <button
            type="button"
            onClick={() => handleNavCategory('robux')}
            className={`cursor-pointer transition-colors whitespace-nowrap shrink-0 pb-0.5 border-b ${
              activeCategory === 'robux'
                ? 'border-blue-400 text-white'
                : 'border-transparent text-slate-400 hover:text-white hover:border-slate-500'
            }`}
          >
            Roblox Robux
          </button>
          <button
            type="button"
            onClick={() => handleNavCategory('stars')}
            className={`cursor-pointer transition-colors whitespace-nowrap shrink-0 pb-0.5 border-b ${
              activeCategory === 'stars'
                ? 'border-amber-400 text-white'
                : 'border-transparent text-slate-400 hover:text-white hover:border-slate-500'
            }`}
          >
            Telegram Stars
          </button>
          <button
            type="button"
            onClick={() => handleNavCategory('accounts')}
            className={`cursor-pointer transition-colors whitespace-nowrap shrink-0 pb-0.5 border-b ${
              activeCategory === 'accounts'
                ? 'border-purple-400 text-white'
                : 'border-transparent text-slate-400 hover:text-white hover:border-slate-500'
            }`}
          >
            Akkauntlar
          </button>
          <a
            href={TELEGRAM_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-white border-b border-transparent hover:border-slate-500 pb-0.5 transition-colors whitespace-nowrap shrink-0"
          >
            Otzivlar
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href={TELEGRAM_ADMIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 whitespace-nowrap shrink-0"
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Aloqa {TELEGRAM_ADMIN_HANDLE}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
