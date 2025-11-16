import DenturesBanner from "./banner";
import DenturesContent from "./dentures-content";
import DenturesValplast from "./valplast";
import DenturesManufacturing from "./manufacturing";
import DenturesFaq from "./faq";
import Testimonials from "@/components/testimonials";
import QuickAppointments from "@/components/quick-appointments";
import CareFor from "./care-for";

const DenturesMain = () => {
  return (
    <div>
      <DenturesBanner />
      <DenturesContent />
      <DenturesValplast />
      <DenturesFaq />
      <DenturesManufacturing />
      <CareFor />
      <Testimonials />
      <QuickAppointments />
    </div>
  );
};

export default DenturesMain;
