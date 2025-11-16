import ContactFormSection from "./contact-form";
import Emergencies from "./emergencies";
import PracticeMap from "./practice-map";
import ContactBanner from "./banner";
import PartnersWith from "@/components/partners-with";
import QuickAppointments from "@/components/quick-appointments";

const Main = () => {
  return (
    <>
      <ContactBanner />
      <ContactFormSection />
      <PracticeMap />
      <Emergencies />
      <PartnersWith />
      <QuickAppointments />
    </>
  );
};

export default Main;
