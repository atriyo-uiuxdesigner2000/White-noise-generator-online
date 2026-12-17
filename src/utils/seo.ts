import { PseoMixPage } from '../data/pseoMixes';

const DEFAULT_SEO = {
  title: 'CalmDrift – Procedural Ambient Sound & White Noise Mixer',
  description:
    'Mix brown noise, pink noise, gentle rain, ocean waves, and cozy fireplace sounds generated live in your browser. Zero downloads, sleep timer, and night mode.',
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

export function applyRouteSeoMetadata(activePseoMix: PseoMixPage | null): void {
  const title = activePseoMix ? activePseoMix.seoTitle : DEFAULT_SEO.title;
  const description = activePseoMix ? activePseoMix.metaDescription : DEFAULT_SEO.description;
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
    const schema = activePseoMix
      ? {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: `${activePseoMix.h1} – CalmDrift`,
          applicationCategory: 'HealthApplication',
          operatingSystem: 'All',
          url: canonicalUrl,
          description: activePseoMix.metaDescription,
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        }
      : {
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'CalmDrift',
          applicationCategory: 'HealthApplication',
          operatingSystem: 'All',
          url: canonicalUrl,
          description: DEFAULT_SEO.description,
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        };
    jsonLdEl.textContent = JSON.stringify(schema);
  }
}
