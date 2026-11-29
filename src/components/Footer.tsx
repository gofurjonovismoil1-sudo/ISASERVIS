import { MessageSquare, Send } from 'lucide-react';
import {
  TELEGRAM_ADMIN_HANDLE,
  TELEGRAM_ADMIN_URL,
  TELEGRAM_REVIEWS_HANDLE,
  TELEGRAM_REVIEWS_URL,
} from '../data/catalog';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-white/[0.08] bg-[#07090E]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="font-display text-base font-bold tracking-tight text-white">
            ISA DANAT SERVIS
          </div>
          <p className="mt-1 text-sm text-slate-400">
            To‘lovdan so‘ng chek yuborish shart ✅
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={TELEGRAM_ADMIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/[0.1] bg-[#101420] px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-blue-500/40 hover:text-white whitespace-nowrap shrink-0"
          >
            <Send className="h-4 w-4 text-blue-400" aria-hidden="true" />
            <span>Admin: {TELEGRAM_ADMIN_HANDLE}</span>
          </a>

          <a
            href={TELEGRAM_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/[0.1] bg-[#101420] px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-amber-400/40 hover:text-white whitespace-nowrap shrink-0"
          >
            <MessageSquare
              className="h-4 w-4 text-amber-400"
              aria-hidden="true"
            />
            <span>Otzivlar: {TELEGRAM_REVIEWS_HANDLE}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
