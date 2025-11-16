import { Metadata } from "next";
import RootCanalBanner from "@/views/treatments/root-canal/banner";
import RootCanalMain from "@/views/treatments/root-canal/main";
import Script from "next/script";

export const metadata: Metadata = {
  title:
    "Root Canal Treatment Thorpe Hesley | Rotherham Dentist",
  description:
    "Expert root canal treatment in Thorpe Hesley, Rotherham by Thorpe Hesley Dental. Save your tooth, relieve pain — book your consultation today.",
  alternates: {
    canonical: "https://www.thorpehesleydental.com/treatments/root-canal-treatments",
  },
  openGraph: {
    title:
      "Root Canal Treatment Thorpe Hesley | Rotherham Dentist",
    description:
      "Expert root canal treatment in Thorpe Hesley, Rotherham by Thorpe Hesley Dental. Save your tooth, relieve pain — book your consultation today.",
    url: "https://www.thorpehesleydental.com/treatments/root-canal-treatments",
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
  "url": "https://www.thorpehesleydental.com/treatments/root-canal-treatments",
  "logo": "https://www.thorpehesleydental.com/logo.png",
  "description": "Relieve tooth pain and save your natural teeth with expert root canal treatments in Thorpe Hesley, Rotherham. Our team ensures precise, comfortable care for long-lasting results.",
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
  "serviceType": "Root Canal Treatments",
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
    "url": "https://www.thorpehesleydental.com/treatments/root-canal-treatments",
    "priceCurrency": "GBP",
    "price": "££",
    "eligibleRegion": { "@type": "Country", "name": "United Kingdom" }
  }
};

const RootCanalPage = () => {
  return (
    <>
      <Script
        id="json-id"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <RootCanalBanner />
      <RootCanalMain />
    </>
  );
};

export default RootCanalPage;
