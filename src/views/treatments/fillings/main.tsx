import Banner from "@/components/banner";
import DentalCrownIndications from "@/components/dental-crown-indications";
import QuickAppointments from "@/components/quick-appointments";
import Testimonials from "@/components/testimonials";
import TreatmentAccordionSection from "@/components/treatment-accordion-section";
import { FILLINGS_CONTENT } from "@/constant";
import React from "react";

function Main() {
  return (
    <div>
      <Banner pageKey="fillings" />
      <TreatmentAccordionSection content={FILLINGS_CONTENT} />
      <DentalCrownIndications content={FILLINGS_CONTENT.indications} />
      <Testimonials />
      <QuickAppointments />
    </div>
  );
}

export default Main;