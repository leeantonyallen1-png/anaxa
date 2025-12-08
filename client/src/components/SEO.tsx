// Check if we're in a browser environment
const isBrowser = typeof window !== 'undefined';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
  canonicalUrl?: string;
}

export default function SEO({
  title = 'Anaxa - AI-Powered Project Intelligence for Mining, Construction & Energy',
  description = 'Fresh Australian mining, construction and energy projects with contractors and key contacts mapped for your sales team. Verified project intelligence, refreshed daily.',
  keywords = 'project intelligence, mining projects, construction projects, energy projects, sales intelligence, lead generation, Australian projects, WA mining, procurement intelligence',
  ogImage = '/logo-dragonfly.svg',
  ogType = 'website',
  canonicalUrl,
}: SEOProps) {
  // Skip rendering during SSR - SEO tags are injected by server
  if (!isBrowser) {
    return null;
  }

  // Lazy load Helmet only in browser
  const { Helmet } = require('react-helmet-async');

  const siteUrl = window.location.origin;
  const fullCanonicalUrl = canonicalUrl || window.location.href;
  const fullOgImage = ogImage.startsWith('http') ? ogImage : `${siteUrl}${ogImage}`;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={fullCanonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={fullOgImage} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={fullCanonicalUrl} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={fullOgImage} />

      {/* Canonical URL */}
      {canonicalUrl && <link rel="canonical" href={fullCanonicalUrl} />}

      {/* Structured Data - Organization */}
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Anaxa',
          description: description,
          url: siteUrl,
          logo: fullOgImage,
          sameAs: [],
        })}
      </script>

      {/* Structured Data - WebSite */}
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'Anaxa',
          url: siteUrl,
          description: description,
        })}
      </script>

      {/* Structured Data - SoftwareApplication */}
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: 'Anaxa',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          offers: {
            '@type': 'AggregateOffer',
            priceCurrency: 'USD',
            lowPrice: '9.99',
            highPrice: '799',
          },
          description: description,
        })}
      </script>
    </Helmet>
  );
}
