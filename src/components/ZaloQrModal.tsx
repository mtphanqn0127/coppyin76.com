import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Phone, X } from 'lucide-react';
import { SHOP_INFO } from '../data/shop';
import { ZaloIcon } from './BrandIcons';

interface ZaloQrModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ZaloQrModal({ isOpen, onClose }: ZaloQrModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(SHOP_INFO.phoneRaw);
    } catch {
      // Fallback gracefully when clipboard permissions are restricted
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="zalo-qr-modal-title"
      data-testid="zalo-qr-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-[2px]"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-md rounded-2xl bg-white border border-[#C8E6E2] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 bg-[#F3FBFA] border-b border-[#C8E6E2]">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#0068FF]/10 text-[#0068FF] shrink-0">
              <ZaloIcon className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <h2
                id="zalo-qr-modal-title"
                className="font-display text-base font-bold text-slate-950 truncate"
              >
                Kết nối Zalo · {SHOP_INFO.zaloAccountName}
              </h2>
              <p className="text-xs text-slate-600 truncate">
                Quét mã QR để gửi file in &amp; nhận báo giá nhanh
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng mã QR Zalo"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#C8E6E2] bg-white text-slate-700 hover:bg-[#E9F7F5] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1D4ED8]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* QR Code Image Body */}
        <div className="p-5 space-y-4">
          <div className="rounded-xl bg-[#0068FF]/5 border border-[#C8E6E2] p-3 flex items-center justify-center">
            <img
              src={SHOP_INFO.zaloQrImage}
              alt={`Mã QR Zalo ${SHOP_INFO.zaloAccountName} - ${SHOP_INFO.name}`}
              className="w-full max-w-[270px] max-h-[340px] h-auto rounded-lg object-contain shadow-xs"
            />
          </div>

          {/* Account & Phone Copy Strip */}
          <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg bg-[#F3FBFA] border border-[#C8E6E2] text-sm">
            <div>
              <p className="text-xs text-slate-500">Số Zalo tiếp nhận file</p>
              <p className="font-mono-tabular font-bold text-slate-950">
                {SHOP_INFO.phoneDisplay}
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopyPhone}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white border border-slate-300 hover:border-[#0068FF] text-xs font-semibold text-slate-800 hover:text-[#0068FF] transition-colors whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  <span className="text-emerald-700">Đã sao chép</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sao chép SĐT</span>
                </>
              )}
            </button>
          </div>

          {/* Direct Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <a
              href={SHOP_INFO.zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0068FF] hover:bg-[#0055D4] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <ZaloIcon className="w-4 h-4 shrink-0" />
              <span>Mở Zalo ngay</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-85" aria-hidden="true" />
            </a>

            <a
              href={SHOP_INFO.telHref}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-slate-300 hover:border-[#1D4ED8] hover:text-[#1D4ED8] text-slate-900 text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Gọi điện ngay</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
