import Main from "@/views/treatments/fillings/main";
import React from "react";
import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title:
    "Fillings in Thorpe Hesley | Rotherham Dental Fillings",
  description:
    "High quality fillings at Thorpe Hesley Dental, Rotherham. NHS & private tooth restorations. Restore your smile — book your consultation today.",
  alternates: {
    canonical: "https://www.thorpehesleydental.com/treatments/fillings",
  },
  openGraph: {
    title:
      "Fillings in Thorpe Hesley | Rotherham Dental Fillings",
    description:
      "High quality fillings at Thorpe Hesley Dental, Rotherham. NHS & private tooth restorations. Restore your smile — book your consultation today.",
    url: "https://www.thorpehesleydental.com/treatments/fillings",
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
  "url": "https://www.thorpehesleydental.com/treatments/fillings",
  "logo": "https://www.thorpehesleydental.com/logo.png",
  "description": "Protect and restore your teeth with natural-looking dental fillings in Thorpe Hesley, Rotherham. We use safe, durable materials to repair cavities and prevent further decay with precision care.",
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
  "serviceType": "Tooth Fillings",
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
    "url": "https://www.thorpehesleydental.com/treatments/fillings",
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