import type { ArticleKind, LocalFaqItem, SeoArticle } from '../data/articles';
import { SHOP_INFO, SHOP_SERVICES } from '../data/shop';

export function buildLocalBusinessJsonLd(baseUrl: string) {
  const cleanOrigin = baseUrl.replace(/\/$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${cleanOrigin}/#localbusiness`,
    name: SHOP_INFO.name,
    description:
      'Photocopy, in màu/đen, scan khổ giấy A4–A0, in hóa đơn 1 liên & nhiều liên, làm bìa mạ vàng lấy ngay, nạp mực và sửa chữa máy in tại 144 Lê Đức Thọ, P. AN NHƠN, TP.HCM.',
    url: cleanOrigin || '/',
    telephone: SHOP_INFO.phoneRaw,
    image: `${cleanOrigin}${SHOP_INFO.heroImage}`,
    priceRange: '₫₫',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '144 Lê Đức Thọ, P. AN NHƠN',
      addressLocality: 'TP.HCM',
      addressRegion: 'TP. Hồ Chí Minh',
      addressCountry: 'VN',
    },
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Quận Gò Vấp, TP. Hồ Chí Minh' },
      { '@type': 'City', name: 'TP. Hồ Chí Minh' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '07:30',
        closes: '21:00',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Dịch vụ in ấn & máy in Ngọc Thảo Printing',
      itemListElement: SHOP_SERVICES.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.summary,
        },
      })),
    },
  };
}

export function buildFaqJsonLd(faqs: LocalFaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildArticleJsonLd(article: SeoArticle, pageUrl: string) {
  const baseSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': article.kind === 'guide' && article.howToSteps?.length ? 'HowTo' : 'Article',
    headline: article.title,
    name: article.title,
    description: article.seoDescription,
    datePublished: article.publishedAt,
    inLanguage: 'vi-VN',
    keywords: article.keywords.join(', '),
    author: {
      '@type': 'Organization',
      name: SHOP_INFO.name,
    },
    publisher: {
      '@type': 'Organization',
      name: SHOP_INFO.name,
    },
    mainEntityOfPage: pageUrl,
  };

  if (article.kind === 'guide' && article.howToSteps?.length) {
    baseSchema.step = article.howToSteps.map((step, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: step.name,
      text: step.text,
    }));
  }

  return baseSchema;
}

export function normalizeVietnamese(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

export function sortArticlesByNewest(articles: SeoArticle[]): SeoArticle[] {
  return [...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function filterArticles(
  articles: SeoArticle[],
  options: { kind?: ArticleKind | 'all'; query?: string }
): SeoArticle[] {
  const { kind = 'all', query = '' } = options;
  const normalizedQuery = normalizeVietnamese(query);

  const matched = articles.filter((article) => {
    if (kind !== 'all' && article.kind !== kind) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const haystack = normalizeVietnamese(
      [article.title, article.excerpt, article.topicLabel, ...article.keywords].join(' ')
    );
    return haystack.includes(normalizedQuery);
  });

  return sortArticlesByNewest(matched);
}

export function parseArticleSlugFromHash(hash: string): string | null {
  const match = /^#bai-viet\/([a-z0-9-]+)$/i.exec(hash.trim());
  return match ? match[1] : null;
}
