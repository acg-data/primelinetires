import { Helmet } from "react-helmet-async";

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

export function SEO({ title, description, canonical, jsonLd }: SEOProps) {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {canonical && <link rel="canonical" href={`https://primelinetiresinc.com${canonical}`} />}
      {jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(Array.isArray(jsonLd) ? jsonLd : jsonLd)}
        </script>
      )}
    </Helmet>
  );
}

const SITE_URL = "https://primelinetiresinc.com";

const organizationSchema = {
  "@type": "Organization",
  name: "Prime Line Tires, Inc.",
  url: SITE_URL,
  logo: `${SITE_URL}/assets/logos/prime-line-tires-logo.webp`,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+1-323-342-5080",
    contactType: "sales",
    areaServed: "US",
    availableLanguage: ["English", "Spanish"],
  },
  sameAs: [
    "https://www.facebook.com/primelinetires",
    "https://www.instagram.com/primelinetires",
  ],
};

const localBusinessBase = {
  "@type": "TireShop",
  name: "Prime Line Tires, Inc.",
  url: SITE_URL,
  telephone: "+1-323-342-5080",
  email: "sales@primelinetiresinc.com",
  priceRange: "$$",
  image: `${SITE_URL}/assets/logos/prime-line-tires-logo.webp`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "4219 Alcoa Ave",
    addressLocality: "Vernon",
    addressRegion: "CA",
    postalCode: "90058",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 33.9925,
    longitude: -118.2201,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "17:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "07:00",
      closes: "14:00",
    },
  ],
  areaServed: {
    "@type": "GeoCircle",
    geoMidpoint: {
      "@type": "GeoCoordinates",
      latitude: 33.9925,
      longitude: -118.2201,
    },
    geoRadius: "32186",
  },
};

export function buildHomeJsonLd(faqItems: { question: string; answer: string }[]) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Prime Line Tires",
      url: SITE_URL,
    },
    {
      "@context": "https://schema.org",
      ...organizationSchema,
    },
    {
      "@context": "https://schema.org",
      ...localBusinessBase,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqItems.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ];
}

export function buildProductJsonLd(product: {
  name: string;
  description: string;
  image: string;
  brand: string;
  sku: string;
  prices: { size: string; price: string }[];
  url: string;
}) {
  const numericPrices = product.prices
    .map((p) => parseFloat(p.price.replace("$", "").replace(",", "")))
    .filter((n) => !isNaN(n) && isFinite(n));

  const hasValidPrices = numericPrices.length > 0;
  const lowPrice = hasValidPrices ? Math.min(...numericPrices) : 0;
  const highPrice = hasValidPrices ? Math.max(...numericPrices) : 0;

  const imageUrl = product.image && product.image.length > 1
    ? (product.image.startsWith("http") ? product.image : `${SITE_URL}${product.image}`)
    : `${SITE_URL}/assets/logos/prime-line-tires-logo.webp`;

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: imageUrl,
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    sku: product.sku,
    category: "Commercial Truck Tires",
  };

  if (hasValidPrices) {
    schema.offers = {
      "@type": "AggregateOffer",
      priceCurrency: "USD",
      lowPrice: lowPrice.toFixed(2),
      highPrice: highPrice.toFixed(2),
      offerCount: numericPrices.length,
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: "Prime Line Tires, Inc.",
      },
      url: `${SITE_URL}${product.url}`,
    };
  }

  return schema;
}

export function buildBlogPostJsonLd(post: {
  title: string;
  description: string;
  datePublished: string;
  author: string;
  image: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.datePublished,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Prime Line Tires, Inc.",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/assets/logos/prime-line-tires-logo.webp`,
      },
    },
    image: post.image.startsWith("http") ? post.image : `${SITE_URL}${post.image}`,
    mainEntityOfPage: `${SITE_URL}${post.url}`,
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.url}`,
    })),
  };
}
