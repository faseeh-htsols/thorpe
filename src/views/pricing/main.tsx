import React from "react";
import Banner from "@/components/banner";
import PricingMain from "./pricing-main";
import DenplanEssentials from "./denplan-essentials";
import NHSSection from "./nhs-section";
import PartnersWith from "@/components/partners-with";
import QuickAppointments from "@/components/quick-appointments";
const Main = () => {
  return (
    <>
      <PricingMain />
      <DenplanEssentials />
      <NHSSection />
      <PartnersWith />
      <QuickAppointments />
    </>
  );
};

export default Main;
