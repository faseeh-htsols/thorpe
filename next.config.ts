import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    qualities: [25, 50, 75, 80, 100], // Add the missing quality value
  },
  async redirects() {
    return [
      {
        source: "/airflow.php",
        destination: "/treatments/airflow",
        permanent: true,
      },
      {
        source: "/fees.php",
        destination: "/fees",
        permanent: true,
      },
      {
        source: "/invisalign.php",
        destination: "/treatments/invisalign",
        permanent: true,
      },
      {
        source: "/veneers.php",
        destination: "/treatments/veneers-and-smile-makeovers",
        permanent: true,
      },
      {
        source: "/dentures.php",
        destination: "/treatments/dentures",
        permanent: true,
      },
      {
        source: "/extractions.php",
        destination: "/treatments/extractions-and-wisdom-teeth",
        permanent: true,
      },
      {
        source: "/hygiene.php",
        destination: "/treatments/hygiene",
        permanent: true,
      },
      {
        source: "/composite-bonding.php",
        destination: "/treatments/smilefast-composite-bonding",
        permanent: true,
      },
      {
        source: "/facial-aesthetics.php",
        destination: "/",
        permanent: true,
      },
      {
        source: "/about-us.php",
        destination: "/about-us",
        permanent: true,
      },
      {
        source: "/root-canal.php",
        destination: "/treatments/root-canal-treatments",
        permanent: true,
      },
      {
        source: "/dental-implants.php",
        destination: "/treatments/dental-implants",
        permanent: true,
      },
      {
        source: "/patient-referral.php",
        destination: "/contact-us",
        permanent: true,
      },
      {
        source: "/teeth-whitening.php",
        destination: "/treatments/teeth-whitening",
        permanent: true,
      },
      {
        source: "/smile-gallery.php",
        destination: "/smile-gallery",
        permanent: true,
      },
      {
        source: "/nervous%20patients.php",
        destination: "/",
        permanent: true,
      },
      {
        source: "/iv%20sedation.php",
        destination: "/",
        permanent: true,
      },
      {
        source: "/crown-and-bridges.php",
        destination: "/treatments/crowns-and-bridges",
        permanent: true,
      },
      {
        source: "/single-teeth-missing.php",
        destination: "/treatments/single-missing-tooth",
        permanent: true,
      },
      {
        source: "/multiple-teeth-missing.php",
        destination: "/treatments/multiple-missing-teeth",
        permanent: true,
      },
      {
        source: "/all-teeth-missing.php",
        destination: "/treatments/all-teeth-missing",
        permanent: true,
      },
      {
        source: "/meet-the-team.php",
        destination: "/about-us/team",
        permanent: true,
      },
      {
        source: "/privacy-policy.php",
        destination: "/privacy-cookie-policy",
        permanent: true,
      },
      {
        source: "/data-protection.php",
        destination: "/data-protection",
        permanent: true,
      },
      {
        source: "/complaints-procedure.php",
        destination: "/complaints",
        permanent: true,
      },
      {
        source: "/terms-of-use.php",
        destination: "/terms-of-use",
        permanent: true,
      },
      {
        source: "/treatments",
        destination: "/",
        permanent: true,
      },
      {
        source: "/pricing-plans",
        destination: "/fees",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
