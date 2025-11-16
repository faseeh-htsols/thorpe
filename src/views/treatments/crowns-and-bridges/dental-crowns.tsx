"use client";

import TreatmentAccordionSection from "@/components/treatment-accordion-section";
import DentalCrownIndications from "@/components/dental-crown-indications";
import { CROWNS_AND_BRIDGES_CONTENT } from "@/constant";

const DentalCrowns = () => {
  return (
    <>
      <TreatmentAccordionSection content={CROWNS_AND_BRIDGES_CONTENT} />
      <DentalCrownIndications content={CROWNS_AND_BRIDGES_CONTENT.indications} />
    </>
  );
};

export default DentalCrowns;
