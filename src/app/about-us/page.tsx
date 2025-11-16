import Main from "@/views/about/main";
import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Thorpe Hesley Dental | Trusted Dentist in Rotherham, South Yorkshire",
  description:
    "Discover caring, quality dentistry at Thorpe Hesley Dental. Offering NHS & private treatments in Thorpe Hesley, Rotherham. Meet our team & book today.",
  alternates: {
    canonical: "https://www.thorpehesleydental.com/about-us",
  },
  openGraph: {
    title:
      "Thorpe Hesley Dental | Trusted Dentist in Rotherham, South Yorkshire",
    description:
      "Discover caring, quality dentistry at Thorpe Hesley Dental. Offering NHS & private treatments in Thorpe Hesley, Rotherham. Meet our team & book today.",
    url: "https://www.thorpehesleydental.com/about-us",
    siteName: "Thorpe Hesley",
    images: [
      {
        url: "https://www.thorpehesleydental.com/og-img.webp",
      },
    ],
  },
};
const AboutUsPage = () => {
  return (
    <>
      <Main />
    </>
  );
};

export default AboutUsPage;
