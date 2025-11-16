import DenturesMain from "@/views/treatments/dentures/main";
import { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title:
    "Dentures Thorpe Hesley | Rotherham Partial & Complete Dentures",
  description:
    "Thorpe Hesley Dental offers partial, complete & Valplast flexible dentures in Rotherham. Restore your smile — book a consultation today.",
  alternates: {
    canonical: "https://www.thorpehesleydental.com/treatments/dentures",
  },
  openGraph: {
    title:
      "Dentures Thorpe Hesley | Rotherham Partial & Complete Dentures",
    description:
      "Thorpe Hesley Dental offers partial, complete & Valplast flexible dentures in Rotherham. Restore your smile — book a consultation today.",
    url: "https://www.thorpehesleydental.com/treatments/dentures",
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
  "url": "https://www.thorpehesleydental.com/treatments/dentures",
  "logo": "https://www.thorpehesleydental.com/logo.png",
  "description": "Replace missing teeth with comfortable, custom-made dentures in Thorpe Hesley, Rotherham. Our dentures are designed for a natural look and secure fit, helping you smile with confidence.",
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
  "serviceType": "Dentures",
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
    "url": "https://www.thorpehesleydental.com/treatments/dentures",
    "priceCurrency": "GBP",
    "price": "££",
    "eligibleRegion": { "@type": "Country", "name": "United Kingdom" }
  }
};

const DenturesPage = () => {
  return (
    <>
      <Script
        id="json-id"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <DenturesMain />
    </>
  );
};

export default DenturesPage;
