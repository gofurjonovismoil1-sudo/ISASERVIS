import { useEffect, useState } from 'react';
import { ExternalLink, Info, Send, ShieldCheck, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ProductItem,
  TELEGRAM_ADMIN_HANDLE,
  TELEGRAM_ADMIN_URL,
} from '../data/catalog';

interface OrderModalProps {
  item: ProductItem | null;
  onClose: () => void;
}

export function OrderModal({ item, onClose }: OrderModalProps) {
  const [accountInput, setAccountInput] = useState('');

  useEffect(() => {
    setAccountInput('');
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  const buildOrderMessage = (product: ProductItem) => {
    const itemDisplayName = product.flag
      ? `${product.flag} ${product.name} Telegram akkaunt`
      : product.name;
    let baseMessage = `Assalomu alaykum! Men ${itemDisplayName} (${product.priceText}) sotib olmoqchiman.`;

    const trimmed = accountInput.trim();
    if (trimmed) {
      if (product.category === 'robux') {
        baseMessage += ` Roblox username: ${trimmed}`;
      } else if (product.category === 'stars') {
        const formattedUser = trimmed.startsWith('@') ? trimmed : `@${trimmed}`;
        baseMessage += ` Telegram username: ${formattedUser}`;
      }
    }
    return baseMessage;
  };

  const getTelegramOrderUrl = (product: ProductItem) => {
    const text = buildOrderMessage(product);
    return `${TELEGRAM_ADMIN_URL}?text=${encodeURIComponent(text)}`;
  };

  return (
    <AnimatePresence>
      {item && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-white/[0.12] bg-[#101420] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
              <h3
                id="order-modal-title"
                className="font-display text-lg font-semibold text-white"
              >
                Buyurtmani tasdiqlash
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Yopish"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <X className="h-4.5 w-4.5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <div className="rounded-xl border border-white/[0.08] bg-[#0B0E17] p-4">
                <div className="text-xs text-slate-400">
                  {item.category === 'robux'
                    ? 'Roblox Robux'
                    : item.category === 'stars'
                      ? 'Telegram Stars'
                      : 'Telegram Akkaunt'}
                </div>
                <div className="mt-1.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 font-display text-lg font-bold text-white">
                    {item.flag && <span aria-hidden="true">{item.flag}</span>}
                    <span>{item.name}</span>
                  </div>
                  <div className="font-mono text-lg font-semibold tabular-nums text-amber-300">
                    {item.priceText}
                  </div>
                </div>
              </div>

              {item.category === 'robux' && (
                <div className="space-y-3">
                  <div className="flex items-start gap-2.5 rounded-lg border border-blue-500/25 bg-blue-950/25 p-3 text-xs leading-relaxed text-slate-300">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                      aria-hidden="true"
                    />
                    <span>
                      Buyurtma uchun Roblox{' '}
                      <strong className="text-white">username va parolingiz</strong>{' '}
                      kerak bo‘ladi. Parolni faqat Telegramda admin bilan xavfsiz
                      ulashasiz.
                    </span>
                  </div>
                  <div>
                    <label
                      htmlFor="robux-username"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Roblox username (ixtiyoriy)
                    </label>
                    <input
                      id="robux-username"
                      type="text"
                      value={accountInput}
                      onChange={(e) => setAccountInput(e.target.value)}
                      placeholder="Masalan: PlayerUz_2026"
                      className="mt-1.5 h-11 w-full rounded-lg border border-white/[0.1] bg-[#0B0E17] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/25"
                    />
                  </div>
                </div>
              )}

              {item.category === 'stars' && (
                <div className="space-y-3">
                  <div className="flex items-start gap-2.5 rounded-lg border border-amber-400/25 bg-amber-950/20 p-3 text-xs leading-relaxed text-slate-300">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
                      aria-hidden="true"
                    />
                    <span>
                      Akkauntga kirish shart emas — Stars{' '}
                      <strong className="text-white">faqat @username</strong>{' '}
                      orqali yuboriladi.
                    </span>
                  </div>
                  <div>
                    <label
                      htmlFor="stars-username"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Telegram @username (ixtiyoriy)
                    </label>
                    <input
                      id="stars-username"
                      type="text"
                      value={accountInput}
                      onChange={(e) => setAccountInput(e.target.value)}
                      placeholder="Masalan: @username"
                      className="mt-1.5 h-11 w-full rounded-lg border border-white/[0.1] bg-[#0B0E17] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/25"
                    />
                  </div>
                </div>
              )}

              {item.category === 'accounts' && (
                <div className="flex items-start gap-2.5 rounded-lg border border-purple-400/25 bg-purple-950/25 p-3 text-xs leading-relaxed text-slate-300">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-purple-300"
                    aria-hidden="true"
                  />
                  <span>
                    Tanlangan davlat: <strong className="text-white">{item.flag} {item.name}</strong>.
                    Telefon raqami va tasdiqlash kodi Telegram orqali yuboriladi.
                    Kirish uchun <strong className="text-white">Nicegram</strong> yoki{' '}
                    <strong className="text-white">Aka</strong> tavsiya etiladi.
                  </span>
                </div>
              )}

              <p className="text-xs text-slate-400">
                To‘lovdan so‘ng chekni adminga yuborish shart ✅
              </p>

              <div className="flex flex-col gap-2.5 pt-1">
                <a
                  href={getTelegramOrderUrl(item)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Telegram orqali buyurtma berish ({TELEGRAM_ADMIN_HANDLE})</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[42px] w-full items-center justify-center rounded-lg border border-white/[0.08] bg-transparent px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/[0.05] hover:text-white cursor-pointer"
                >
                  Bekor qilish
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
