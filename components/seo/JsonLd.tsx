import { siteConfig } from "@/lib/constants";

export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        url: siteConfig.url,
        description: siteConfig.description,
        email: siteConfig.email,
        telephone: siteConfig.phone,
        areaServed: [
          {
            "@type": "City",
            name: siteConfig.local.city,
            containedInPlace: {
              "@type": "AdministrativeArea",
              name: siteConfig.local.province,
            },
          },
          {
            "@type": "AdministrativeArea",
            name: siteConfig.local.province,
          },
        ],
      },
      {
        "@type": "LocalBusiness",
        "@id": `${siteConfig.url}/#localbusiness`,
        name: siteConfig.name,
        url: siteConfig.url,
        telephone: siteConfig.phone,
        email: siteConfig.email,
        address: {
          "@type": "PostalAddress",
          addressLocality: siteConfig.address.city,
          addressRegion: siteConfig.address.province,
          addressCountry: siteConfig.address.country,
        },
        areaServed: [
          {
            "@type": "City",
            name: "Edmonton",
          },
          {
            "@type": "AdministrativeArea",
            name: "Alberta",
          },
        ],
        priceRange: "$$",
        description: siteConfig.description,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
