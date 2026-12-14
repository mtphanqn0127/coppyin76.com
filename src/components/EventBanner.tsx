import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Phone } from 'lucide-react';
import christmasBannerImg from '../assets/images/christmas_event_banner_1797065186625.jpg';
import { SHOP_INFO } from '../data/shop';
import { ZaloIcon } from './BrandIcons';

interface EventBannerProps {
  onOpenZalo: () => void;
}

interface EventSlide {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePositionClass: string;
  surfaceBgClass: string;
  borderClass: string;
  mobileScrimClass: string;
  desktopScrimClass: string;
  eyebrowColorClass: string;
  zaloLabel: string;
  secondaryAction:
    | { type: 'phone' }
    | { type: 'anchor'; href: string; label: string };
}

const AUTO_ROTATE_MS = 4500;

export const EVENT_BANNER_SLIDES: EventSlide[] = [
  {
    id: 'giang-sinh',
    eyebrow: 'Sự kiện Giáng Sinh · Ưu đãi tháng 12',
    title: 'Giáng Sinh An Lành — In Thiệp Chúc Mừng, Lịch Tết & Bìa Mạ Vàng Lấy Ngay',
    description:
      'Nhận in nhanh thiệp Noel ép nhũ vàng, phong bì quà tặng, tờ rơi khuyến mãi cuối năm tại 144 Lê Đức Thọ. Giá: Liên hệ trực tiếp để nhận ưu đãi mùa lễ hội.',
    image: christmasBannerImg,
    imageAlt: 'Ấn phẩm thiệp Giáng Sinh ép nhũ vàng và phong bì đỏ tại Ngọc Thảo Printing',
    imagePositionClass: 'object-[center_48%]',
    surfaceBgClass: 'bg-[#09201B]',
    borderClass: 'border-[#1E4740]',
    mobileScrimClass: 'bg-[#081F1A]/78',
    desktopScrimClass: 'from-[#081F1A] via-[#081F1A]/94 via-52% to-[#081F1A]/20',
    eyebrowColorClass: 'text-[#F1CA74]',
    zaloLabel: 'Nhận báo giá qua Zalo',
    secondaryAction: { type: 'phone' },
  },
  {
    id: 'bia-ma-vang',
    eyebrow: 'Mùa bảo vệ luận văn · Lấy liền 15 – 30 phút',
    title: 'Làm Bìa Mạ Vàng Luận Văn & Đồ Án — Ép Nhũ Trực Tiếp Tại Xưởng',
    description:
      'Hệ thống 2 máy ép kim kỹ thuật số Audley hoạt động liên tục tại 144 Lê Đức Thọ. Đủ 4 màu bìa cứng, hỗ trợ căn chỉnh lề và đóng keo nhiệt lấy ngay.',
    image: SHOP_INFO.goldStampingLiveImage,
    imageAlt: 'Cận cảnh ép nhũ vàng bìa cứng luận văn sắc nét tại Ngọc Thảo Printing',
    imagePositionClass: 'object-center',
    surfaceBgClass: 'bg-[#0B2226]',
    borderClass: 'border-[#1E474E]',
    mobileScrimClass: 'bg-[#0B2226]/82',
    desktopScrimClass: 'from-[#0B2226] via-[#0B2226]/95 via-54% to-[#0B2226]/28',
    eyebrowColorClass: 'text-[#E5B85B]',
    zaloLabel: 'Gửi file bìa qua Zalo',
    secondaryAction: { type: 'anchor', href: '#bia-ma-vang', label: 'Xem mẫu bìa' },
  },
  {
    id: 'ban-ve-kho-lon',
    eyebrow: 'In khổ lớn A4 – A0 · Chuẩn tỷ lệ AutoCAD',
    title: 'In & Scan Bản Vẽ Kiến Trúc, Hồ Sơ Hoàn Công A0 – A1 Lấy Nhanh Trong Ngày',
    description:
      'Luôn sẵn kho giấy cuộn A0–A1 số lượng lớn, in trực tiếp từ file CAD, Revit, PDF sắc nét từng đường mảnh. Hỗ trợ bấm gáy và giao tận công trình Gò Vấp.',
    image: SHOP_INFO.wideFormatImage,
    imageAlt: 'Thành phẩm in bản vẽ kỹ thuật khổ lớn A0–A1 tại xưởng Ngọc Thảo Printing',
    imagePositionClass: 'object-center',
    surfaceBgClass: 'bg-[#0C1E33]',
    borderClass: 'border-[#1F3A56]',
    mobileScrimClass: 'bg-[#0C1E33]/82',
    desktopScrimClass: 'from-[#0C1E33] via-[#0C1E33]/95 via-54% to-[#0C1E33]/30',
    eyebrowColorClass: 'text-[#93C5FD]',
    zaloLabel: 'Gửi file CAD qua Zalo',
    secondaryAction: { type: 'phone' },
  },
];

