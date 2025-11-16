import RootCanalOverview from "./overview";
import RootCanalSymptoms from "./symptoms";
import RootCanalFaq from "./faq";
import Testimonials from "@/components/testimonials";
import QuickAppointments from "@/components/quick-appointments";

const RootCanalMain = () => {
  return (
    <>
      <RootCanalOverview />
      <RootCanalSymptoms />
      <RootCanalFaq />
      <Testimonials />
      <QuickAppointments />
    </>
  );
};

export default RootCanalMain;
