import type { Metadata } from "next";
import { Poppins, Ubuntu } from "next/font/google";
import "./globals.css";
import Footer from "@/layout/footer";
import Navbar from "@/layout/navbar";
import Script from "next/script";
// Poppins font with different variants
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600"], // You can add more weights as per your need
});

// Ubuntu font with weight 700 only
const ubuntu = Ubuntu({
  variable: "--font-ubuntu",
  subsets: ["latin"],
  weight: "700", // Only the 700 weight
});

export const metadata: Metadata = {
  title:
    "Thorpe Hesley Dental | Rotherham Sheffield Implants Invisalign® Whitening",
  description:
    "Thorpe Hesley Dental Practice | dentist in thorpe hesley | Sough Hall Avenue, Thorpe Hesley, Rotherham S61 2QJ, UK",
  icons: {
    icon: [
      {
        url: "/wdlogo.png",
        href: "/wdlogo.png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <Script
        async
        src="https://www.googletagmanager.com/gtag/js?id=G-X01211MBQM"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-X01211MBQM');
          `}
      </Script>
      <body className={`${poppins.variable} ${ubuntu.variable} antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
