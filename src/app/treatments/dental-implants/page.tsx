import Main from "@/views/treatments/dental-implants/main";
import React from "react";
import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title:
    "Dental Implants Thorpe Hesley | Rotherham Implant Clinic",
  description:
    "Thorpe Hesley Dental offers dental implants in Rotherham. Replace missing teeth confidently with NHS & private options. Book your implant consultation today.",
  alternates: {
    canonical: "https://www.thorpehesleydental.com/treatments/dental-implants",
  },
  openGraph: {
    title:
      "Dental Implants Thorpe Hesley | Rotherham Implant Clinic",
    description:
      "Thorpe Hesley Dental offers dental implants in Rotherham. Replace missing teeth confidently with NHS & private options. Book your implant consultation today.",
    url: "https://www.thorpehesleydental.com/treatments/dental-implants",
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
  "url": "https://www.thorpehesleydental.com/treatments/dental-implants",
  "logo": "https://www.thorpehesleydental.com/logo.png",
  "description": "Discover long-lasting dental implants in Thorpe Hesley, Rotherham. Replace missing teeth with secure, natural-looking implants designed for strength, comfort, and confidence.",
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
  "serviceType": "Dental Implants",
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
    "url": "https://www.thorpehesleydental.com/treatments/dental-implants",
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
