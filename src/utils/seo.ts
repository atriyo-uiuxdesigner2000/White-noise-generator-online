import { GENERAL_FAQS, SeoFaqItem, SeoPresetPage } from '../data/seoPresets';

const DEFAULT_SEO = {
  title: 'Free White Noise & Rain Sound Mixer Online',
  description:
    'Blend rain, thunder, brown noise, pink noise, and cozy nature sounds live in your browser for sleep, focus, and studying. Free, offline-ready, with a gentle sleep timer.',
};

function upsertMetaTag(attribute: 'name' | 'property', key: string, content: string): void {
  let tag = document.querySelector(`meta[${attribute}="${key}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(url: string): void {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function buildFaqSchema(faqs: SeoFaqItem[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function applyRouteSeoMetadata(activePreset: SeoPresetPage | null): void {
  const title = activePreset ? activePreset.seoTitle : DEFAULT_SEO.title;
  const description = activePreset ? activePreset.metaDescription : DEFAULT_SEO.description;
  const canonicalUrl = `${window.location.origin}${window.location.pathname}`;

  document.title = title;
  upsertMetaTag('name', 'description', description);
  upsertMetaTag('property', 'og:title', title);
  upsertMetaTag('property', 'og:description', description);
  upsertMetaTag('property', 'og:url', canonicalUrl);
  upsertMetaTag('name', 'twitter:title', title);
  upsertMetaTag('name', 'twitter:description', description);
  upsertCanonical(canonicalUrl);

  const jsonLdEl = document.getElementById('calmdrift-jsonld');
  if (jsonLdEl) {
    const appSchema = {
      '@type': 'WebApplication',
      name: activePreset ? activePreset.h1 : 'White Noise & Rain Sound Mixer',
      applicationCategory: 'HealthApplication',
      operatingSystem: 'All',
      url: canonicalUrl,
      description,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    };

    const faqSchema = buildFaqSchema(activePreset ? activePreset.faqs : GENERAL_FAQS);

    jsonLdEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [appSchema, faqSchema],
    });
  }
}
