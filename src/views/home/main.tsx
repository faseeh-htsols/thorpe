import React from "react";
import ContactUs from "./contact-us";
import Testimonials from "@/components/testimonials";
import Banner from "./banner";
import SmileGallery from "./smile-gallery";
import PartnersWith from "../../components/partners-with";
// import OurValues from "./our-values";
import Map from "@/components/map";
import QuickAppointments from "@/components/quick-appointments";
import WhyThorpe from "./why-thorpe";
import MeetTeam from "./meet-team";
import Treatments from "../../components/treatments";
import OurValues from "../about/our-values";

const Main = () => {
  return (
    <>
      <Banner />
      <WhyThorpe />
      <Treatments bg={"primary"} />
      <MeetTeam />
      <Testimonials />
      {/* <OurValues /> */}
      <OurValues />
      <PartnersWith />
      <SmileGallery />
      <ContactUs />
      <Map />
      <QuickAppointments />
    </>
  );
};

export default Main;
