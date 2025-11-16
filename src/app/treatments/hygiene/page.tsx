import Main from "@/views/treatments/hygiene/main";
import React from "react";
import { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title:
    "Dental Hygiene Thorpe Hesley | Rotherham Teeth Cleaning",
  description:
    "Professional dental hygiene in Thorpe Hesley, Rotherham at Thorpe Hesley Dental. Prevent gum disease, plaque & freshen your smile. Book today.",
  alternates: {
    canonical: "https://www.thorpehesleydental.com/treatments/hygiene",
  },
  openGraph: {
    title:
      "Dental Hygiene Thorpe Hesley | Rotherham Teeth Cleaning",
    description:
      "Professional dental hygiene in Thorpe Hesley, Rotherham at Thorpe Hesley Dental. Prevent gum disease, plaque & freshen your smile. Book today.",
    url: "https://www.thorpehesleydental.com/treatments/hygiene",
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
  "url": "https://www.thorpehesleydental.com/treatments/hygiene",
  "logo": "https://www.thorpehesleydental.com/logo.png",
  "description": "Maintain a healthy, fresh smile with professional dental hygiene treatments in Thorpe Hesley, Rotherham. Our expert team provides thorough cleaning, advice, and prevention for long-lasting oral health.",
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
  "serviceType": "Dental Hygiene Treatments",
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
    "url": "https://www.thorpehesleydental.com/treatments/hygiene",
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
