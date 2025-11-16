import ExtractionsMain from "@/views/treatments/extractions-and-wisdom-teeth/main";
import { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title:
    "Wisdom Teeth Removal & Extractions in Thorpe Hesley – Thorpe Hesley Dental",
  description:
    "Safe teeth extractions & wisdom tooth removal in Thorpe Hesley, Rotherham. Expert care at Thorpe Hesley Dental. Book a consultation today.",
  alternates: {
    canonical: "https://www.thorpehesleydental.com/treatments/extractions-and-wisdom-teeth",
  },
  openGraph: {
    title:
      "Wisdom Teeth Removal & Extractions in Thorpe Hesley – Thorpe Hesley Dental",
    description:
      "Safe teeth extractions & wisdom tooth removal in Thorpe Hesley, Rotherham. Expert care at Thorpe Hesley Dental. Book a consultation today.",
    url: "https://www.thorpehesleydental.com/treatments/extractions-and-wisdom-teeth",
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
  "url": "https://www.thorpehesleydental.com/treatments/extractions-and-wisdom-teeth",
  "logo": "https://www.thorpehesleydental.com/logo.png",
  "description": "Safe and professional tooth extractions, including wisdom teeth removal, in Thorpe Hesley, Rotherham. Our experienced team ensures comfortable treatment with minimal discomfort.",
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
  "serviceType": "Tooth Extractions and Wisdom Teeth Removal",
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
    "url": "https://www.thorpehesleydental.com/treatments/extractions-and-wisdom-teeth",
    "priceCurrency": "GBP",
    "price": "££",
    "eligibleRegion": { "@type": "Country", "name": "United Kingdom" }
  }
};

const ExtractionsPage = () => {
  return (
    <>
      <Script
        id="json-id"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <ExtractionsMain />
    </>
  );
};

export default ExtractionsPage;
