import { useState } from 'react';
import { Check, Phone } from 'lucide-react';
import { CUSTOMER_STORIES, SHOP_INFO } from '../data/shop';
import { MessengerIcon, ZaloIcon } from './BrandIcons';
import { MediaFrame } from './MediaFrame';

type CoverColorId = 'crimson' | 'navy' | 'emerald' | 'brightRed';

interface CoverColorOption {
  id: CoverColorId;
  label: string;
  surfaceClass: string;
  spineClass: string;
  swatchClass: string;
}

const COVER_COLORS: CoverColorOption[] = [
  {
    id: 'crimson',
    label: 'Đỏ Đô',
    surfaceClass: 'bg-[#6B1222] bg-linear-to-br from-[#7F172A] via-[#5A0E1B] to-[#3B0811]',
    spineClass: 'bg-[#36060F]',
    swatchClass: 'bg-[#7F172A]',
  },
  {
    id: 'navy',
    label: 'Xanh Dương',
    surfaceClass: 'bg-[#12264A] bg-linear-to-br from-[#1B396B] via-[#102242] to-[#081329]',
    spineClass: 'bg-[#071024]',
    swatchClass: 'bg-[#1B396B]',
  },
  {
    id: 'emerald',
    label: 'Xanh Rêu',
    surfaceClass: 'bg-[#0F3D2E] bg-linear-to-br from-[#165943] via-[#0D3628] to-[#061F17]',
    spineClass: 'bg-[#061A13]',
    swatchClass: 'bg-[#165943]',
  },
  {
    id: 'brightRed',
    label: 'Đỏ Tươi',
    surfaceClass: 'bg-[#B91C1C] bg-linear-to-br from-[#DC2626] via-[#B91C1C] to-[#7F1D1D]',
    spineClass: 'bg-[#7F1D1D]',
    swatchClass: 'bg-[#DC2626]',
  },
];

const REAL_GOLD_PHOTOS = [
  {
    src: SHOP_INFO.goldMachineImage,
    title: 'Hệ thống 2 máy ép kim Audley trực tiếp tại tiệm',
  },
  {
    src: SHOP_INFO.goldStampingLiveImage,
    title: 'Ép nhũ vàng sắc nét trực tiếp bìa khóa luận tốt nghiệp',
  },
  {
    src: SHOP_INFO.goldThesisStackImage,
    title: 'Hoàn thiện nhanh các đơn luận văn số lượng lớn đúng hẹn',
  },
] as const;

interface GoldFoilSpotlightProps {
  onOpenZalo: () => void;
}

