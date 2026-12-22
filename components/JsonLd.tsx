export const BASE_URL = "https://eturf.app";

/**
 * Reusable BreadcrumbList schema for any page — pass the trail from Home
 * down to the current page so AI crawlers and rich results can connect it
 * to the rest of the indexed site.
 */
export function BreadcrumbJsonLd({ items }: { items: { name: string; url: string }[] }) {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
    />
  );
}

/**
 * Organization + WebSite + SoftwareApplication + FAQPage + BreadcrumbList
 * structured data for Google rich results.
 */
export function JsonLd() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Eturf",
    legalName: "Eturf",
    url: BASE_URL,
    logo: `${BASE_URL}/favicon.ico`,
    description:
      "The elite booking platform for indoor sports venues across Bangladesh. Find the perfect pitch, check real-time availability, and secure your slot in seconds.",
    foundingDate: "2026",
    foundingLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Sylhet",
        addressCountry: "BD",
      },
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: "support@eturf.app",
      contactType: "customer support",
      availableLanguage: ["English", "Bengali"],
    },
    areaServed: {
      "@type": "Country",
      name: "Bangladesh",
    },
  };

  const webSiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Eturf",
    alternateName: "Eturf",
    url: BASE_URL,
    description:
      "Book indoor sports venues in Bangladesh — futsal, cricket, badminton, and more. Real-time availability, secure payments, built to prevent double bookings.",
    publisher: {
      "@type": "Organization",
      name: "Eturf",
    },
  };

  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Eturf",
    operatingSystem: "Web, Android, iOS",
    applicationCategory: "SportsApplication",
    description:
      "Indoor sports venue booking platform for Bangladesh. Discover verified pitches, check live availability, hold your slot right away, and pay with bKash or Nagad.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "BDT",
      description: "Free to use for players. Venues pay a 10% platform commission.",
    },
    featureList: [
      "Real-time venue availability",
      "Booking confirmed once your payment is checked",
      "bKash and Nagad payments",
      "Team management & cost splitting",
      "Booking code for check-in at the venue",
      "Venue discovery with filters",
      "Verified facility previews",
    ],
    availableOnDevice: "Mobile, Desktop",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I book an indoor sports venue on Eturf?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Browse curated, verified facilities near you with intelligent filters for sport, price, and distance. Pick your time slot from our real-time availability grid, hold your slot, pay with bKash or Nagad and send us the transaction ID, and we confirm your booking, usually within 30 minutes. Show up, give your booking code at the venue, and play.",
        },
      },
      {
        "@type": "Question",
        name: "What payment methods does Eturf support?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Eturf supports bKash and Nagad. You send the payment and its transaction ID, and we confirm it, usually within 30 minutes. No card details are stored. You receive automatic digital receipts for every booking.",
        },
      },
      {
        "@type": "Question",
        name: "Is Eturf available in my city?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Eturf is launching first in Sylhet, Bangladesh. Expansion to Chittagong and Dhaka is planned in later phases. Join our waitlist to be notified when we launch in your area.",
        },
      },
      {
        "@type": "Question",
        name: "Can venue owners list their facility on Eturf?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes! Venue owners can apply as a Founding Partner to get priority onboarding, zero setup costs, and a direct say in the solution. The platform provides revenue analytics, occupancy intelligence, and an automated booking calendar.",
        },
      },
      {
        "@type": "Question",
        name: "Does Eturf prevent double bookings?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Our live availability grid shows every court and slot as it stands. A slot is held for you the moment you start a booking, so two people cannot book the same slot, and you avoid awkward turn-aways at the gate.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webSiteSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareAppSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
      <BreadcrumbJsonLd items={[{ name: "Home", url: BASE_URL }]} />
    </>
  );
}
