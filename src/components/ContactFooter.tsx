import { ArrowUpRight, Clock, MapPin, Phone } from 'lucide-react';
import { SHOP_INFO } from '../data/shop';
import { MessengerIcon, ZaloIcon } from './BrandIcons';

interface ContactFooterProps {
  onOpenZalo: () => void;
}

export function ContactFooter({ onOpenZalo }: ContactFooterProps) {
  return (
    <>
      <section id="lien-he" className="scroll-mt-16 py-16 lg:py-20 bg-[#E9F7F5] border-b border-[#C8E6E2]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <div>
                <p className="text-sm font-semibold text-[#1D4ED8] mb-2">
                  Liên hệ trực tiếp &amp; Ghé cửa hàng
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
                  Gửi file in ngay hoặc ghé {SHOP_INFO.shortAddress}.
                </h2>
              </div>

              <div className="space-y-3.5 pt-2 text-sm sm:text-base text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-slate-500 mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-slate-950">Địa chỉ cửa hàng</p>
                    <p className="text-slate-600">{SHOP_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-slate-500 mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-slate-950">Hotline &amp; Zalo tiếp nhận file</p>
                    <a
                      href={SHOP_INFO.telHref}
                      className="font-mono-tabular font-semibold text-[#1D4ED8] hover:underline"
                    >
                      {SHOP_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-slate-500 mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-slate-950">Giờ phục vụ</p>
                    <p className="text-slate-600">{SHOP_INFO.hours}</p>
                  </div>
                </div>
              </div>

              {/* Official Company Nameplate Banner */}
              <div className="pt-2">
                <div className="rounded-xl bg-white border border-[#C8E6E2] p-2.5 overflow-hidden">
                  <img
                    src={SHOP_INFO.companyBanner}
                    alt="Bảng thông tin chính thức Công ty TNHH Copy - In 76 Việt Nam"
                    className="w-full h-auto rounded-lg object-contain"
                  />
                </div>
              </div>
            </div>

            {/* Direct Contact Channels Block */}
            <div className="lg:col-span-6 rounded-xl bg-white border border-[#C8E6E2] p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-bold text-[#1D4ED8] uppercase tracking-wide mb-1">
                  {SHOP_INFO.priceLabel}
                </p>
                <h3 className="font-display text-xl font-bold text-slate-950">
                  Kết nối nhanh với Ngọc Thảo Printing
                </h3>
                <p className="text-sm text-slate-600 mt-1.5">
                  Chọn kênh thuận tiện nhất để gửi file PDF/CAD, nhận báo giá trực tiếp theo đơn
                  hàng hoặc đặt lịch nạp mực máy in.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <a
                  href={SHOP_INFO.telHref}
                  className="flex flex-col items-start justify-between p-4 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <Phone className="w-5 h-5 mb-4" aria-hidden="true" />
                  <div>
                    <span className="block text-sm font-semibold whitespace-nowrap">Gọi điện ngay</span>
                    <span className="block text-xs text-blue-100 font-mono-tabular mt-0.5">
                      {SHOP_INFO.phoneDisplay}
                    </span>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={onOpenZalo}
                  className="flex flex-col items-start justify-between p-4 rounded-lg bg-white border border-slate-200 hover:border-[#0068FF] text-slate-950 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <ZaloIcon className="w-5 h-5 text-[#0068FF] mb-4" />
                  <div>
                    <span className="block text-sm font-semibold whitespace-nowrap">Nhắn Zalo</span>
                    <span className="block text-xs text-slate-500 mt-0.5">Quét QR &amp; gửi file</span>
                  </div>
                </button>

                <a
                  href={SHOP_INFO.messengerHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-start justify-between p-4 rounded-lg bg-white border border-slate-200 hover:border-[#0084FF] text-slate-950 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <MessengerIcon className="w-5 h-5 text-[#0084FF] mb-4" />
                  <div>
                    <span className="block text-sm font-semibold whitespace-nowrap">
                      Nhắn Messenger
                    </span>
                    <span className="block text-xs text-slate-500 mt-0.5">Tư vấn trực tuyến</span>
                  </div>
                </a>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-sm">
                <span className="text-slate-600">Mặt tiền đường Lê Đức Thọ, dễ tìm, có chỗ để xe</span>
                <a
                  href={SHOP_INFO.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8] hover:text-[#1E40AF] whitespace-nowrap shrink-0"
                >
                  <span>Mở bản đồ chỉ đường</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="bg-[#F3FBFA] pb-20 md:pb-10 pt-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#C8E6E2]">
            <div className="flex items-center gap-3.5">
              <span className="inline-flex items-center justify-center h-11 px-2.5 py-1.5 rounded-lg bg-white border border-[#C8E6E2] shrink-0">
                <img
                  src={SHOP_INFO.logoMark}
                  alt={`Logo ${SHOP_INFO.name}`}
                  className="h-full w-auto object-contain"
                />
              </span>
              <div>
                <p className="font-display text-base font-bold text-slate-950">{SHOP_INFO.name}</p>
                <p className="text-sm text-slate-600 mt-0.5">
                  {SHOP_INFO.address} · Điện thoại:{' '}
                  <a href={SHOP_INFO.telHref} className="font-mono-tabular hover:text-slate-950">
                    {SHOP_INFO.phoneDisplay}
                  </a>
                </p>
              </div>
            </div>

            <nav aria-label="Điều hướng chân trang" className="flex flex-wrap items-center gap-6 text-sm text-slate-600">
              <a href="#dich-vu" className="hover:text-slate-950 whitespace-nowrap">
                Dịch vụ
              </a>
              <a href="#bia-ma-vang" className="hover:text-slate-950 whitespace-nowrap">
                Bìa mạ vàng
              </a>
              <a href="#hinh-anh-thuc-te" className="hover:text-slate-950 whitespace-nowrap">
                Hình ảnh thực tế
              </a>
              <a href="#tin-tuc" className="hover:text-slate-950 whitespace-nowrap">
                Tin tức
              </a>
              <a href="#huong-dan-ky-thuat" className="hover:text-slate-950 whitespace-nowrap">
                Hướng dẫn kỹ thuật
              </a>
              <a href="#lien-he" className="hover:text-slate-950 whitespace-nowrap">
                Liên hệ
              </a>
            </nav>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
            <p>© 2026 {SHOP_INFO.name}. Photocopy, In Ấn A4–A0, Bìa Mạ Vàng &amp; Dịch Vụ Máy In.</p>
            <p>Phục vụ trực tiếp tại {SHOP_INFO.address}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
