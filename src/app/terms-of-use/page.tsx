import TermsOfUseMain from "@/views/policies/terms-of-use/main";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use – Thorpe Hesley Dental, Rotherham",
  description: "Read the Terms of Use for Thorpe Hesley Dental in Thorpe Hesley, Rotherham. Understand website user rights, obligations and legal terms.",
  alternates: {
    canonical: "https://www.thorpehesleydental.com/terms-of-use",
  },
  openGraph: {
    title:
      "Terms of Use – Thorpe Hesley Dental, Rotherham",
    description:
      "Read the Terms of Use for Thorpe Hesley Dental in Thorpe Hesley, Rotherham. Understand website user rights, obligations and legal terms.",
    url: "https://www.thorpehesleydental.com/terms-of-use",
    siteName: "Thorpe Hesley",
    images: [
      {
        url: "https://www.thorpehesleydental.com/og-img.webp",
      },
    ],
  },
};

export default function TermsOfUsePage() {
  return <TermsOfUseMain />;
}
