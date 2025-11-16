import Banner from "@/components/banner";
import TreatmentAccordionSection from "@/components/treatment-accordion-section";
import QuickAppointments from "@/components/quick-appointments";
import Testimonials from "@/components/testimonials";
import { MULTIPLE_MISSING_TEETH_CONTENT } from "@/constant";

const MultipleMissingTeeth = () => {
  return (
    <div>
      <Banner pageKey="multipleMissingTeeth" />
      <TreatmentAccordionSection content={MULTIPLE_MISSING_TEETH_CONTENT} />
      <Testimonials />
      <QuickAppointments />
    </div>
  );
};

export default MultipleMissingTeeth;
