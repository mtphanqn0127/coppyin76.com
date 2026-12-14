import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { SHOP_INFO } from '../data/shop';
import { MessengerIcon, ZaloIcon } from './BrandIcons';
import { MediaFrame } from './MediaFrame';

const STUDIO_METRICS = [
  {
    value: 'A4 – A0',
    label: 'Photocopy, In màu/đen & Scan đủ khổ giấy chuẩn ISO',
  },
  {
    value: '15 – 30 phút',
    label: 'Làm bìa mạ vàng lấy ngay, không cần chờ qua ngày',
  },
  {
    value: '1 & Nhiều liên',
    label: 'In hóa đơn 1 liên, 2–3 liên carbonless đánh số nhảy',
  },
  {
    value: 'Gò Vấp',
    label: 'Nạp mực & sửa máy in nhanh tại tiệm hoặc tận nơi',
  },
] as const;

interface HeroSectionProps {
  onOpenZalo: () => void;
}

export function HeroSection({ onOpenZalo }: HeroSectionProps) {
  return (
    <section id="top" className="bg-[#F3FBFA] border-b border-[#C8E6E2]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Narrative & Direct Contact Column */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-2.5 gap-y-0.5 text-sm text-slate-500 mb-5">
                <span className="font-medium text-slate-800">{SHOP_INFO.shortAddress}</span>
                <span aria-hidden="true" className="hidden sm:inline">
                  ·
                </span>
                <span>Mở cửa {SHOP_INFO.hours}</span>
              </div>

              <h1 className="font-display text-[clamp(2.2rem,3.6vw,3.3rem)] font-bold tracking-[-0.025em] leading-[1.12] text-slate-950 text-balance mb-5">
                In ấn khổ lớn <span className="whitespace-nowrap">A4–A0</span> &amp; làm bìa mạ
                vàng lấy ngay.
              </h1>

              <p className="text-base sm:text-[17px] leading-relaxed text-slate-600 max-w-[54ch] mb-8">
                Ngọc Thảo Printing phục vụ trọn gói photocopy, in màu và đen trắng, scan tài liệu
                từ A4 đến bản vẽ A0, in hóa đơn 1 liên &amp; nhiều liên, đóng bìa cứng mạ vàng lấy
                liền cùng dịch vụ nạp mực, sửa chữa máy in tại trung tâm Gò Vấp.
              </p>

              {/* Single Primary CTA + Clean Secondary Contact Actions */}
              <div className="flex flex-wrap items-center gap-2 mb-7">
                <a
                  href={SHOP_INFO.telHref}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Gọi ngay:</span>
                  <span className="font-mono-tabular">{SHOP_INFO.phoneDisplay}</span>
                </a>

                <button
                  type="button"
                  onClick={onOpenZalo}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-3 text-sm font-semibold text-slate-900 bg-white border border-slate-300 hover:border-[#0068FF] hover:text-[#0068FF] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <ZaloIcon className="w-4 h-4 shrink-0 text-[#0068FF]" />
                  <span>Nhắn Zalo</span>
                </button>

                <a
                  href={SHOP_INFO.messengerHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-3 text-sm font-semibold text-slate-900 bg-white border border-slate-300 hover:border-[#0084FF] hover:text-[#0084FF] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <MessengerIcon className="w-4 h-4 shrink-0 text-[#0084FF]" />
                  <span>Nhắn Messenger</span>
                </a>
              </div>
            </div>

            {/* Quiet direct address & directions footer inside hero column */}
            <div className="pt-5 border-t border-[#C8E6E2] flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
                <span>{SHOP_INFO.address}</span>
              </div>
              <a
                href={SHOP_INFO.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8] hover:text-[#1E40AF] whitespace-nowrap shrink-0"
              >
                <span>Chỉ đường Google Maps</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Editorial Photography Anchor */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[280px] sm:min-h-[360px] lg:min-h-[430px] rounded-xl overflow-hidden border border-[#C8E6E2]">
              <MediaFrame
                src={SHOP_INFO.heroImage}
                alt="Không gian xưởng in và máy photocopy khổ lớn A0 tại Ngọc Thảo Printing"
                fallbackTitle={`${SHOP_INFO.name} — ${SHOP_INFO.address}`}
                className="w-full h-full"
                imgClassName="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent px-5 py-4 text-white">
                <p className="text-xs text-slate-200 tracking-wide">
                  Xưởng in trực tiếp · Không qua trung gian
                </p>
                <p className="text-sm sm:text-base font-medium text-white mt-0.5">
                  Gửi file qua Zalo hoặc Messenger — in xong ghé 144 Lê Đức Thọ nhận liền tay.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Capability Strip Below Hero Split */}
        <div className="mt-10 pt-8 border-t border-[#C8E6E2] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {STUDIO_METRICS.map((item) => (
            <div key={item.value} className="space-y-1.5">
              <p className="font-display text-xl font-bold text-slate-950 font-mono-tabular">
                {item.value}
              </p>
              <p className="text-sm leading-relaxed text-slate-600">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
