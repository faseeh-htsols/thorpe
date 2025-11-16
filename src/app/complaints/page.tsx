import ComplaintsMain from "@/views/policies/complaints/main";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Complaints Procedure – Thorpe Hesley Dental, Rotherham",
  description: "Read our complaints procedure at Thorpe Hesley Dental, Rotherham. Your feedback matters — how to raise concerns and how we handle them locally in S Yorkshire.",
  alternates: {
    canonical: "https://www.thorpehesleydental.com/complaints",
  },
  openGraph: {
    title:
      "Complaints Procedure – Thorpe Hesley Dental, Rotherham",
    description:
      "Read our complaints procedure at Thorpe Hesley Dental, Rotherham. Your feedback matters — how to raise concerns and how we handle them locally in S Yorkshire.",
    url: "https://www.thorpehesleydental.com/complaints",
    siteName: "Thorpe Hesley",
    images: [
      {
        url: "https://www.thorpehesleydental.com/og-img.webp",
      },
    ],
  },
};

export default function ComplaintsPage() {
  return <ComplaintsMain />;
}
