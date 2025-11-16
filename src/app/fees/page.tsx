import Main from "@/views/pricing/main";
import { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Dental Fees in Thorpe Hesley | Thorpe Hesley Dental",
  description:
    "View private & NHS dental fees at Thorpe Hesley Dental, Rotherham. Transparent pricing for exams, implants, dentures & more. Book your appointment today.",
  alternates: {
    canonical: "https://www.thorpehesleydental.com/fees",
  },
  openGraph: {
    title:
      "Dental Fees in Thorpe Hesley | Thorpe Hesley Dental",
    description:
      "View private & NHS dental fees at Thorpe Hesley Dental, Rotherham. Transparent pricing for exams, implants, dentures & more. Book your appointment today.",
    url: "https://www.thorpehesleydental.com/fees",
    siteName: "Thorpe Hesley",
    images: [
      {
        url: "https://www.thorpehesleydental.com/og-img.webp",
      },
    ],
  },
};

export default function PricingPlans() {
  return <Main />;
}