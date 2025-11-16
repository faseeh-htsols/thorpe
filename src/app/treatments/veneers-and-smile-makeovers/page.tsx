import Main from "@/views/treatments/veneers-and-smile-makeovers/main";
import React from "react";
import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title:
    "Veneers & Smile Makeovers in Thorpe Hesley | Thorpe Hesley Dental",
  description:
    "Transform your smile in Thorpe Hesley, Rotherham. Veneers, smile makeovers & cosmetic dentistry at Thorpe Hesley Dental. Book your free consultation today.",
  alternates: {
    canonical: "https://www.thorpehesleydental.com/treatments/veneers-and-smile-makeovers",
  },
  openGraph: {
    title:
      "Veneers & Smile Makeovers in Thorpe Hesley | Thorpe Hesley Dental",
    description:
      "Transform your smile in Thorpe Hesley, Rotherham. Veneers, smile makeovers & cosmetic dentistry at Thorpe Hesley Dental. Book your free consultation today.",
    url: "https://www.thorpehesleydental.com/treatments/veneers-and-smile-makeovers",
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
  "url": "https://www.thorpehesleydental.com/treatments/veneers-and-smile-makeovers",
  "logo": "https://www.thorpehesleydental.com/logo.png",
  "description": "Transform your smile with high-quality dental veneers and smile makeovers in Thorpe Hesley, Rotherham. Achieve a brighter, more confident look with expert care at Thorpe Hesley Dental.",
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
  "serviceType": "Veneers and Smile Makeovers",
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
    "url": "https://www.thorpehesleydental.com/treatments/veneers-and-smile-makeovers",
    "priceCurrency": "GBP",
    "price": "££",
    "eligibleRegion": {
      "@type": "Country",
      "name": "United Kingdom"
    }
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
