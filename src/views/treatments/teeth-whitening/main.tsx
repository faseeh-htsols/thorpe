import Banner from "@/components/banner";
import DentalCrownIndications from "@/components/dental-crown-indications";
import QuickAppointments from "@/components/quick-appointments";
import Testimonials from "@/components/testimonials";
import TreatmentAccordionSection from "@/components/treatment-accordion-section";
import { WHITENING_ONE, TEETH_WHITENING, WHITENING_PRICE } from "@/constant";
import React from "react";
import CrownsAndBridgesCare from "@/components/crowns-and-bridges-care";

function Main() {
  return (
    <div>
      <Banner pageKey="TeethWhitening" />
      <DentalCrownIndications content={TEETH_WHITENING.indications} />
      <TreatmentAccordionSection content={TEETH_WHITENING} />
      <CrownsAndBridgesCare content={WHITENING_ONE} />
      <CrownsAndBridgesCare content={WHITENING_PRICE} />
      <Testimonials />
      <QuickAppointments />
    </div>
  );
}

export default Main;
