import Main from "@/views/home/main";
import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Thorpe Hesley Dental | Rotherham NHS & Private Dental Care",
  description:
    "Trusted dentist in Thorpe Hesley, Rotherham. Offering NHS & private treatments — implants, Invisalign, whitening. Book your appointment today.",
  alternates: {
    canonical: "https://www.thorpehesleydental.com/",
  },
  openGraph: {
    title: "Thorpe Hesley Dental | Rotherham NHS & Private Dental Care",
    description:
      "Trusted dentist in Thorpe Hesley, Rotherham. Offering NHS & private treatments — implants, Invisalign, whitening. Book your appointment today.",
    url: "https://www.thorpehesleydental.com/",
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
  "@type": ["Organization", "Dentist"],
  name: "Thorpe Hesley Dental",
  url: "https://www.thorpehesleydental.com/",
  logo: "https://www.thorpehesleydental.com/logo.png",
  image: "https://www.thorpehesleydental.com/logo.png",
  description:
    "Thorpe Hesley Dental provides trusted NHS and private dental care in Rotherham. Our experienced dentists offer family, cosmetic, and implant treatments including Invisalign, teeth whitening, dental implants, and sedation dentistry. We combine gentle care with advanced technology to help patients smile confidently.",
  telephone: "+01142457561",
  email: "enquiries@thorpehesleydp.co.uk",
  sameAs: [
    "https://www.facebook.com/p/Thorpe-Hesley-Dental-Practice-Rotherham-100084515931701/",
    "https://www.instagram.com/thorpehesleydentalpractice/",
    "https://share.google/G3mWsHSVB8Due4AJU",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Sough Hall Avenue",
    addressLocality: "Thorpe Hesley",
    addressRegion: "South Yorkshire",
    postalCode: "S61 2QP",
    addressCountry: "GB",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 53.4108,
    longitude: -1.3785,
  },
  openingHours: [
    "Mo 08:00-17:30",
    "Tu 08:00-17:30",
    "We 08:00-17:30",
    "Th 08:00-17:30",
    "Fr 08:00-17:30",
  ],
  priceRange: "££",
  knowsAbout: [
    "Dental Examination And Hygiene",
    "Fillings",
    "Crowns And Bridges",
    "Root Canal Treatments",
    "Dentures",
    "Extractions And Wisdom Teeth",
    "Invisalign®",
    "Teeth Whitening",
    "Airflow",
    "Veneers And Smile Makeovers",
    "SmileFast Composite Bonding",
    "What Are Dental Implants",
    "Single Missing Tooth",
    "Multiple Missing Teeth",
    "All Teeth Missing",
  ],
};

export default function Home() {
  return (
    <>
      <Script
        id="json-id"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <Main />
    </>
  );
}
