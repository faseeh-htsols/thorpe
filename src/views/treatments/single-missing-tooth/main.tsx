import Banner from "@/components/banner";
import CrownsAndBridgesCare from "@/components/crowns-and-bridges-care";
import TreatmentCenterHighlight from "@/components/treatment-center-highlight";
import QuickAppointments from "@/components/quick-appointments";
import Testimonials from "@/components/testimonials";
import { SIN_ONE, SINGLE_MISSING_TOOTH_CONTENT } from "@/constant";

const SingleMissingTooth = () => {
  return (
    <div>
      <Banner pageKey="singleMissingTooth" />
      <TreatmentCenterHighlight content={SINGLE_MISSING_TOOTH_CONTENT} />
      <CrownsAndBridgesCare content={SIN_ONE} />
      <Testimonials />
      <QuickAppointments />
    </div>
  );
};

export default SingleMissingTooth;
