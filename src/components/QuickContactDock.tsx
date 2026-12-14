import { Phone } from 'lucide-react';
import { SHOP_INFO } from '../data/shop';
import { MessengerIcon, ZaloIcon } from './BrandIcons';

interface QuickContactDockProps {
  onOpenZalo: () => void;
}

export function QuickContactDock({ onOpenZalo }: QuickContactDockProps) {
  return (
    <>
      {/* Desktop compact 48px vertical icon rail (fits cleanly inside 1440px right gutter with zero content overlap) */}
      <aside
        aria-label="Liên hệ nhanh"
        className="hidden md:flex fixed right-3 bottom-6 z-40 flex-col gap-2 bg-[#F3FBFA]/95 backdrop-blur-sm border border-[#C8E6E2] rounded-xl p-1.5 shadow-md"
      >
        <a
          href={SHOP_INFO.telHref}
          aria-label={`Gọi điện ${SHOP_INFO.phoneDisplay}`}
          className="group relative inline-flex items-center justify-center w-10 h-10 text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150 absolute right-12 px-3 py-1.5 rounded-lg bg-slate-950 text-white text-xs font-semibold font-mono-tabular whitespace-nowrap shadow-md">
            Gọi {SHOP_INFO.phoneDisplay}
          </span>
        </a>
        <button
          type="button"
          onClick={onOpenZalo}
          aria-label="Mở mã QR Zalo Ngọc Thảo Printing"
          className="group relative inline-flex items-center justify-center w-10 h-10 text-[#0068FF] bg-slate-50 hover:bg-[#EFF6FF] border border-slate-200 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
        >
          <ZaloIcon className="w-4 h-4 shrink-0" />
          <span className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150 absolute right-12 px-3 py-1.5 rounded-lg bg-slate-950 text-white text-xs font-semibold whitespace-nowrap shadow-md">
            Quét QR Zalo
          </span>
        </button>
        <a
          href={SHOP_INFO.messengerHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Nhắn Messenger Ngọc Thảo Printing"
          className="group relative inline-flex items-center justify-center w-10 h-10 text-[#0084FF] bg-slate-50 hover:bg-[#EFF6FF] border border-slate-200 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
        >
          <MessengerIcon className="w-4 h-4 shrink-0" />
          <span className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150 absolute right-12 px-3 py-1.5 rounded-lg bg-slate-950 text-white text-xs font-semibold whitespace-nowrap shadow-md">
            Nhắn Messenger
          </span>
        </a>
      </aside>

      {/* Mobile compact bottom action bar (52px height, adheres strictly to <=15% sticky viewport budget) */}
      <nav
        aria-label="Thanh liên hệ nhanh di động"
        className="md:hidden fixed inset-x-0 bottom-0 z-40 h-[52px] bg-[#F3FBFA] border-t border-[#C8E6E2] grid grid-cols-3 divide-x divide-[#C8E6E2]"
      >
        <a
          href={SHOP_INFO.telHref}
          className="flex items-center justify-center gap-1.5 text-xs font-semibold text-white bg-[#1D4ED8] active:bg-[#1E40AF] whitespace-nowrap"
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Gọi ngay</span>
        </a>
        <button
          type="button"
          onClick={onOpenZalo}
          className="flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-900 active:bg-slate-100 whitespace-nowrap"
        >
          <ZaloIcon className="w-4 h-4 shrink-0 text-[#0068FF]" />
          <span>Nhắn Zalo</span>
        </button>
        <a
          href={SHOP_INFO.messengerHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-900 active:bg-slate-100 whitespace-nowrap"
        >
          <MessengerIcon className="w-4 h-4 shrink-0 text-[#0084FF]" />
          <span>Messenger</span>
        </a>
      </nav>
    </>
  );
}
