import { useEffect, useState } from 'react';
import { ArticleReaderModal } from './components/ArticleReaderModal';
import { ContactFooter } from './components/ContactFooter';
import { EventBanner } from './components/EventBanner';
import { GoldFoilSpotlight } from './components/GoldFoilSpotlight';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { NewsAndGuidesSection } from './components/NewsAndGuidesSection';
import { QuickContactDock } from './components/QuickContactDock';
import { RealGallerySection } from './components/RealGallerySection';
import { ServicesSection } from './components/ServicesSection';
import { ZaloQrModal } from './components/ZaloQrModal';
import { SEO_ARTICLES, type SeoArticle } from './data/articles';
import type { ServiceCategory } from './data/shop';
import { buildArticleJsonLd, parseArticleSlugFromHash } from './utils/seo';

const DEFAULT_SEO_TITLE = 'Ngọc Thảo Printing – Photocopy A4–A0 & Bìa Mạ Vàng Gò Vấp';
const DEFAULT_SEO_DESCRIPTION =
  'Ngọc Thảo Printing 144 Lê Đức Thọ, P. AN NHƠN, TP.HCM: Photocopy, in màu/đen, scan A4–A0, in hóa đơn, làm bìa mạ vàng lấy ngay, nạp mực máy in. Gọi ngay 0979 055 076.';

function upsertHeadMeta(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [highlightedServiceId, setHighlightedServiceId] = useState<string | null>(null);
  const [isZaloQrOpen, setIsZaloQrOpen] = useState(false);
  const [activeArticle, setActiveArticle] = useState<SeoArticle | null>(() => {
    if (typeof window === 'undefined') return null;
    const slug = parseArticleSlugFromHash(window.location.hash);
    return slug ? SEO_ARTICLES.find((a) => a.slug === slug) ?? null : null;
  });

  // Sync canonical URL & dynamic Article/HowTo SEO metadata when reading an article
  useEffect(() => {
    const baseUrl = window.location.origin + window.location.pathname;
    const canonicalUrl = activeArticle ? `${baseUrl}#bai-viet/${activeArticle.slug}` : baseUrl;

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
    upsertHeadMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

    const nextTitle = activeArticle
      ? `${activeArticle.title} | Ngọc Thảo Printing`
      : DEFAULT_SEO_TITLE;
    const nextDescription = activeArticle ? activeArticle.seoDescription : DEFAULT_SEO_DESCRIPTION;

    document.title = nextTitle;
    upsertHeadMeta('meta[name="description"]', 'name', 'description', nextDescription);
    upsertHeadMeta('meta[property="og:title"]', 'property', 'og:title', nextTitle);
    upsertHeadMeta('meta[property="og:description"]', 'property', 'og:description', nextDescription);

    const existingScript = document.getElementById('dynamic-article-jsonld');
    if (activeArticle) {
      const script = existingScript ?? document.createElement('script');
      script.id = 'dynamic-article-jsonld';
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify(buildArticleJsonLd(activeArticle, canonicalUrl));
      if (!existingScript) {
        document.head.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [activeArticle]);

  // Listen for browser back/forward navigation across article hashes
  useEffect(() => {
    const handleHashChange = () => {
      const slug = parseArticleSlugFromHash(window.location.hash);
      setActiveArticle(slug ? SEO_ARTICLES.find((a) => a.slug === slug) ?? null : null);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleOpenArticle = (article: SeoArticle) => {
    setActiveArticle(article);
    window.history.replaceState(null, '', `#bai-viet/${article.slug}`);
  };

  const handleCloseArticle = () => {
    setActiveArticle(null);
    if (parseArticleSlugFromHash(window.location.hash)) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  const handleSelectHeaderService = (serviceId: string | 'all') => {
    setActiveCategory('all');
    if (serviceId === 'all') {
      setHighlightedServiceId(null);
      window.requestAnimationFrame(() => {
        document.getElementById('dich-vu')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      return;
    }

    setHighlightedServiceId(serviceId);
    window.requestAnimationFrame(() => {
      document
        .getElementById(`service-${serviceId}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleOpenZalo = () => setIsZaloQrOpen(true);

  return (
    <div className="min-h-screen flex flex-col bg-[#E9F7F5] text-slate-950">
      <Header
        onSelectService={handleSelectHeaderService}
        onSelectArticle={handleOpenArticle}
      />
      <main className="flex-1">
        <EventBanner onOpenZalo={handleOpenZalo} />
        <HeroSection onOpenZalo={handleOpenZalo} />
        <ServicesSection
          activeCategory={activeCategory}
          onCategoryChange={(cat) => {
            setActiveCategory(cat);
            setHighlightedServiceId(null);
          }}
          highlightedServiceId={highlightedServiceId}
          onOpenZalo={handleOpenZalo}
        />
        <GoldFoilSpotlight onOpenZalo={handleOpenZalo} />
        <RealGallerySection onOpenZalo={handleOpenZalo} />
        <NewsAndGuidesSection onOpenArticle={handleOpenArticle} />
        <ContactFooter onOpenZalo={handleOpenZalo} />
      </main>
      <QuickContactDock onOpenZalo={handleOpenZalo} />
      <ArticleReaderModal
        article={activeArticle}
        onClose={handleCloseArticle}
        onOpenZalo={() => {
          handleCloseArticle();
          handleOpenZalo();
        }}
      />
      <ZaloQrModal isOpen={isZaloQrOpen} onClose={() => setIsZaloQrOpen(false)} />
    </div>
  );
}
