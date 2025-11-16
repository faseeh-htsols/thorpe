import Main from "@/views/treatments/teeth-whitening/main";
import React from "react";
import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title:
    "Teeth Whitening Thorpe Hesley | Rotherham Cosmetic Dentist",
  description:
    "Brighten your smile with professional teeth whitening at Thorpe Hesley Dental in Rotherham. Enlighten or Boutique whitening. Book your free consultation now.",
  alternates: {
    canonical: "https://www.thorpehesleydental.com/treatments/teeth-whitening",
  },
  openGraph: {
    title:
      "Teeth Whitening Thorpe Hesley | Rotherham Cosmetic Dentist",
    description:
      "Brighten your smile with professional teeth whitening at Thorpe Hesley Dental in Rotherham. Enlighten or Boutique whitening. Book your free consultation now.",
    url: "https://www.thorpehesleydental.com/treatments/teeth-whitening",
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
  "url": "https://www.thorpehesleydental.com/treatments/teeth-whitening",
  "logo": "https://www.thorpehesleydental.com/logo.png",
  "description": "Brighten your smile safely with professional teeth whitening in Thorpe Hesley, Rotherham. Our gentle whitening treatments remove stains and deliver long-lasting, natural-looking results.",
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
  "serviceType": "Teeth Whitening",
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
    "url": "https://www.thorpehesleydental.com/treatments/teeth-whitening",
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
