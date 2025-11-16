import Container from "@/components/container";
import Image from "next/image";
import React from "react";

const Emergencies = () => {
  return (
    <section className="py-5 lg:py-16">
      <Container>
        <div className="bg-tertiary rounded-3xl overflow-hidden flex flex-col lg:flex-row">
          <div className="lg:w-[40%] xl:w-[38%] shrink-0">
            <Image
              src="/get-in-touch.png"
              alt="Patient inquiring about dental emergency"
              width={800}
              height={900}
              className="h-full w-full object-cover"
              quality={100}
            />
          </div>
          <div className="flex-1 p-8 lg:p-12 xl:p-16 flex flex-col gap-6 justify-center">
            <div>
              <h3 className="text-3xl font-bold text-black lg:text-left text-center">
                Emergencies
              </h3>
              <p className="mt-4 text-base text-black/80 leading-relaxed lg:text-left text-center">
                If you are suffering from pain, swelling, uncontrolled bleeding
                after an extraction, or had a tooth knocked out then please get
                in touch by calling us for an emergency appointment. At Thorpe
                Hesley Dental, we endeavour to offer any patient with a dental
                emergency a same day appointment to get you out of pain.
              </p>
              <p className="mt-4 text-base text-black/80 leading-relaxed lg:text-left text-center">
                If you have a dental emergency outside the normal practice
                hours, please telephone the NHS on 111. You are also free to
                contact NHS Direct on 111 to find out your nearest Accident and
                Emergency department that has a dentist on call, although these
                services are usually quite limited.
              </p>
            </div>
            <div className="lg:block flex justify-center">
              <a
                href="tel:01142457561"
                className="inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3 text-white font-semibold shadow-md hover:bg-secondary transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary"
              >
                <span className="flex h-10 w-10 items-center justify-center ">
                  <Image
                    src="/Vector.svg"
                    alt="call"
                    width={20}
                    height={20}
                    className="w-5 h-5"
                  />
                </span>
                0114 245 7561
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Emergencies;
