import Main from "@/views/treatments/airflow/main";
import React from "react";
import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title:
    "Airflow Teeth Cleaning in Thorpe Hesley | Thorpe Hesley Dental",
  description:
    "Get gentle, stain-removing Airflow cleaning in Thorpe Hesley, Rotherham. Brighten your smile fast. Book with Thorpe Hesley Dental today.",
  alternates: {
    canonical: "https://www.thorpehesleydental.com/treatments/airflow",
  },
  openGraph: {
    title:
      "Airflow Teeth Cleaning in Thorpe Hesley | Thorpe Hesley Dental",
    description:
      "Get gentle, stain-removing Airflow cleaning in Thorpe Hesley, Rotherham. Brighten your smile fast. Book with Thorpe Hesley Dental today.",
    url: "https://www.thorpehesleydental.com/treatments/airflow",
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
  "@type": ["LocalBusiness", "Dentist", "Service"],
  "name": "Thorpe Hesley Dental",
  "url": "https://www.thorpehesleydental.com/treatments/airflow",
  "logo": "https://www.thorpehesleydental.com/logo.png",
  "description": "Get gentle, stain-removing Airflow cleaning in Thorpe Hesley, Rotherham. Brighten your smile fast. Book with Thorpe Hesley Dental today.",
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
  "openingHours": [
    "Mo 08:00-17:30",
    "Tu 08:00-17:30",
    "We 08:00-17:30",
    "Th 08:00-17:30",
    "Fr 08:00-17:30"
  ],
  "serviceType": "Airflow",
  "provider": {
    "@type": "Organization",
    "name": "Thorpe Hesley Dental",
    "url": "https://www.thorpehesleydental.com/",
    "logo": "https://www.thorpehesleydental.com/logo.png",
    "sameAs": [
      "https://www.facebook.com/p/Thorpe-Hesley-Dental-Practice-Rotherham-100084515931701/",
      "https://www.instagram.com/thorpehesleydentalpractice/",
      "https://share.google/G3mWsHSVB8Due4AJU"
    ]
  },
  "areaServed": [
    { "@type": "Place", "name": "Rotherham" }
  ],
  "offers": {
    "@type": "Offer",
    "url": "https://www.thorpehesleydental.com/treatments/airflow",
    "priceCurrency": "GBP",
    "price": "££",
    "eligibleRegion": "GB"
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