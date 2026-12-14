import { useState } from 'react';
import { ArrowRight, BookOpen, ChevronDown, Search, Wrench, X } from 'lucide-react';
import { LOCAL_FAQS, SEO_ARTICLES, type SeoArticle } from '../data/articles';
import { filterArticles } from '../utils/seo';
import { MediaFrame } from './MediaFrame';

interface NewsAndGuidesSectionProps {
  onOpenArticle: (article: SeoArticle) => void;
}

export function NewsAndGuidesSection({ onOpenArticle }: NewsAndGuidesSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string>(LOCAL_FAQS[0].id);

  const newsArticles = filterArticles(SEO_ARTICLES, { kind: 'news', query: searchQuery });
  const guideArticles = filterArticles(SEO_ARTICLES, { kind: 'guide', query: searchQuery });
  const totalMatches = newsArticles.length + guideArticles.length;

  return (
    <>
      {/* Mục Tin Tức (Local News & Promotions SEO) */}
      <section id="tin-tuc" className="scroll-mt-16 py-16 lg:py-24 bg-[#E9F7F5] border-b border-[#C8E6E2]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#1D4ED8] mb-2">
                Tin tức &amp; Kiến thức in ấn tại Gò Vấp
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
                Tin tức dịch vụ &amp; kinh nghiệm in ấn tiết kiệm.
              </h2>
            </div>

            {/* Search across News & Technical Guides */}
            <div className="w-full lg:w-[360px]">
              <label htmlFor="seo-article-search" className="sr-only">
                Tìm bài viết tin tức và hướng dẫn kỹ thuật
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="seo-article-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm bài: AutoCAD, bìa mạ vàng, kẹt giấy..."
                  className="w-full pl-10 pr-9 py-2.5 text-sm text-slate-950 bg-white border border-[#C8E6E2] rounded-lg placeholder-slate-400 focus:outline-none focus:border-[#1D4ED8]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Xóa từ khóa tìm kiếm"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {searchQuery.trim() && (
            <div className="mb-6 flex items-center justify-between gap-4 text-sm text-slate-600">
              <p>
                Tìm thấy <strong className="font-mono-tabular text-slate-950">{totalMatches}</strong>{' '}
                bài viết phù hợp với “{searchQuery.trim()}”.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-semibold text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0"
              >
                Xem lại tất cả bài viết
              </button>
            </div>
          )}

          {newsArticles.length === 0 ? (
            <div className="rounded-xl bg-white border border-[#C8E6E2] p-8 text-center">
              <p className="text-sm text-slate-600">
                Không có bài tin tức nào khớp từ khóa “{searchQuery.trim()}”. Hãy xem mục Hướng dẫn
                kỹ thuật bên dưới hoặc xóa từ khóa tìm kiếm.
              </p>
            </div>
          ) : (
            <div data-testid="news-grid" className="space-y-6">
              {newsArticles.length >= 4 && (() => {
                const featured = newsArticles[0];
                return (
                  <article
                    key={featured.slug}
                    className="grid grid-cols-1 lg:grid-cols-12 rounded-xl bg-white border border-[#C8E6E2] overflow-hidden hover:border-[#94D2C8] transition-colors duration-150"
                  >
                    {featured.image && (
                      <div className="lg:col-span-5">
                        <MediaFrame
                          src={featured.image}
                          alt={featured.imageAlt || featured.title}
                          fallbackTitle={featured.title}
                          className="w-full h-full min-h-[220px] aspect-[16/10] lg:aspect-auto border-b lg:border-b-0 lg:border-r border-slate-100"
                        />
                      </div>
                    )}
                    <div className={`${featured.image ? 'lg:col-span-7' : 'lg:col-span-12'} p-6 sm:p-8 flex flex-col justify-between`}>
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 mb-3">
                          <span className="new-glow-label" aria-label="Bài mới nhất">
                            NEW
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#1D4ED8]">Bài viết mới nhất</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-slate-700">{featured.topicLabel}</span>
                          <span aria-hidden="true">·</span>
                          <time dateTime={featured.publishedAt} className="font-mono-tabular">
                            {featured.publishedDisplay}
                          </time>
                          <span aria-hidden="true">·</span>
                          <span>{featured.readTimeMinutes} phút đọc</span>
                        </div>

                        <h3 className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-slate-950 leading-snug mb-3 text-balance">
                          {featured.title}
                        </h3>

                        <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 mb-5">
                          {featured.excerpt}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => onOpenArticle(featured)}
                          aria-label={`Đọc bài viết: ${featured.title}`}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                        >
                          <span>Đọc toàn bộ bài viết</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <span className="text-xs text-slate-500">
                          {featured.sections.length} chuyên mục chi tiết
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })()}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {(newsArticles.length >= 4 ? newsArticles.slice(1) : newsArticles).map((article) => (
                  <article
                    key={article.slug}
                    className="flex flex-col justify-between rounded-xl bg-white border border-[#C8E6E2] overflow-hidden hover:border-[#94D2C8] transition-colors duration-150"
                  >
                    <div>
                      {article.image ? (
                        <MediaFrame
                          src={article.image}
                          alt={article.imageAlt || article.title}
                          fallbackTitle={article.title}
                          className="w-full aspect-[16/10] border-b border-slate-100"
                        />
                      ) : (
                        <div className="px-6 pt-6 pb-2 flex items-center gap-2 text-xs font-medium text-slate-500">
                          <BookOpen className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                          <span>Tư vấn ấn phẩm kinh doanh</span>
                        </div>
                      )}

                      <div className="p-6">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 mb-2.5">
                          <span className="font-semibold text-slate-700">{article.topicLabel}</span>
                          <span aria-hidden="true">·</span>
                          <time dateTime={article.publishedAt} className="font-mono-tabular">
                            {article.publishedDisplay}
                          </time>
                          <span aria-hidden="true">·</span>
                          <span>{article.readTimeMinutes} phút đọc</span>
                        </div>

                        <h3 className="font-display text-lg font-bold tracking-tight text-slate-950 leading-snug mb-2.5">
                          {article.title}
                        </h3>

                        <p className="text-sm leading-relaxed text-slate-600">
                          {article.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 py-4 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => onOpenArticle(article)}
                        aria-label={`Đọc bài viết: ${article.title}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E40AF] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                      >
                        <span>Đọc chi tiết</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Mục Hướng Dẫn Kỹ Thuật (How-To Technical SEO Guides + Local FAQ) */}
      <section
        id="huong-dan-ky-thuat"
        className="scroll-mt-16 py-16 lg:py-24 bg-[#F3FBFA] border-b border-[#C8E6E2]"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-[#1D4ED8] mb-2">
              Hướng dẫn kỹ thuật thực chiến
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
              Chuẩn hóa file in A0–A4, căn lề luận văn &amp; tự xử lý lỗi máy in.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Tổng hợp quy trình kỹ thuật do đội ngũ Ngọc Thảo Printing biên soạn giúp file in ra
              đúng tỷ lệ, đúng nét và hạn chế tối đa lỗi kẹt giấy tại văn phòng.
            </p>
          </div>

          {guideArticles.length === 0 ? (
            <div className="rounded-xl bg-white border border-[#C8E6E2] p-8 text-center">
              <p className="text-sm text-slate-600">
                Không tìm thấy hướng dẫn kỹ thuật phù hợp với “{searchQuery.trim()}”.
              </p>
            </div>
          ) : (
            <div data-testid="guides-list" className="space-y-4">
              {guideArticles.map((guide, index) => (
                <article
                  key={guide.slug}
                  className="rounded-xl bg-white border border-[#C8E6E2] p-6 sm:p-7 hover:border-[#94D2C8] transition-colors duration-150"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-8">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 mb-2">
                        {index === 0 && !searchQuery.trim() && (
                          <>
                            <span className="new-glow-label" aria-label="Hướng dẫn mới nhất">
                              NEW
                            </span>
                            <span aria-hidden="true">·</span>
                          </>
                        )}
                        <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                          <Wrench className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
                          <span>{guide.topicLabel}</span>
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          <span className="font-mono-tabular font-semibold text-slate-700">
                            {guide.howToSteps?.length ?? 3}
                          </span>{' '}
                          bước thực hiện
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{guide.readTimeMinutes} phút đọc</span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-950 mb-2.5">
                        <span className="font-mono-tabular text-slate-400 font-semibold mr-1.5">
                          0{index + 1}.
                        </span>
                        {guide.title}
                      </h3>

                      <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600">
                        {guide.excerpt}
                      </p>
                    </div>

                    <div className="lg:col-span-4 lg:border-l lg:border-[#C8E6E2] lg:pl-6 flex flex-col justify-between h-full space-y-4">
                      {guide.howToSteps && (
                        <ol className="space-y-1.5 text-xs text-slate-600">
                          {guide.howToSteps.slice(0, 3).map((step, stepIdx) => (
                            <li key={step.name} className="flex items-start gap-2">
                              <span className="font-mono-tabular font-semibold text-slate-400 shrink-0">
                                {stepIdx + 1}.
                              </span>
                              <span>{step.name}</span>
                            </li>
                          ))}
                        </ol>
                      )}

                      <div>
                        <button
                          type="button"
                          onClick={() => onOpenArticle(guide)}
                          aria-label={`Xem hướng dẫn: ${guide.title}`}
                          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#1D4ED8] bg-[#E9F7F5] hover:bg-[#D6EFEA] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                        >
                          <span>Xem hướng dẫn từng bước</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Local SEO FAQ Accordion */}
          <div id="cau-hoi-thuong-gap" className="mt-14 pt-12 border-t border-[#C8E6E2] scroll-mt-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4">
                <p className="text-sm font-semibold text-[#1D4ED8] mb-2">
                  Câu hỏi thường gặp
                </p>
                <h3 className="font-display text-2xl font-bold tracking-tight text-slate-950 text-balance">
                  Giải đáp nhanh cho khách in tại Gò Vấp.
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Thông tin trực tiếp về thời gian lấy ngay, gửi file từ xa qua Zalo và hỗ trợ kỹ
                  thuật máy in quanh đường Lê Đức Thọ.
                </p>
              </div>

              <div className="lg:col-span-8 divide-y divide-[#C8E6E2] rounded-xl bg-white border border-[#C8E6E2]">
                {LOCAL_FAQS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${faq.id}`}
                        onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                        className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left text-sm sm:text-base font-semibold text-slate-950 hover:bg-[#F3FBFA] transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1D4ED8]"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                            isOpen ? 'rotate-180 text-[#1D4ED8]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div
                          id={`faq-panel-${faq.id}`}
                          className="px-5 sm:px-6 pb-5 text-sm leading-relaxed text-slate-600"
                        >
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
