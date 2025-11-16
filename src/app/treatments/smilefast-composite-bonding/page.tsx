import Main from "@/views/treatments/smilefast-composite-bonding/main";
import React from "react";
import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title:
    "SmileFast Composite Bonding Thorpe Hesley | Rotherham Dentist",
  description:
    "Transform your smile with SmileFast composite bonding at Thorpe Hesley Dental, Rotherham. Fast, natural results — book your consultation today.",
  alternates: {
    canonical: "https://www.thorpehesleydental.com/treatments/smilefast-composite-bonding",
  },
  openGraph: {
    title:
      "SmileFast Composite Bonding Thorpe Hesley | Rotherham Dentist",
    description:
      "Transform your smile with SmileFast composite bonding at Thorpe Hesley Dental, Rotherham. Fast, natural results — book your consultation today.",
    url: "https://www.thorpehesleydental.com/treatments/smilefast-composite-bonding",
    siteName: "Thorpe Hesley",
    images: [
      {
        url: "https://www.thorpehesleydental.com/og-img.webp",
      },
    ],
  },
};

const schemaData = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "Dentist"],
  "name": "Thorpe Hesley Dental",
  "url": "https://www.thorpehesleydental.com/treatments/smilefast-composite-bonding",
  "logo": "https://www.thorpehesleydental.com/logo.png",
  "description": "Enhance your smile quickly with SmileFast composite bonding in Thorpe Hesley, Rotherham. Repair chips, gaps, or discolouration with natural-looking results in a single visit.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Sough Hall Avenue",
    "addressLocality": "Thorpe Hesley",
    "addressRegion": "South Yorkshire",
    "postalCode": "S61 2QP",
    "addressCountry": "GB"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 53.4108,
    "longitude": -1.3785
  },
  "openingHours": ["Mo-Fr 08:00-17:30"],
  "telephone": "+44 1709 000000",
  "serviceType": "SmileFast Composite Bonding",
  "provider": {
    "@type": "Organization",
    "name": "Thorpe Hesley Dental",
    "url": "https://www.thorpehesleydental.com/",
    "logo": "https://www.thorpehesleydental.com/logo.png",
    "sameAs": [
      "https://www.facebook.com/p/Thorpe-Hesley-Dental-Practice-Rotherham-100084515931701/",
      "https://www.instagram.com/thorpehesleydentalpractice/",
      "https://share.google.com/G3mWsHSVB8Due4AJU"
    ]
  },
  "areaServed": { "@type": "Place", "name": "Rotherham" },
  "offers": {
    "@type": "Offer",
    "url": "https://www.thorpehesleydental.com/treatments/smilefast-composite-bonding",
    "priceCurrency": "GBP",
    "price": "££",
    "eligibleRegion": { "@type": "Country", "name": "United Kingdom" }
  }
};

function Page() {
  return (
    <div>
      <Script
        id="json-id"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <Main />
    </div>
  );
}

export default Page;
