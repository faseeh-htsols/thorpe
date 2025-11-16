import Banner from "@/components/banner";
import DentalCrownIndications from "@/components/dental-crown-indications";
import QuickAppointments from "@/components/quick-appointments";
import Testimonials from "@/components/testimonials";
import TreatmentAccordionSection from "@/components/treatment-accordion-section";
import CrownsAndBridgesCare from "@/components/crowns-and-bridges-care";
import { HYGIENE_CARE, HYGIENE_CONTENT } from "@/constant";
import React from "react";

function Main() {
  return (
    <div>
      <Banner pageKey="hygiene" />
      <TreatmentAccordionSection content={HYGIENE_CONTENT} />
      <DentalCrownIndications content={HYGIENE_CONTENT.indications} />
      <CrownsAndBridgesCare content={HYGIENE_CARE} />
      <Testimonials />
      <QuickAppointments />
    </div>
  );
}

export default Main;
