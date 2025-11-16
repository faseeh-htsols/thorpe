import Banner from "@/components/banner";
import QuickAppointments from "@/components/quick-appointments";
import Testimonials from "@/components/testimonials";
import ExtractionsOverview from "./overview";

const ExtractionsMain = () => {
  return (
    <>
      <Banner pageKey="extractionsAndWisdomTeeth" />
      <ExtractionsOverview />
      <Testimonials />
      <QuickAppointments />
    </>
  );
};

export default ExtractionsMain;
