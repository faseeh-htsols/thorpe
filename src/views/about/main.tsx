import React from "react";
import QualityGentle from "./quality-gentle";
import Treatments from "@/components/treatments";
import OurValues from "./our-values";
import Testimonials from "@/components/testimonials";
import QuickAppointments from "@/components/quick-appointments";
import AboutBanner from "./banner";

const Main = () => {
  return (
    <>
      <AboutBanner />
      <QualityGentle />
      <Treatments bg="tertiary" />
      <OurValues />
      <Testimonials bg />
      <QuickAppointments />
    </>
  );
};

export default Main;
