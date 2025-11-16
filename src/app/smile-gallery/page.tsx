import type { Metadata } from "next";
import SmileGalleryMain from "@/views/smile-gallery/main";

export const metadata: Metadata = {
  title:
    "Smile Gallery – Thorpe Hesley Dental, Rotherham",
  description:
    "View real smile transformations in Thorpe Hesley, Rotherham. Implants, veneers, whitening & more from your local trusted dentist.",
  alternates: {
    canonical: "https://www.thorpehesleydental.com/smile-gallery",
  },
  openGraph: {
    title:
      "Smile Gallery – Thorpe Hesley Dental, Rotherham",
    description:
      "View real smile transformations in Thorpe Hesley, Rotherham. Implants, veneers, whitening & more from your local trusted dentist.",
    url: "https://www.thorpehesleydental.com/smile-gallery",
    siteName: "Thorpe Hesley",
    images: [
      {
        url: "https://www.thorpehesleydental.com/og-img.webp",
      },
    ],
  },
};

const SmileGalleryPage = () => {
  return <SmileGalleryMain />;
};

export default SmileGalleryPage;

