import Main from "@/views/team/main";
import { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title:
    "Thorpe Hesley Dental Team | Dentists in Rotherham",
  description:
    "Meet the trusted dental team at Thorpe Hesley Dental in Rotherham, South Yorkshire. Experts in NHS & private care. Book a consultation today.",
  alternates: {
    canonical: "https://www.thorpehesleydental.com/about-us/team",
  },
  openGraph: {
    title:
      "Thorpe Hesley Dental Team | Dentists in Rotherham",
    description:
      "Meet the trusted dental team at Thorpe Hesley Dental in Rotherham, South Yorkshire. Experts in NHS & private care. Book a consultation today.",
    url: "https://www.thorpehesleydental.com/about-us/team",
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
  "@type": "Organization",
  "name": "Thorpe Hesley Dental",
  "url": "https://www.thorpehesleydental.com/about-us/team",
  "logo": "https://www.thorpehesleydental.com/logo.png",
  "sameAs": [
    "https://www.facebook.com/p/Thorpe-Hesley-Dental-Practice-Rotherham-100084515931701/",
    "https://www.instagram.com/thorpehesleydentalpractice/",
    "https://share.google/G3mWsHSVB8Due4AJU"
  ],
  "employee": [
    {
      "@type": "Person",
      "name": "Claudiu Patrugan",
      "jobTitle": "Dentist",
      "image": "https://www.thorpehesleydental.com/team/claudiu-patrugan.png",
      "description": "GDC no.168916, BChD, MFGDP(UK), DPDS."
    },
    {
      "@type": "Person",
      "name": "Yasin Elwajeh",
      "jobTitle": "Dentist",
      "image": "https://www.thorpehesleydental.com/team/unknown-boy.png",
      "description": "Doctor in Dentistry (DD) Jordan 2012, Statutory Exam 2016"
    },
    {
      "@type": "Person",
      "name": "Selina Ahmed",
      "jobTitle": "Dental Hygienist / Therapist",
      "image": "https://www.thorpehesleydental.com/team/selina-ahmed.png",
      "description": "GDC no.271574, Doctor in Dentistry (DD) Jordan 2012, Statutory Exam 2016"
    },
    {
      "@type": "Person",
      "name": "Stacey Stones",
      "jobTitle": "Dental Hygienist / Therapist",
      "image": "https://www.thorpehesleydental.com/team/stacey-stones.png",
      "description": "GDC no.152721"
    },
    {
      "@type": "Person",
      "name": "Clare Varley",
      "jobTitle": "Practice Manager",
      "image": "https://www.thorpehesleydental.com/team/clare-varley.png"
    },
    {
      "@type": "Person",
      "name": "Faye Micklethwaite",
      "jobTitle": "Dental Nurse",
      "image": "https://www.thorpehesleydental.com/team/faye-micklethwaite.png",
      "description": "GDC no.187527"
    },
    {
      "@type": "Person",
      "name": "Alina Patrugan",
      "jobTitle": "Dental Nurse",
      "image": "https://www.thorpehesleydental.com/team/patrugan.jpg",
      "description": "GDC no.293828"
    },
    {
      "@type": "Person",
      "name": "Emily Wright",
      "jobTitle": "Apprentice Dental Nurse",
      "image": "https://www.thorpehesleydental.com/team/emily.jpg"
    },
    {
      "@type": "Person",
      "name": "Dawn Griffin",
      "jobTitle": "Dental Nurse",
      "image": "https://www.thorpehesleydental.com/team/dawn.jpg",
      "description": "GDC no.128852"
    }
  ]
};

const TeamPage = () => {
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
};

export default TeamPage;
