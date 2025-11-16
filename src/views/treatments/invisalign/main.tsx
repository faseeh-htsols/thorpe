import Banner from "@/components/banner";
import DentalCrownIndications from "@/components/dental-crown-indications";
import QuickAppointments from "@/components/quick-appointments";
import Testimonials from "@/components/testimonials";
import TreatmentAccordionSection from "@/components/treatment-accordion-section";
import { INVIS_ONE, INVISALIGN_CONTENT } from "@/constant";
import React from "react";
import CrownsAndBridgesCare from "@/components/crowns-and-bridges-care";

function Main() {
  return (
    <div>
      <Banner pageKey="Invisalign" />
      <TreatmentAccordionSection content={INVISALIGN_CONTENT} />
      <DentalCrownIndications content={INVISALIGN_CONTENT.indications} />
      <CrownsAndBridgesCare content={INVIS_ONE} />
      <Testimonials />
      <QuickAppointments />
    </div>
  );
}

export default Main;
