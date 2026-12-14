import { useEffect, useState } from 'react';
import { ArrowRight, Check, Copy, Phone, X } from 'lucide-react';
import type { SeoArticle } from '../data/articles';
import { SHOP_INFO } from '../data/shop';
import { ZaloIcon } from './BrandIcons';
import { MediaFrame } from './MediaFrame';

interface ArticleReaderModalProps {
  article: SeoArticle | null;
  onClose: () => void;
  onOpenZalo: () => void;
}

export function ArticleReaderModal({ article, onClose, onOpenZalo }: ArticleReaderModalProps) {
  const [linkCopied, setLinkCopied] = useState(false);

  useEffect(() => {
    if (!article) return;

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
  }, [article, onClose]);

  if (!article) return null;

  const handleCopyArticleLink = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#bai-viet/${article.slug}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      // Fallback safely in restricted clipboard environments
    }
    setLinkCopied(true);
    window.setTimeout(() => setLinkCopied(false), 2200);
  };

  const handleGoToContact = () => {
    onClose();
    window.requestAnimationFrame(() => {
      document.getElementById('lien-he')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-reader-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <article className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-xl bg-white border border-[#C8E6E2] shadow-2xl">
        {/* Sticky modal top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-7 py-4 bg-[#F3FBFA]/95 backdrop-blur-sm border-b border-[#C8E6E2]">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-600">
            <span className="font-semibold text-[#1D4ED8]">
              {article.kind === 'guide' ? 'Hướng dẫn kỹ thuật' : 'Tin tức'}
            </span>
            <span aria-hidden="true">·</span>
            <span>{article.topicLabel}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={article.publishedAt} className="font-mono-tabular">
              {article.publishedDisplay}
            </time>
            <span aria-hidden="true">·</span>
            <span>{article.readTimeMinutes} phút đọc</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng bài viết"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#C8E6E2] bg-white text-slate-700 hover:bg-[#E9F7F5] transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 sm:px-8 py-6 sm:py-8 space-y-6">
          <header className="space-y-3">
            <h2
              id="article-reader-title"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 leading-tight text-balance"
            >
              {article.title}
            </h2>
            <p className="text-base leading-relaxed text-slate-600">{article.excerpt}</p>
          </header>

          {article.image && (
            <MediaFrame
              src={article.image}
              alt={article.imageAlt || article.title}
              fallbackTitle={article.title}
              className="w-full aspect-[16/9] rounded-lg border border-[#C8E6E2]"
            />
          )}

          {article.howToSteps && article.howToSteps.length > 0 && (
            <div className="rounded-xl bg-[#F3FBFA] border border-[#C8E6E2] p-5 sm:p-6">
              <h3 className="font-display text-base font-bold text-slate-950 mb-3.5">
                Tóm tắt các bước thực hiện nhanh
              </h3>
              <ol className="space-y-3 text-sm text-slate-700">
                {article.howToSteps.map((step, idx) => (
                  <li key={step.name} className="flex items-start gap-3">
                    <span className="font-mono-tabular font-bold text-[#1D4ED8] shrink-0">
                      0{idx + 1}.
                    </span>
                    <div>
                      <p className="font-semibold text-slate-950">{step.name}</p>
                      <p className="text-slate-600 mt-0.5 leading-relaxed">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className="space-y-6">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-2.5">
                <h3 className="font-display text-lg sm:text-xl font-bold text-slate-950">
                  {section.heading}
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-slate-700">
                  {section.body}
                </p>
                {section.checklist && (
                  <ul className="pt-1 space-y-2 text-sm text-slate-700">
                    {section.checklist.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1D4ED8] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Clean Unboxed SEO Topic Keywords Line */}
          <div className="pt-4 border-t border-slate-200 text-xs text-slate-500">
            <span className="font-semibold text-slate-700 mr-2">Chủ đề liên quan:</span>
            <span>{article.keywords.join(' · ')}</span>
          </div>

          {/* Direct Action Footer inside Article Reader */}
          <div className="rounded-xl bg-[#E9F7F5] border border-[#C8E6E2] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-slate-950">
                {SHOP_INFO.priceLabel} · Hỗ trợ trực tiếp tại {SHOP_INFO.shortAddress}
              </p>
              <p className="text-xs text-slate-600 mt-0.5">
                Gửi file qua Zalo hoặc gọi {SHOP_INFO.phoneDisplay} để được kiểm tra file và báo giá miễn phí.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleGoToContact}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap"
              >
                <span>{article.relatedServiceCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenZalo}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#0068FF] bg-white border border-[#C8E6E2] hover:border-[#0068FF] rounded-lg transition-colors whitespace-nowrap"
              >
                <ZaloIcon className="w-4 h-4" />
                <span>Zalo</span>
              </button>

              <a
                href={SHOP_INFO.telHref}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-900 bg-white border border-[#C8E6E2] hover:border-slate-400 rounded-lg transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="font-mono-tabular">{SHOP_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 text-xs text-slate-500">
            <button
              type="button"
              onClick={handleCopyArticleLink}
              className="inline-flex items-center gap-1.5 font-semibold text-slate-700 hover:text-[#1D4ED8] transition-colors"
            >
              {linkCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  <span>Đã sao chép liên kết bài viết</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sao chép liên kết chia sẻ</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="font-semibold text-slate-600 hover:text-slate-950"
            >
              Đóng bài viết
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
