import test from 'node:test';
import assert from 'node:assert/strict';
import { LOCAL_FAQS, SEO_ARTICLES } from '../data/articles';
import {
  buildArticleJsonLd,
  buildFaqJsonLd,
  buildLocalBusinessJsonLd,
  filterArticles,
  normalizeVietnamese,
  parseArticleSlugFromHash,
  sortArticlesByNewest,
} from './seo';

test('builds complete LocalBusiness JSON-LD with NAP and all 6 services', () => {
  const schema = buildLocalBusinessJsonLd('https://ngocthaoprinting.vn');
  assert.equal(schema['@type'], 'LocalBusiness');
  assert.equal(schema.name, 'Ngọc Thảo Printing');
  assert.equal(schema.telephone, '0979055076');
  assert.equal(schema.address.streetAddress, '144 Lê Đức Thọ, P. AN NHƠN');
  assert.equal(schema.address.addressLocality, 'TP.HCM');
  assert.equal(schema.hasOfferCatalog.itemListElement.length, 6);
});

test('builds FAQPage JSON-LD matching all local FAQs', () => {
  const faqSchema = buildFaqJsonLd(LOCAL_FAQS);
  assert.equal(faqSchema['@type'], 'FAQPage');
  assert.equal(faqSchema.mainEntity.length, LOCAL_FAQS.length);
  assert.ok(faqSchema.mainEntity[0].name.includes('bìa mạ vàng'));
});

test('builds HowTo JSON-LD for technical guides and Article JSON-LD for news', () => {
  const guide = SEO_ARTICLES.find((a) => a.kind === 'guide');
  const news = SEO_ARTICLES.find((a) => a.kind === 'news');
  assert.ok(guide && news);

  const guideSchema = buildArticleJsonLd(guide, `https://ngocthaoprinting.vn/#bai-viet/${guide.slug}`);
  assert.equal(guideSchema['@type'], 'HowTo');
  assert.ok(Array.isArray(guideSchema.step) && guideSchema.step.length >= 3);

  const newsSchema = buildArticleJsonLd(news, `https://ngocthaoprinting.vn/#bai-viet/${news.slug}`);
  assert.equal(newsSchema['@type'], 'Article');
});

test('filters articles by kind and Vietnamese accent-insensitive query', () => {
  const newsOnly = filterArticles(SEO_ARTICLES, { kind: 'news' });
  const guidesOnly = filterArticles(SEO_ARTICLES, { kind: 'guide' });
  assert.equal(newsOnly.length, 4);
  assert.equal(guidesOnly.length, 4);
  assert.equal(newsOnly[0].publishedAt, '2026-12-11');
  assert.equal(guidesOnly[0].publishedAt, '2026-12-11');

  // Verify newest-first sorting even when input array is reversed
  const sortedFromReversed = sortArticlesByNewest([...newsOnly].reverse());
  assert.equal(sortedFromReversed[0].slug, 'dich-vu-scan-ban-ve-a0-a4-so-hoa-ho-so-lay-ngay-go-vap');

  // Search without diacritics ("bia ma vang") should match Vietnamese articles
  const goldMatches = filterArticles(SEO_ARTICLES, { query: 'bia ma vang' });
  assert.ok(goldMatches.length >= 2);
  assert.equal(normalizeVietnamese('Đóng Bìa Mạ Vàng'), 'dong bia ma vang');

  // Search for new Scan A0-A4 news article
  const scanMatches = filterArticles(SEO_ARTICLES, { kind: 'news', query: 'so hoa ho so' });
  assert.equal(scanMatches.length, 1);
  assert.equal(scanMatches[0].slug, 'dich-vu-scan-ban-ve-a0-a4-so-hoa-ho-so-lay-ngay-go-vap');

  // Search for new CMYK technical guide
  const cmykMatches = filterArticles(SEO_ARTICLES, { kind: 'guide', query: 'cmyk' });
  assert.equal(cmykMatches.length, 1);
  assert.equal(cmykMatches[0].slug, 'huong-dan-chuan-file-in-mau-cmyk-300dpi-khong-lech-mau');

  // Search for AutoCAD technical guide
  const cadMatches = filterArticles(SEO_ARTICLES, { kind: 'guide', query: 'autocad' });
  assert.equal(cadMatches.length, 1);
  assert.equal(cadMatches[0].slug, 'cach-xuat-file-autocad-pdf-in-a0-a1-dung-ty-le');
});

test('parses shareable article slug from URL hash cleanly', () => {
  assert.equal(
    parseArticleSlugFromHash('#bai-viet/bang-gia-photocopy-in-ban-ve-a0-a4-go-vap'),
    'bang-gia-photocopy-in-ban-ve-a0-a4-go-vap'
  );
  assert.equal(parseArticleSlugFromHash('#dich-vu'), null);
  assert.equal(parseArticleSlugFromHash(''), null);
});
