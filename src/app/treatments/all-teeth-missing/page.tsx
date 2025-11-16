import Main from "@/views/treatments/all-teeth-missing/main";
import React from "react";
import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title:
    "All Teeth Missing? Dental Implants Thorpe Hesley | Thorpe Hesley Dental",
  description:
    "Restore all missing teeth with implants or implant dentures at Thorpe Hesley Dental, Rotherham. Get a free consultation today in Thorpe Hesley.",
  alternates: {
    canonical: "https://www.thorpehesleydental.com/treatments/all-teeth-missing",
  },
  openGraph: {
    title:
      "All Teeth Missing? Dental Implants Thorpe Hesley | Thorpe Hesley Dental",
    description:
      "Restore all missing teeth with implants or implant dentures at Thorpe Hesley Dental, Rotherham. Get a free consultation today in Thorpe Hesley.",
    url: "https://www.thorpehesleydental.com/treatments/all-teeth-missing",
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
  "url": "https://www.thorpehesleydental.com/treatments/all-teeth-missing",
  "logo": "https://www.thorpehesleydental.com/logo.png",
  "description": "Restore your full smile with secure solutions for all missing teeth in Thorpe Hesley, Rotherham. Choose from implant-retained dentures or full-arch implants for lasting comfort and confidence.",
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
  "serviceType": "Full Mouth Dental Implants and Denture Solutions",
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
    "url": "https://www.thorpehesleydental.com/treatments/all-teeth-missing",
    "priceCurrency": "GBP",
    "price": "£££",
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
