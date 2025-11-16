import { Metadata } from "next";
import CrownsAndBridgesMain from "@/views/treatments/crowns-and-bridges/main";
import Script from "next/script";

export const metadata: Metadata = {
  title:
    "Crowns & Bridges Thorpe Hesley | Dental Bridges in Rotherham",
  description:
    "Restore your smile with crowns & bridges at Thorpe Hesley Dental, Rotherham. NHS & private options. Strong, natural results. Book your consultation today.",
  alternates: {
    canonical: "https://www.thorpehesleydental.com/treatments/crowns-and-bridges",
  },
  openGraph: {
    title:
      "Crowns & Bridges Thorpe Hesley | Dental Bridges in Rotherham",
    description:
      "Restore your smile with crowns & bridges at Thorpe Hesley Dental, Rotherham. NHS & private options. Strong, natural results. Book your consultation today.",
    url: "https://www.thorpehesleydental.com/treatments/crowns-and-bridges",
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
  "url": "https://www.thorpehesleydental.com/treatments/crowns-and-bridges",
  "logo": "https://www.thorpehesleydental.com/logo.png",
  "description": "Restore damaged or missing teeth with high-quality crowns and bridges in Thorpe Hesley, Rotherham. Our expert team provides durable, natural-looking restorations for a confident smile.",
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
  "serviceType": "Dental Crowns and Bridges",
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
    "url": "https://www.thorpehesleydental.com/treatments/crowns-and-bridges",
    "priceCurrency": "GBP",
    "price": "£££",
    "eligibleRegion": { "@type": "Country", "name": "United Kingdom" }
  }
};

const CrownsAndBridgesPage = () => {
  return (
    <>
      <Script
        id="json-id"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <CrownsAndBridgesMain />
    </>
  );
};

export default CrownsAndBridgesPage;
