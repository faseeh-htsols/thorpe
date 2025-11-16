import DataProtectionMain from "@/views/policies/data-protection/main";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Data Protection – Thorpe Hesley Dental, Rotherham",
  description: "How Thorpe Hesley Dental protects your personal data. Privacy, security & your rights in Thorpe Hesley, Rotherham, South Yorkshire.",
  alternates: {
    canonical: "https://www.thorpehesleydental.com/data-protection",
  },
  openGraph: {
    title:
      "Data Protection – Thorpe Hesley Dental, Rotherham",
    description:
      "How Thorpe Hesley Dental protects your personal data. Privacy, security & your rights in Thorpe Hesley, Rotherham, South Yorkshire.",
    url: "https://www.thorpehesleydental.com/data-protection",
    siteName: "Thorpe Hesley",
    images: [
      {
        url: "https://www.thorpehesleydental.com/og-img.webp",
      },
    ],
  },
};

export default function DataProtectionPage() {
  return <DataProtectionMain />;
}
