import { AlertTriangle, Info } from 'lucide-react';
import { CategoryId } from '../data/catalog';

interface NoticeBoxProps {
  category: CategoryId;
}

export function NoticeBox({ category }: NoticeBoxProps) {
  if (category === 'robux') {
    return (
      <div className="rounded-xl border border-blue-500/25 bg-gradient-to-br from-blue-950/35 via-[#111526] to-purple-950/25 p-5 sm:p-6">
        <div className="flex items-start gap-3.5">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-400/25 bg-blue-500/15 text-blue-300">
            <Info className="h-4.5 w-4.5" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-base font-semibold text-white sm:text-lg">
              📌 Muhim ma&apos;lumot va foydalanish tartibi:
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              Robux xarid qilish uchun Roblox akkauntingizning{' '}
              <strong className="font-semibold text-blue-200">
                username va paroli
              </strong>{' '}
              kerak bo‘ladi. Buyurtma davomida akkauntingizga kiriladi va Robux
              yetkazib beriladi. To‘lovdan so‘ng{' '}
              <strong className="font-semibold text-white">
                chek yuborish shart
              </strong>
              .
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (category === 'stars') {
    return (
      <div className="rounded-xl border border-amber-400/25 bg-gradient-to-br from-amber-950/30 via-[#15141C] to-amber-900/10 p-5 sm:p-6">
        <div className="flex items-start gap-3.5">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-400/25 bg-amber-400/15 text-amber-300">
            <Info className="h-4.5 w-4.5" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-base font-semibold text-white sm:text-lg">
              📌 Muhim ma&apos;lumot va foydalanish tartibi:
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              Telegram Stars akkauntingizga kirmasdan,{' '}
              <strong className="font-semibold text-amber-200">
                faqat username orqali
              </strong>{' '}
              yuboriladi. Buyurtma berish uchun Telegram username’ingizni
              yuborishingiz kifoya! To‘lovdan so‘ng{' '}
              <strong className="font-semibold text-white">
                chek yuborish shart
              </strong>
              .
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-purple-400/25 bg-gradient-to-br from-purple-950/30 via-[#121322] to-amber-950/15 p-5 sm:p-6">
      <div className="flex items-start gap-3.5">
        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-400/25 bg-amber-500/15 text-amber-300">
          <AlertTriangle className="h-4.5 w-4.5" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-base font-semibold text-white sm:text-lg">
            📌 Akkaunt sotib olish va foydalanish qoidalari:
          </h3>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
            <li className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400" aria-hidden="true" />
              <span>
                Telegram akkaunt sotib olish uchun biz sizga{' '}
                <strong className="font-semibold text-white">
                  telefon raqami va tasdiqlash kodini
                </strong>{' '}
                yuboramiz.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400" aria-hidden="true" />
              <span>
                Akkauntga kirganingizdan so‘ng, biz akkauntdan chiqib ketamiz va
                akkaunt sizning foydalanishingizda qoladi.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400" aria-hidden="true" />
              <span>Akkauntni o‘z emailingizga ulashingiz tavsiya etiladi.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-amber-200">TAVSIYA:</strong>{' '}
                Akkauntga kirish uchun{' '}
                <strong className="font-semibold text-white">
                  Nicegram, Aka
                </strong>{' '}
                va boshqa muqobil Telegram mijozlaridan foydalanish tavsiya
                etiladi. Rasmiy Telegram ilovasidan foydalanish tavsiya etilmaydi.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-amber-200">MUHIM:</strong>{' '}
                Akkaunt xavfsizligini tekshiring va tiklash ma’lumotlarini o‘zingiz
                nazorat qiling.
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
