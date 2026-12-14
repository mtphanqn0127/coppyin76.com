import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { SEO_ARTICLES, type SeoArticle } from '../data/articles';
import { SHOP_INFO, SHOP_SERVICES } from '../data/shop';
import { filterArticles } from '../utils/seo';

type DropdownKey = 'services' | 'news' | 'guides' | null;

interface HeaderProps {
  onSelectService?: (serviceId: string | 'all') => void;
  onSelectArticle?: (article: SeoArticle) => void;
}

export function Header({ onSelectService, onSelectArticle }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileOpenGroup, setMobileOpenGroup] = useState<DropdownKey>(null);
  const navRef = useRef<HTMLElement>(null);

  const newsArticles = useMemo(() => filterArticles(SEO_ARTICLES, { kind: 'news' }), []);
  const guideArticles = useMemo(() => filterArticles(SEO_ARTICLES, { kind: 'guide' }), []);

  useEffect(() => {
    if (!openDropdown) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openDropdown]);

  const toggleDesktopDropdown = (key: Exclude<DropdownKey, null>) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  const toggleMobileGroup = (key: Exclude<DropdownKey, null>) => {
    setMobileOpenGroup((prev) => (prev === key ? null : key));
  };

  const handleChooseService = (serviceId: string | 'all') => {
    setOpenDropdown(null);
    setMobileOpenGroup(null);
    setMobileMenuOpen(false);
    if (onSelectService) {
      onSelectService(serviceId);
      return;
    }
    const targetId = serviceId === 'all' ? 'dich-vu' : `service-${serviceId}`;
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleChooseArticle = (article: SeoArticle) => {
    setOpenDropdown(null);
    setMobileOpenGroup(null);
    setMobileMenuOpen(false);
    if (onSelectArticle) {
      onSelectArticle(article);
      return;
    }
    const sectionId = article.kind === 'news' ? 'tin-tuc' : 'huong-dan-ky-thuat';
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleScrollToSection = (sectionId: string) => {
    setOpenDropdown(null);
    setMobileOpenGroup(null);
    setMobileMenuOpen(false);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F3FBFA]/95 backdrop-blur-sm border-b border-[#C8E6E2]">
      <div className="max-w-[1200px] mx-auto px-3 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-2 sm:gap-4 md:gap-8">
        {/* Zone 1: Brand logo + wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 sm:gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
        >
          <span className="inline-flex items-center justify-center h-8 sm:h-10 px-1.5 sm:px-2 py-1 rounded-lg bg-white border border-[#C8E6E2] shrink-0">
            <img
              src={SHOP_INFO.logoMark}
              alt={`Logo ${SHOP_INFO.name}`}
              className="h-full w-auto object-contain"
            />
          </span>
          <span className="font-display text-[13px] sm:text-lg font-bold tracking-tight text-slate-950">
            {SHOP_INFO.name}
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links with Services, News & Guides dropdowns */}
        <nav
          ref={navRef}
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {/* Dịch vụ Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={openDropdown === 'services'}
              aria-controls="header-services-menu"
              onClick={() => toggleDesktopDropdown('services')}
              className={`inline-flex items-center gap-1.5 py-1 transition-colors duration-150 whitespace-nowrap shrink-0 border-b focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] ${
                openDropdown === 'services'
                  ? 'text-slate-950 border-slate-900'
                  : 'text-slate-600 border-transparent hover:text-slate-950 hover:border-slate-900'
              }`}
            >
              <span>Dịch vụ</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  openDropdown === 'services' ? 'rotate-180 text-slate-950' : 'text-slate-500'
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'services' && (
              <div
                id="header-services-menu"
                role="menu"
                aria-label="Danh sách dịch vụ Ngọc Thảo Printing"
                className="absolute left-0 top-full mt-3 w-[340px] rounded-xl bg-white border border-[#C8E6E2] shadow-lg p-2 z-50"
              >
                <div className="divide-y divide-slate-100">
                  {SHOP_SERVICES.map((service) => (
                    <button
                      key={service.id}
                      type="button"
                      role="menuitem"
                      onClick={() => handleChooseService(service.id)}
                      className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#E9F7F5] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1D4ED8]"
                    >
                      <span className="block text-sm font-semibold text-slate-950">
                        <span className="font-mono-tabular text-slate-400 mr-1.5">
                          {service.index}.
                        </span>
                        {service.title}
                      </span>
                      <span
                        className={`block text-xs mt-0.5 truncate ${
                          service.isGoldHighlight ? 'text-[#9A6700] font-medium' : 'text-slate-500'
                        }`}
                      >
                        {service.specLine}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="mt-1.5 pt-2 border-t border-[#C8E6E2] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleChooseService('all')}
                    className="px-3 py-2 text-xs font-semibold text-[#1D4ED8] hover:bg-[#E9F7F5] rounded-lg transition-colors whitespace-nowrap"
                  >
                    Xem tất cả 6 dịch vụ
                  </button>
                  <a
                    href="#hinh-anh-thuc-te"
                    role="menuitem"
                    onClick={() => setOpenDropdown(null)}
                    className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-slate-950 hover:bg-[#E9F7F5] rounded-lg transition-colors whitespace-nowrap"
                  >
                    Hình ảnh thực tế
                  </a>
                </div>
              </div>
            )}
          </div>

          <a
            href="#bia-ma-vang"
            className="py-1 hover:text-slate-950 transition-colors duration-150 whitespace-nowrap shrink-0 border-b border-transparent hover:border-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
          >
            Bìa mạ vàng
          </a>

          {/* Tin tức Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={openDropdown === 'news'}
              aria-controls="header-news-menu"
              onClick={() => toggleDesktopDropdown('news')}
              className={`inline-flex items-center gap-1.5 py-1 transition-colors duration-150 whitespace-nowrap shrink-0 border-b focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] ${
                openDropdown === 'news'
                  ? 'text-slate-950 border-slate-900'
                  : 'text-slate-600 border-transparent hover:text-slate-950 hover:border-slate-900'
              }`}
            >
              <span>Tin tức</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  openDropdown === 'news' ? 'rotate-180 text-slate-950' : 'text-slate-500'
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'news' && (
              <div
                id="header-news-menu"
                role="menu"
                aria-label="Danh sách bài viết tin tức mới nhất"
                className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[380px] rounded-xl bg-white border border-[#C8E6E2] shadow-lg p-2 z-50"
              >
                <div className="divide-y divide-slate-100">
                  {newsArticles.map((article, idx) => (
                    <button
                      key={article.slug}
                      type="button"
                      role="menuitem"
                      onClick={() => handleChooseArticle(article)}
                      className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#E9F7F5] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1D4ED8]"
                    >
                      <span className="flex items-center gap-2 text-[11px] text-slate-500 mb-1">
                        {idx === 0 && (
                          <span className="new-glow-label" aria-label="Bài mới nhất">
                            NEW
                          </span>
                        )}
                        <span className="font-semibold text-slate-700">{article.topicLabel}</span>
                        <span aria-hidden="true">·</span>
                        <time dateTime={article.publishedAt} className="font-mono-tabular">
                          {article.publishedDisplay}
                        </time>
                      </span>
                      <span className="block text-sm font-semibold text-slate-950 leading-snug line-clamp-2">
                        {article.title}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="mt-1.5 pt-2 border-t border-[#C8E6E2] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleScrollToSection('tin-tuc')}
                    className="px-3 py-2 text-xs font-semibold text-[#1D4ED8] hover:bg-[#E9F7F5] rounded-lg transition-colors whitespace-nowrap"
                  >
                    Xem tất cả {newsArticles.length} bài tin tức
                  </button>
                  <span className="px-2 text-[11px] text-slate-400">Mới nhất lên đầu</span>
                </div>
              </div>
            )}
          </div>

          {/* Hướng dẫn kỹ thuật Dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={openDropdown === 'guides'}
              aria-controls="header-guides-menu"
              onClick={() => toggleDesktopDropdown('guides')}
              className={`inline-flex items-center gap-1.5 py-1 transition-colors duration-150 whitespace-nowrap shrink-0 border-b focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] ${
                openDropdown === 'guides'
                  ? 'text-slate-950 border-slate-900'
                  : 'text-slate-600 border-transparent hover:text-slate-950 hover:border-slate-900'
              }`}
            >
              <span>Hướng dẫn</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  openDropdown === 'guides' ? 'rotate-180 text-slate-950' : 'text-slate-500'
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'guides' && (
              <div
                id="header-guides-menu"
                role="menu"
                aria-label="Danh sách bài hướng dẫn kỹ thuật mới nhất"
                className="absolute right-0 top-full mt-3 w-[380px] rounded-xl bg-white border border-[#C8E6E2] shadow-lg p-2 z-50"
              >
                <div className="divide-y divide-slate-100">
                  {guideArticles.map((guide, idx) => (
                    <button
                      key={guide.slug}
                      type="button"
                      role="menuitem"
                      onClick={() => handleChooseArticle(guide)}
                      className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#E9F7F5] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1D4ED8]"
                    >
                      <span className="flex items-center gap-2 text-[11px] text-slate-500 mb-1">
                        {idx === 0 && (
                          <span className="new-glow-label" aria-label="Hướng dẫn mới nhất">
                            NEW
                          </span>
                        )}
                        <span className="font-semibold text-slate-700">{guide.topicLabel}</span>
                        <span aria-hidden="true">·</span>
                        <time dateTime={guide.publishedAt} className="font-mono-tabular">
                          {guide.publishedDisplay}
                        </time>
                        <span aria-hidden="true">·</span>
                        <span>{guide.howToSteps?.length ?? 3} bước</span>
                      </span>
                      <span className="block text-sm font-semibold text-slate-950 leading-snug line-clamp-2">
                        {guide.title}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="mt-1.5 pt-2 border-t border-[#C8E6E2] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleScrollToSection('huong-dan-ky-thuat')}
                    className="px-3 py-2 text-xs font-semibold text-[#1D4ED8] hover:bg-[#E9F7F5] rounded-lg transition-colors whitespace-nowrap"
                  >
                    Xem tất cả {guideArticles.length} hướng dẫn
                  </button>
                  <span className="px-2 text-[11px] text-slate-400">Mới nhất lên đầu</span>
                </div>
              </div>
            )}
          </div>

          <a
            href="#lien-he"
            className="py-1 hover:text-slate-950 transition-colors duration-150 whitespace-nowrap shrink-0 border-b border-transparent hover:border-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
          >
            Liên hệ
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <a
            href={SHOP_INFO.telHref}
            className="inline-flex items-center gap-1 sm:gap-2 px-2.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
            <span className="font-mono-tabular">{SHOP_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#C8E6E2] bg-white text-slate-700 hover:bg-[#E9F7F5] transition-colors shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Menu di động"
          className="md:hidden bg-[#F3FBFA] border-t border-[#C8E6E2] px-4 py-3 space-y-1 max-h-[80vh] overflow-y-auto"
        >
          {/* Mobile Dịch vụ */}
          <div>
            <button
              type="button"
              aria-expanded={mobileOpenGroup === 'services'}
              onClick={() => toggleMobileGroup('services')}
              className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-slate-900 hover:bg-[#E9F7F5] rounded-md"
            >
              <span>Dịch vụ</span>
              <ChevronDown
                className={`w-4 h-4 text-slate-500 transition-transform duration-150 ${
                  mobileOpenGroup === 'services' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {mobileOpenGroup === 'services' && (
              <div className="mt-1 ml-3 pl-3 border-l border-[#C8E6E2] space-y-0.5">
                {SHOP_SERVICES.map((service) => (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => handleChooseService(service.id)}
                    className="w-full text-left px-2.5 py-2 text-xs font-medium text-slate-700 hover:text-slate-950 hover:bg-[#E9F7F5] rounded-md"
                  >
                    <span className="font-mono-tabular text-slate-400 mr-1.5">{service.index}.</span>
                    {service.title}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => handleChooseService('all')}
                  className="w-full text-left px-2.5 py-2 text-xs font-semibold text-[#1D4ED8] hover:bg-[#E9F7F5] rounded-md"
                >
                  Xem tất cả 6 dịch vụ
                </button>
              </div>
            )}
          </div>

          <a
            href="#bia-ma-vang"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 text-sm font-medium text-slate-700 hover:text-slate-950 hover:bg-[#E9F7F5] rounded-md"
          >
            Bìa mạ vàng
          </a>

          {/* Mobile Tin tức */}
          <div>
            <button
              type="button"
              aria-expanded={mobileOpenGroup === 'news'}
              onClick={() => toggleMobileGroup('news')}
              className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-slate-900 hover:bg-[#E9F7F5] rounded-md"
            >
              <span>Tin tức</span>
              <ChevronDown
                className={`w-4 h-4 text-slate-500 transition-transform duration-150 ${
                  mobileOpenGroup === 'news' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {mobileOpenGroup === 'news' && (
              <div className="mt-1 ml-3 pl-3 border-l border-[#C8E6E2] space-y-0.5">
                {newsArticles.map((article, idx) => (
                  <button
                    key={article.slug}
                    type="button"
                    onClick={() => handleChooseArticle(article)}
                    className="w-full text-left px-2.5 py-2 text-xs font-medium text-slate-700 hover:text-slate-950 hover:bg-[#E9F7F5] rounded-md"
                  >
                    {idx === 0 && <span className="new-glow-label mr-1.5">NEW</span>}
                    <span>{article.title}</span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => handleScrollToSection('tin-tuc')}
                  className="w-full text-left px-2.5 py-2 text-xs font-semibold text-[#1D4ED8] hover:bg-[#E9F7F5] rounded-md"
                >
                  Xem tất cả tin tức
                </button>
              </div>
            )}
          </div>

          {/* Mobile Hướng dẫn */}
          <div>
            <button
              type="button"
              aria-expanded={mobileOpenGroup === 'guides'}
              onClick={() => toggleMobileGroup('guides')}
              className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-slate-900 hover:bg-[#E9F7F5] rounded-md"
            >
              <span>Hướng dẫn</span>
              <ChevronDown
                className={`w-4 h-4 text-slate-500 transition-transform duration-150 ${
                  mobileOpenGroup === 'guides' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {mobileOpenGroup === 'guides' && (
              <div className="mt-1 ml-3 pl-3 border-l border-[#C8E6E2] space-y-0.5">
                {guideArticles.map((guide, idx) => (
                  <button
                    key={guide.slug}
                    type="button"
                    onClick={() => handleChooseArticle(guide)}
                    className="w-full text-left px-2.5 py-2 text-xs font-medium text-slate-700 hover:text-slate-950 hover:bg-[#E9F7F5] rounded-md"
                  >
                    {idx === 0 && <span className="new-glow-label mr-1.5">NEW</span>}
                    <span>{guide.title}</span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => handleScrollToSection('huong-dan-ky-thuat')}
                  className="w-full text-left px-2.5 py-2 text-xs font-semibold text-[#1D4ED8] hover:bg-[#E9F7F5] rounded-md"
                >
                  Xem tất cả hướng dẫn
                </button>
              </div>
            )}
          </div>

          <a
            href="#lien-he"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 text-sm font-medium text-slate-700 hover:text-slate-950 hover:bg-[#E9F7F5] rounded-md"
          >
            Liên hệ
          </a>
        </nav>
      )}
    </header>
  );
}