export function GoldFoilSpotlight({ onOpenZalo }: GoldFoilSpotlightProps) {
  const [selectedColor, setSelectedColor] = useState<CoverColorId>('crimson');
  const [schoolName, setSchoolName] = useState('ĐẠI HỌC CÔNG NGHIỆP TP. HỒ CHÍ MINH');
  const [thesisTitle, setThesisTitle] = useState(
    'NGHIÊN CỨU TỐI ƯU QUY TRÌNH QUẢN LÝ DỰ ÁN XÂY DỰNG DÂN DỤNG'
  );
  const [authorName, setAuthorName] = useState('Nguyễn Minh Quân · Khóa 2022 – 2026');

  const activeColor = COVER_COLORS.find((c) => c.id === selectedColor) ?? COVER_COLORS[0];

  return (
    <section id="bia-ma-vang" className="scroll-mt-16 bg-[#0B2226] text-slate-100 py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial Pitch & Controls */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-sm font-semibold text-[#E5B85B] tracking-wide mb-2">
                Dịch vụ đặc biệt tại Ngọc Thảo Printing
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                Làm bìa mạ vàng lấy ngay — sắc nét từng đường nhũ kim.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300 tracking-[0.01em]">
                Không cần hẹn sang ngày hôm sau. Chúng tôi trực tiếp ép nhũ vàng nhiệt và đóng bìa
                cứng tại 144 Lê Đức Thọ, P. AN NHƠN, TP.HCM cho luận văn tốt nghiệp, đồ án kiến
                trúc, báo cáo thực tập và hồ sơ doanh nghiệp, hoàn thành ngay trong 15 – 30 phút.
              </p>
            </div>

            {/* Interactive Cover Preview Controls */}
            <div className="pt-4 border-t border-slate-800 space-y-4">
              <div>
                <span className="block text-xs font-medium text-slate-300 mb-2">
                  Thử chọn màu bìa cứng &amp; nhập tên đề tài để xem trước bố cục ép nhũ:
                </span>
                <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Chọn màu bìa mạ vàng">
                  {COVER_COLORS.map((color) => {
                    const isSelected = color.id === selectedColor;
                    return (
                      <button
                        key={color.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setSelectedColor(color.id)}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B85B] ${
                          isSelected
                            ? 'bg-slate-800 text-white border border-[#E5B85B]'
                            : 'bg-slate-900/60 text-slate-300 border border-slate-700 hover:border-slate-500'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`w-3.5 h-3.5 rounded-sm border border-white/30 ${color.swatchClass}`}
                        />
                        <span>{color.label}</span>
                        {isSelected && (
                          <Check className="w-3.5 h-3.5 text-[#E5B85B]" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5">
                <div>
                  <label htmlFor="cover-school" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Tên trường / Cơ quan
                  </label>
                  <input
                    id="cover-school"
                    type="text"
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    maxLength={70}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#E5B85B]"
                  />
                </div>
                <div>
                  <label htmlFor="cover-title" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Tên đề tài / Luận văn
                  </label>
                  <input
                    id="cover-title"
                    type="text"
                    value={thesisTitle}
                    onChange={(e) => setThesisTitle(e.target.value)}
                    maxLength={110}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#E5B85B]"
                  />
                </div>
                <div>
                  <label htmlFor="cover-author" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Sinh viên thực hiện / Năm
                  </label>
                  <input
                    id="cover-author"
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    maxLength={70}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#E5B85B]"
                  />
                </div>
              </div>
            </div>

            <div className="pt-2 space-y-3">
              <p className="text-sm font-bold text-[#E5B85B]">
                {SHOP_INFO.priceLabel} · Báo giá nhanh theo số lượng &amp; quy cách
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={SHOP_INFO.telHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-950 bg-[#E5B85B] hover:bg-[#D4A645] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B85B]"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Gọi báo giá:</span>
                  <span className="font-mono-tabular">{SHOP_INFO.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={onOpenZalo}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <ZaloIcon className="w-4 h-4 text-[#60A5FA]" />
                  <span>Gửi file bìa qua Zalo</span>
                </button>
                <a
                  href={SHOP_INFO.messengerHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-slate-200 hover:text-white border border-slate-700 hover:border-slate-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <MessengerIcon className="w-4 h-4 text-[#60A5FA]" />
                  <span>Messenger</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Live Gold-Foil Hardcover Preview */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-end">
            <div
              data-testid="gold-cover-preview"
              data-cover-color={activeColor.id}
              className="w-full max-w-[440px] rounded-xl bg-[#0F2C31] border border-[#1E474E] p-6 sm:p-8"
            >
              <div className="flex items-center justify-between text-xs text-slate-400 mb-5">
                <span>Bản mô phỏng bìa cứng A4</span>
                <span className="font-mono-tabular text-[#E5B85B]">Màu {activeColor.label} · Nhũ vàng</span>
              </div>

              {/* Realistic Hardcover Book Mockup */}
              <div className="relative mx-auto w-full aspect-[210/297] max-w-[330px] rounded-r-md rounded-l-xs shadow-2xl overflow-hidden flex">
                {/* Book Spine */}
                <div
                  className={`w-6 sm:w-7 shrink-0 ${activeColor.spineClass} border-r border-[#E5B85B]/30 flex flex-col items-center justify-between py-5`}
                >
                  <span className="w-3 h-[1px] bg-[#E5B85B]/60" />
                  <span className="text-[9px] tracking-[0.2em] text-[#E5B85B]/80 [writing-mode:vertical-rl] rotate-180 uppercase font-medium">
                    Luận văn tốt nghiệp
                  </span>
                  <span className="w-3 h-[1px] bg-[#E5B85B]/60" />
                </div>

                {/* Front Cover Surface */}
                <div className={`flex-1 ${activeColor.surfaceClass} p-4 sm:p-5 flex`}>
                  {/* Double Gold-Foil Decorative Frame */}
                  <div className="w-full h-full border-2 border-[#E5B85B]/85 p-1.5 flex">
                    <div className="w-full h-full border border-[#E5B85B]/55 px-4 py-5 flex flex-col justify-between text-center">
                      <div className="space-y-1.5">
                        <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] text-[#F1CF7A] leading-snug break-words">
                          {schoolName.trim() || 'TÊN TRƯỜNG / ĐƠN VỊ'}
                        </p>
                        <div className="w-12 h-[1px] bg-[#E5B85B]/70 mx-auto" />
                      </div>

                      <div className="space-y-2.5 my-3">
                        <p className="text-[10px] tracking-[0.18em] text-[#E5B85B] font-medium">
                          KHÓA LUẬN TỐT NGHIỆP
                        </p>
                        <h3 className="font-display text-sm sm:text-[15px] font-bold tracking-wide leading-snug text-[#F6D98B] break-words">
                          {thesisTitle.trim() || 'NHẬP TÊN ĐỀ TÀI ĐỂ XEM TRƯỚC'}
                        </h3>
                      </div>

                      <div className="space-y-2">
                        <div className="w-10 h-[1px] bg-[#E5B85B]/60 mx-auto" />
                        <p className="text-[10px] sm:text-[11px] text-[#F1CF7A] leading-snug break-words">
                          {authorName.trim() || 'Họ và tên sinh viên'}
                        </p>
                        <p className="text-[9px] tracking-[0.14em] text-[#E5B85B]/80 font-mono-tabular">
                          TP. HỒ CHÍ MINH · 2026
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-800 grid grid-cols-3 gap-3 text-center text-xs">
                <div>
                  <p className="font-mono-tabular font-semibold text-white">15 – 30 phút</p>
                  <p className="text-slate-400 mt-0.5">Lấy ngay tại chỗ</p>
                </div>
                <div>
                  <p className="font-mono-tabular font-semibold text-white">Ép gáy + bìa</p>
                  <p className="text-slate-400 mt-0.5">Nhũ vàng ánh kim</p>
                </div>
                <div>
                  <p className="font-mono-tabular font-semibold text-white">Keo nhiệt</p>
                  <p className="text-slate-400 mt-0.5">Gáy vuông bền chắc</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Real Stamping Machine & Finished Gold-Foil Proof Strip */}
        <div className="mt-12 pt-10 border-t border-[#1C3F46] grid grid-cols-1 md:grid-cols-3 gap-5">
          {REAL_GOLD_PHOTOS.map((photo) => (
            <figure
              key={photo.src}
              className="rounded-xl overflow-hidden bg-[#0F2C31] border border-[#1E474E]"
            >
              <MediaFrame
                src={photo.src}
                alt={photo.title}
                fallbackTitle={photo.title}
                className="w-full aspect-[16/10]"
              />
              <figcaption className="px-4 py-3 text-xs font-medium text-slate-200">
                {photo.title}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Claim-to-Proof Adjacency: Local Gò Vấp Customer Stories */}
        <div className="mt-12 pt-10 border-t border-[#1C3F46]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-semibold text-[#E5B85B] mb-1">
                Phản hồi thực tế tại Gò Vấp
              </p>
              <h3 className="font-display text-2xl font-bold text-white">
                Khách hàng sinh viên &amp; văn phòng quanh Lê Đức Thọ tin chọn
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CUSTOMER_STORIES.map((story) => (
              <figure
                key={story.id}
                className="flex flex-col justify-between p-6 rounded-xl bg-[#0F2C31] border border-[#1E474E]"
              >
                <div>
                  <p className="text-xs font-medium text-[#E5B85B] mb-2">
                    {story.serviceUsed}
                  </p>
                  <p className="text-sm font-semibold text-white mb-3 font-mono-tabular">
                    {story.outcome}
                  </p>
                  <blockquote className="text-sm leading-relaxed text-slate-300">
                    “{story.quote}”
                  </blockquote>
                </div>
                <figcaption className="mt-5 pt-4 border-t border-slate-800 text-xs">
                  <p className="font-semibold text-white">{story.name}</p>
                  <p className="text-slate-400 mt-0.5">
                    {story.role} · {story.organization}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
