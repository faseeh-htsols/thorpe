import Main from "@/views/treatments/single-missing-tooth/main";
import React from "react";
import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title:
    "Single Tooth Implant Thorpe Hesley, Rotherham | Thorpe Hesley Dental",
  description:
    "Replace a single missing tooth with a dental implant at Thorpe Hesley Dental, Rotherham, South Yorkshire. Natural-looking, long-lasting results—book today.",
  alternates: {
    canonical: "https://www.thorpehesleydental.com/treatments/single-missing-tooth",
  },
  openGraph: {
    title:
      "Single Tooth Implant Thorpe Hesley, Rotherham | Thorpe Hesley Dental",
    description:
      "Replace a single missing tooth with a dental implant at Thorpe Hesley Dental, Rotherham, South Yorkshire. Natural-looking, long-lasting results—book today.",
    url: "https://www.thorpehesleydental.com/treatments/single-missing-tooth",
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
  "url": "https://www.thorpehesleydental.com/treatments/single-missing-tooth",
  "logo": "https://www.thorpehesleydental.com/logo.png",
  "description": "Replace a single missing tooth with a natural-looking dental implant in Thorpe Hesley, Rotherham. Enjoy a confident, complete smile with expert restorative care at Thorpe Hesley Dental.",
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
  "serviceType": "Single Missing Tooth Replacement",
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
    "url": "https://www.thorpehesleydental.com/treatments/single-missing-tooth",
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
