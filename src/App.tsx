import { useMemo, useState } from 'react';
import { MessageSquare, Send } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CategorySelector } from './components/CategorySelector';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { NoticeBox } from './components/NoticeBox';
import { OrderModal } from './components/OrderModal';
import { PriceGrid } from './components/PriceGrid';
import {
  ACCOUNT_ITEMS,
  CategoryId,
  ProductItem,
  ROBUX_ITEMS,
  STARS_ITEMS,
  TELEGRAM_ADMIN_HANDLE,
  TELEGRAM_ADMIN_URL,
  TELEGRAM_REVIEWS_HANDLE,
  TELEGRAM_REVIEWS_URL,
} from './data/catalog';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('robux');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(
    null,
  );

  const activeItems = useMemo(() => {
    if (activeCategory === 'robux') return ROBUX_ITEMS;
    if (activeCategory === 'stars') return STARS_ITEMS;
    return ACCOUNT_ITEMS;
  }, [activeCategory]);

  return (
    <div className="relative min-h-screen flex flex-col bg-[#080A10] text-slate-100">
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_75%_50%_at_50%_-10%,rgba(59,130,246,0.14),rgba(139,92,246,0.06)_55%,transparent_80%)]"
        aria-hidden="true"
      />

      <Header
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      <main className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-4 pt-8 pb-6 sm:px-6 sm:pt-10">
        <section className="mb-8 flex flex-col gap-5 border-b border-white/[0.08] pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h1
              className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
              style={{ textWrap: 'balance' }}
            >
              ISA DANAT SERVIS
            </h1>
            <p className="mt-2 text-base text-slate-300 sm:text-lg">
              Tezkor va ishonchli raqamli xizmatlar
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={TELEGRAM_ADMIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-blue-500/35 bg-blue-600/15 px-4 py-2 text-sm font-medium text-blue-200 transition-colors hover:bg-blue-600 hover:text-white whitespace-nowrap shrink-0"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Admin {TELEGRAM_ADMIN_HANDLE}</span>
            </a>

            <a
              href={TELEGRAM_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/[0.12] bg-[#101420] px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-amber-400/50 hover:text-white whitespace-nowrap shrink-0"
            >
              <MessageSquare
                className="h-4 w-4 text-amber-400"
                aria-hidden="true"
              />
              <span>Otzivlar {TELEGRAM_REVIEWS_HANDLE}</span>
            </a>
          </div>
        </section>

        <CategorySelector
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        <AnimatePresence mode="wait">
          <motion.section
            key={activeCategory}
            id={`panel-${activeCategory}`}
            role="tabpanel"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            <NoticeBox category={activeCategory} />
            <PriceGrid
              category={activeCategory}
              items={activeItems}
              onSelectItem={setSelectedProduct}
            />
          </motion.section>
        </AnimatePresence>
      </main>

      <Footer />

      <OrderModal
        item={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
