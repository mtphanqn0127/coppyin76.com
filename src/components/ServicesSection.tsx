import { Phone } from 'lucide-react';
import {
  PAPER_SCALE_SPECS,
  SHOP_INFO,
  SHOP_SERVICES,
  type ServiceCategory,
  type ShopService,
} from '../data/shop';
import { ZaloIcon } from './BrandIcons';
import { MediaFrame } from './MediaFrame';

interface ServicesSectionProps {
  activeCategory: ServiceCategory;
  onCategoryChange: (category: ServiceCategory) => void;
  highlightedServiceId: string | null;
  onOpenZalo: () => void;
}

const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả dịch vụ' },
  { id: 'wide_format', label: 'Photocopy · In · Scan A4–A0' },
  { id: 'specialty', label: 'Bìa mạ vàng & Hóa đơn' },
  { id: 'maintenance', label: 'Nạp mực & Sửa máy in' },
];

function PaperScaleVisual() {
  return (
    <div
      className="rounded-lg bg-[#F3FBFA] border border-[#C8E6E2] p-4 mb-5"
      aria-label="Tỷ lệ khổ giấy tiêu chuẩn ISO từ A0 đến A4"
    >
      <div className="flex items-baseline justify-between text-xs text-slate-500 mb-3">
        <span className="font-medium text-slate-700">Chuẩn khổ giấy quét &amp; in</span>
        <span className="font-mono-tabular">ISO 216 · mm</span>
      </div>
      <div className="grid grid-cols-5 gap-1.5 items-end h-20">
        {[
          { code: 'A0', h: 'h-20', bg: 'bg-slate-900 text-white' },
          { code: 'A1', h: 'h-16', bg: 'bg-slate-700 text-white' },
          { code: 'A2', h: 'h-12', bg: 'bg-slate-500 text-white' },
          { code: 'A3', h: 'h-9', bg: 'bg-slate-300 text-slate-900' },
          { code: 'A4', h: 'h-7', bg: 'bg-white border border-slate-300 text-slate-900' },
        ].map((sheet) => (
          <div
            key={sheet.code}
            className={`${sheet.h} ${sheet.bg} rounded-sm flex items-center justify-center font-mono-tabular text-xs font-semibold`}
          >
            {sheet.code}
          </div>
        ))}
      </div>
      <div className="mt-3 pt-2.5 border-t border-slate-200/80 grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-slate-600 font-mono-tabular">
        {PAPER_SCALE_SPECS.slice(0, 4).map((spec) => (
          <div key={spec.size} className="flex justify-between">
            <span className="font-semibold text-slate-800">{spec.size}</span>
            <span>{spec.dimensions}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function InvoiceLayersVisual() {
  return (
    <div
      className="rounded-lg bg-[#F3FBFA] border border-[#C8E6E2] p-4 mb-5"
      aria-label="Minh họa hóa đơn 1 liên và nhiều liên carbonless"
    >
      <div className="flex items-baseline justify-between text-xs text-slate-500 mb-3">
        <span className="font-medium text-slate-700">Cấu trúc quyển hóa đơn</span>
        <span className="font-mono-tabular">Carbonless tự in</span>
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between px-3 py-2 rounded bg-white border border-slate-200 text-xs">
          <span className="font-semibold text-slate-900">Liên 1 · Giấy Trắng</span>
          <span className="text-slate-500">Lưu cuống tại cửa hàng</span>
        </div>
        <div className="flex items-center justify-between px-3 py-2 rounded bg-[#FDF2F4] border border-[#F3D0D7] text-xs">
          <span className="font-semibold text-slate-900">Liên 2 · Giấy Hồng</span>
          <span className="text-slate-600">Giao khách hàng</span>
        </div>
        <div className="flex items-center justify-between px-3 py-2 rounded bg-[#FEFCE8] border border-[#EFE3A0] text-xs">
          <span className="font-semibold text-slate-900">Liên 3 · Giấy Vàng</span>
          <span className="text-slate-600">Lưu kho / kế toán</span>
        </div>
      </div>
    </div>
  );
}

function ServiceCard({
  service,
  isWide,
  isHighlighted,
  onOpenZalo,
}: {
  service: ShopService;
  isWide: boolean;
  isHighlighted: boolean;
  onOpenZalo: () => void;
}) {
  return (
    <article
      id={`service-${service.id}`}
      data-highlighted={isHighlighted ? 'true' : 'false'}
      className={`scroll-mt-24 flex flex-col justify-between rounded-xl border transition-all duration-150 overflow-hidden ${
        isHighlighted
          ? 'ring-2 ring-[#1D4ED8] border-[#1D4ED8]'
          : service.isGoldHighlight
            ? 'border-[#D4AF37]/50'
            : 'border-[#C8E6E2]'
      } ${service.isGoldHighlight ? 'bg-[#FFFDF7]' : 'bg-white'} ${
        isWide ? 'lg:col-span-7' : 'lg:col-span-5'
      }`}
    >
      <div>
        {service.image && (
          <MediaFrame
            src={service.image}
            alt={service.imageAlt || service.title}
            fallbackTitle={service.title}
            className="w-full aspect-[16/10] border-b border-slate-200/80"
          />
        )}

        <div className="p-6 sm:p-7">
          <div className="space-y-0.5 text-xs text-slate-500 mb-3">
            <p
              className={`font-semibold ${
                service.isGoldHighlight ? 'text-[#9A6700]' : 'text-slate-700'
              }`}
            >
              {service.categoryLabel}
            </p>
            <p className="font-mono-tabular text-slate-500">{service.specLine}</p>
          </div>

          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-950 mb-3">
            <span className="font-mono-tabular text-slate-400 font-semibold mr-2">
              {service.index}.{' '}
            </span>
            {service.title}
          </h3>

          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 mb-5">
            {service.summary}
          </p>

          {!service.image && service.id === 'scan' && <PaperScaleVisual />}
          {!service.image && service.id === 'invoice' && <InvoiceLayersVisual />}

          <ul className="space-y-2 text-sm text-slate-700">
            {service.highlights.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${
                    service.isGoldHighlight ? 'bg-[#B47B1B]' : 'bg-slate-400'
                  }`}
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="px-6 sm:px-7 py-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
        <span
          className={`text-sm font-bold whitespace-nowrap shrink-0 ${
            service.isGoldHighlight ? 'text-[#9A6700]' : 'text-[#1D4ED8]'
          }`}
        >
          {SHOP_INFO.priceLabel}
        </span>

        <div className="flex items-center gap-2 shrink-0">
          {service.isGoldHighlight && (
            <a
              href="#bia-ma-vang"
              className="text-xs font-semibold text-slate-600 hover:text-slate-950 mr-1 whitespace-nowrap"
            >
              Xem mẫu bìa
            </a>
          )}
          <button
            type="button"
            onClick={onOpenZalo}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0068FF] bg-[#F3FBFA] border border-[#C8E6E2] hover:border-[#0068FF] rounded-lg transition-colors whitespace-nowrap"
          >
            <ZaloIcon className="w-3.5 h-3.5 shrink-0" />
            <span>Nhắn Zalo</span>
          </button>
          <a
            href={SHOP_INFO.telHref}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Gọi ngay</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export function ServicesSection({
  activeCategory,
  onCategoryChange,
  highlightedServiceId,
  onOpenZalo,
}: ServicesSectionProps) {
  const visibleServices =
    activeCategory === 'all'
      ? SHOP_SERVICES
      : SHOP_SERVICES.filter((item) => item.category === activeCategory);

  return (
    <section id="dich-vu" className="scroll-mt-16 py-16 lg:py-24 bg-[#E9F7F5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#1D4ED8] mb-2">
              Danh mục dịch vụ tại {SHOP_INFO.address}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
              Trọn gói từ tài liệu văn phòng đến bản vẽ A0 &amp; kỹ thuật máy in.
            </h2>
          </div>

          {/* Interactive Filter Control */}
          <div
            role="tablist"
            aria-label="Lọc danh mục dịch vụ"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#D6EFEA] rounded-lg self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1D4ED8] ${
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

        {/* Asymmetric 12-Column Bento Grid */}
        <div
          data-testid="services-grid"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6"
        >
          {visibleServices.map((service, idx) => {
            const isWide =
              visibleServices.length === 1
                ? true
                : idx % 4 === 0 || idx % 4 === 3;
            return (
              <ServiceCard
                key={service.id}
                service={service}
                isWide={isWide}
                isHighlighted={highlightedServiceId === service.id}
                onOpenZalo={onOpenZalo}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
