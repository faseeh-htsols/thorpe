import React from "react";
import Container from "./container";
import HeadingTwo from "./heading-two";
import Button from "./button";

const QuickAppointments = () => {
  return (
    <div className="py-6 relative">
      <Container>
        <div className="max-w-[1060px] mx-auto bg-secondary rounded-xl py-10 px-7 text-white relative">
          <HeadingTwo className="text-center mb-5">
            Need A Quick Appointment ?
          </HeadingTwo>
          <p className="text-center mb-5">
            Whether you’ve chipped a tooth or simply need to be seen quickly, our friendly team will do everything possible to accommodate you without delay. From urgent concerns to last-minute check-ups, we’ll make sure you’re seen promptly, cared for with ease, and back to feeling confident in your smile in no time.
          </p>
          <div className="flex flex-col md:flex-row items-center md:justify-center gap-4">
            <Button href="/contact-us" bg="primary" notIcon>
              Book Your Appointment
            </Button>
            <Button href="/fees" bg="transparent" notIcon>
              Click To View Our Fee
            </Button>
          </div>
          <div className=" bg-secondary absolute left-[20%] top-full w-[20px] h-[100px]"></div>
          <div className=" bg-secondary absolute right-[20%] top-full w-[20px] h-[200px]"></div>
        </div>
      </Container>
    </div>
  );
};

export default QuickAppointments;
