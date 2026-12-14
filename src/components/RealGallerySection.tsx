import { useEffect, useState } from 'react';
import { Phone, X, ZoomIn } from 'lucide-react';
import { REAL_GALLERY_ITEMS, SHOP_INFO, type GalleryItem } from '../data/shop';
import { MessengerIcon, ZaloIcon } from './BrandIcons';
import { MediaFrame } from './MediaFrame';

type GalleryFilter = 'all' | GalleryItem['category'];

const GALLERY_TABS: { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: 'Tất cả (12)' },
  { id: 'gold', label: 'Bìa mạ vàng & Máy ép' },
  { id: 'wide', label: 'Bản vẽ A0–A4' },
  { id: 'color', label: 'In màu & Photocopy' },
  { id: 'shop', label: 'Xưởng & Thành phẩm' },
];

interface RealGallerySectionProps {
  onOpenZalo: () => void;
}

export function RealGallerySection({ onOpenZalo }: RealGallerySectionProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  const visibleItems =
    activeFilter === 'all'
      ? REAL_GALLERY_ITEMS
      : REAL_GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!selectedPhoto) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedPhoto(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedPhoto]);

  return (
    <section
      id="hinh-anh-thuc-te"
      className="scroll-mt-16 py-16 lg:py-24 bg-[#F3FBFA] border-b border-[#C8E6E2]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#1D4ED8] mb-2">
              Hình ảnh thực tế tại xưởng in
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
              Thành phẩm thực tế &amp; thiết bị trực tiếp tại {SHOP_INFO.name}.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Toàn bộ ảnh chụp thật tại xưởng: máy ép kim kỹ thuật số, bìa cứng mạ vàng nhiều màu,
              bản vẽ A0–A1 công trình và các đơn hàng số lượng lớn bàn giao tận nơi.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Lọc hình ảnh thực tế tại xưởng"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#D6EFEA] rounded-lg self-start lg:self-auto"
          >
            {GALLERY_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1D4ED8] ${
                    isActive
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-testid="real-gallery-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {visibleItems.map((item) => (
            <figure
              key={item.id}
              className="group rounded-xl bg-white border border-[#C8E6E2] overflow-hidden hover:border-[#94D2C8] transition-colors duration-150 flex flex-col"
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(item)}
                aria-label={`Phóng to ảnh: ${item.title}`}
                className="relative w-full aspect-[4/3] overflow-hidden bg-slate-100 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1D4ED8]"
              >
                <MediaFrame
                  src={item.src}
                  alt={item.title}
                  fallbackTitle={item.title}
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-950/65 text-white opacity-85 group-hover:opacity-100 transition-opacity"
                >
                  <ZoomIn className="w-4 h-4" />
                </span>
              </button>

              <figcaption className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#1D4ED8] mb-1.5">{item.categoryLabel}</p>
                  <h3 className="font-display text-base font-bold text-slate-950 leading-snug mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.caption}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Direct "Giá: Liên hệ" Banner */}
        <div className="mt-10 rounded-xl bg-white border border-[#C8E6E2] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-[#1D4ED8] uppercase tracking-wide mb-1">
              {SHOP_INFO.priceLabel}
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-950">
              Cần báo giá nhanh theo khổ giấy, số lượng hoặc quy cách đóng cuốn?
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Gửi file trực tiếp qua Zalo hoặc gọi điện để xưởng kiểm tra file miễn phí và báo giá
              tốt nhất theo đơn hàng thực tế.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={SHOP_INFO.telHref}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Gọi {SHOP_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={onOpenZalo}
              className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#0068FF] bg-[#F3FBFA] border border-[#C8E6E2] hover:border-[#0068FF] rounded-lg transition-colors whitespace-nowrap"
            >
              <ZaloIcon className="w-4 h-4 shrink-0" />
              <span>Nhắn Zalo báo giá</span>
            </button>
            <a
              href={SHOP_INFO.messengerHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-slate-900 bg-white border border-slate-300 hover:border-[#0084FF] hover:text-[#0084FF] rounded-lg transition-colors whitespace-nowrap"
            >
              <MessengerIcon className="w-4 h-4 shrink-0 text-[#0084FF]" />
              <span>Messenger</span>
            </a>
          </div>
        </div>
      </div>

      {/* Lightbox Preview Modal */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-[2px]"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedPhoto(null);
            }
          }}
        >
          <div className="relative w-full max-w-4xl rounded-xl bg-white border border-[#C8E6E2] overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#F3FBFA] border-b border-[#C8E6E2]">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#1D4ED8]">{selectedPhoto.categoryLabel}</p>
                <p className="font-display text-sm sm:text-base font-bold text-slate-950 truncate">
                  {selectedPhoto.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Đóng ảnh phóng to"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#C8E6E2] bg-white text-slate-700 hover:bg-[#E9F7F5] transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-slate-950 flex items-center justify-center max-h-[70vh] overflow-hidden">
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.title}
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="px-5 py-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm text-slate-600">{selectedPhoto.caption}</p>
              <span className="text-sm font-bold text-[#1D4ED8] whitespace-nowrap shrink-0">
                {SHOP_INFO.priceLabel}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
