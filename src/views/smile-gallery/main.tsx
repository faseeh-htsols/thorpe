import SmileGalleryBanner from "./banner";
import SmileGallerySection from "./gallery";
import Testimonials from "@/components/testimonials";
import QuickAppointments from "@/components/quick-appointments";
import PartnersWith from "@/components/partners-with";

const SmileGalleryMain = () => {
  return (
    <div>
      <SmileGalleryBanner />
      <SmileGallerySection />
      <Testimonials />
      <PartnersWith />
      <QuickAppointments />
    </div>
  );
};

export default SmileGalleryMain;

