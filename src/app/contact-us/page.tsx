import Main from "@/views/contact/main";
import React from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Contact Thorpe Hesley Dental | Dentist in Rotherham",
  description:
    "Contact Thorpe Hesley Dental in Rotherham, South Yorkshire. Call 0114 245 7561 or visit us at Sough Hall Ave. Get directions & make an appointment today.",
  alternates: {
    canonical: "https://www.thorpehesleydental.com/contact-us",
  },
  openGraph: {
    title:
      "Contact Thorpe Hesley Dental | Dentist in Rotherham",
    description:
      "Contact Thorpe Hesley Dental in Rotherham, South Yorkshire. Call 0114 245 7561 or visit us at Sough Hall Ave. Get directions & make an appointment today.",
    url: "https://www.thorpehesleydental.com/contact-us",
    siteName: "Thorpe Hesley",
    images: [
      {
        url: "https://www.thorpehesleydental.com/og-img.webp",
      },
    ],
  },
};
const ContactUsPage = () => {
  return (
    <>
      <Main />
    </>
  );
};

export default ContactUsPage;