export function EventBanner({ onOpenZalo }: EventBannerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slideCount = EVENT_BANNER_SLIDES.length;

  useEffect(() => {
    if (isPaused || slideCount <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, AUTO_ROTATE_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, slideCount]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slideCount);
  };

  const activeSlide = EVENT_BANNER_SLIDES[activeIndex];

  return (
    <section
      aria-label="Banner sự kiện và dịch vụ nổi bật Ngọc Thảo Printing"
      aria-roledescription="carousel"
      data-testid="event-banner"
      data-active-slide={activeIndex}
      data-paused={isPaused ? 'true' : 'false'}
      className="bg-[#F3FBFA] pt-4 pb-1"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setIsPaused(false);
            }
          }}
          className={`relative rounded-xl overflow-hidden border ${activeSlide.borderClass} ${activeSlide.surfaceBgClass} text-white shadow-xs transition-colors duration-500`}
        >
          {/* Crossfading background photography layers */}
          {EVENT_BANNER_SLIDES.map((slide, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <div
                key={slide.id}
                aria-hidden={!isCurrent}
                className={`absolute inset-0 transition-opacity duration-500 ${
                  isCurrent ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              >
                <img
                  src={slide.image}
                  alt={slide.imageAlt}
                  className={`w-full h-full object-cover ${slide.imagePositionClass}`}
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 ${slide.mobileScrimClass} lg:bg-transparent`}
                />
                <div
                  aria-hidden="true"
                  className={`hidden lg:block absolute inset-0 bg-linear-to-r ${slide.desktopScrimClass}`}
                />
              </div>
            );
          })}

          {/* Active Slide Foreground Content */}
          <div className="relative z-10 px-5 py-5 sm:px-7 sm:py-6 lg:py-6 min-h-[230px] sm:min-h-[212px] flex flex-col justify-between gap-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
              <div className="lg:col-span-7 space-y-2">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs">
                  <span className={`font-semibold tracking-wider uppercase ${activeSlide.eyebrowColorClass}`}>
                    {activeSlide.eyebrow}
                  </span>
                  <span aria-hidden="true" className="text-white/40">
                    ·
                  </span>
                  <span className="text-white/80">{SHOP_INFO.name}</span>
                </div>

                <h2 className="font-display text-lg sm:text-2xl font-bold tracking-tight text-white leading-snug text-balance">
                  {activeSlide.title}
                </h2>

                <p className="text-xs sm:text-sm text-white/85 leading-relaxed max-w-[58ch]">
                  {activeSlide.description}
                </p>
              </div>
            </div>

            {/* Bottom row: Slide CTAs on left + Carousel Controls on right */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onOpenZalo}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#E5B85B] hover:bg-[#D4A645] text-slate-950 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B85B]"
                >
                  <ZaloIcon className="w-4 h-4 shrink-0" />
                  <span>{activeSlide.zaloLabel}</span>
                </button>

                {activeSlide.secondaryAction.type === 'phone' ? (
                  <a
                    href={SHOP_INFO.telHref}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="font-mono-tabular">{SHOP_INFO.phoneDisplay}</span>
                  </a>
                ) : (
                  <a
                    href={activeSlide.secondaryAction.href}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>{activeSlide.secondaryAction.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                )}
              </div>

              {/* Clean Slide Indicators + Prev/Next Controls */}
              <div className="flex items-center gap-2 ml-auto">
                <div className="flex items-center gap-1.5" role="tablist" aria-label="Chọn banner sự kiện">
                  {EVENT_BANNER_SLIDES.map((slide, idx) => {
                    const isCurrent = idx === activeIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        aria-label={`Banner ${idx + 1}: ${slide.eyebrow}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B85B] ${
                          isCurrent ? 'w-7 bg-[#E5B85B]' : 'w-2.5 bg-white/40 hover:bg-white/70'
                        }`}
                      />
                    );
                  })}
                </div>

                <div className="flex items-center gap-1 pl-1">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Banner trước"
                    className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-black/35 hover:bg-black/55 border border-white/20 text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Banner tiếp theo"
                    className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-black/35 hover:bg-black/55 border border-white/20 text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
