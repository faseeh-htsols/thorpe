import DentalCrowns from "./dental-crowns";
import CrownsAndBridgesBanner from "./banner";
import DentalBridgesSection from "./dental-bridges";
import CareFor from "./care-for";
import Testimonials from "@/components/testimonials";
import QuickAppointments from "@/components/quick-appointments";

const CrownsAndBridgesMain = () => {
  return (
    <div>
      <CrownsAndBridgesBanner />
      <DentalCrowns />
      <DentalBridgesSection />
      <CareFor />
      <Testimonials />
      <QuickAppointments />
    </div>
  );
};

export default CrownsAndBridgesMain;
