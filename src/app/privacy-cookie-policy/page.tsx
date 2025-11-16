import PrivacyAndCookiePolicyMain from "@/views/policies/privacy-and-cookie-policy/main";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy & Cookie Policy – Thorpe Hesley Dental, Rotherham",
  description: "Learn how Thorpe Hesley Dental (Rotherham) protects your data & manages cookies in line with UK privacy law. Read full policy.",
  alternates: {
    canonical: "https://www.thorpehesleydental.com/privacy-cookie-policy",
  },
  openGraph: {
    title:
      "Privacy & Cookie Policy – Thorpe Hesley Dental, Rotherham",
    description:
      "Learn how Thorpe Hesley Dental (Rotherham) protects your data & manages cookies in line with UK privacy law. Read full policy.",
    url: "https://www.thorpehesleydental.com/privacy-cookie-policy",
    siteName: "Thorpe Hesley",
    images: [
      {
        url: "https://www.thorpehesleydental.com/og-img.webp",
      },
    ],
  },
};

export default function PrivacyAndCookiePolicyPage() {
  return <PrivacyAndCookiePolicyMain />;
}
