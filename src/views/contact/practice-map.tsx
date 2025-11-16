import Container from "@/components/container";
import HeadingTwo from "@/components/heading-two";
import Image from "next/image";
import React from "react";

type ContactItem = {
  icon: string;
  title: string;
  lines: string[];
  href?: string;
};

const contactItems: ContactItem[] = [
  {
    icon: "/email-footer.svg",
    title: "E-Mail:",
    lines: ["enquiries@thorpehesleydp.co.uk"],
    href: "mailto:enquiries@thorpehesleydp.co.uk",
  },
  {
    icon: "/phone-footer.svg",
    title: "Phone No",
    lines: ["0114 245 7561"],
    href: "tel:01142457561",
  },
  {
    icon: "/location-footer.svg",
    title: "Location",
    lines: [
      "Sough Hall Avenue, Thorpe Hesley",
      "Rotherham South Yorkshire, S61 2QP",
    ],
    href: "https://maps.app.goo.gl/LFHEyC5t6AQkiVDs6",
  },
  {
    icon: "/clock-footer.svg",
    title: "Business Hours:",
    lines: ["Mon - Fri: 08:00am - 05:30pm", "Bank Holidays & Weekends: Closed"],
  },
];

const PracticeMap = () => {
  return (
    <section className="py-12">
      <Container>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] xl:gap-8">
          <div className="bg-primary text-white rounded-2xl p-5 lg:p-6 flex flex-col gap-6 shadow-lg">
            <div className="text-center">
              <HeadingTwo className="text-center text-white">
                Our Practice
              </HeadingTwo>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2">
              {contactItems.map((item, index) => {
                const isRightColumn = index % 2 === 1;
                const isBottomRow = index >= 2;

                return (
                  <div
                    key={item.title}
                    className={`flex flex-row lg:flex-col gap-3 p-4 ${
                      isRightColumn
                        ? "sm:border-l sm:border-white/40 sm:border-dashed sm:pl-6"
                        : ""
                    } ${
                      isBottomRow
                        ? "sm:border-t sm:border-white/40 sm:border-dashed sm:pt-6"
                        : ""
                    }`}
                  >
                    <div className="w-10 h-10 rounded-full border border-secondary flex items-center justify-center">
                      <Image
                        src={item.icon}
                        alt={item.title}
                        width={24}
                        height={24}
                        className="w-5 h-5"
                      />
                    </div>
                    <div className="pr-4">
                      <div className="lg:block flex gap-4 items-center">
                        {/* <div className="w-10 h-10 rounded-full border border-secondary flex items-center justify-center lg:hidden ">
                          <Image
                            src={item.icon}
                            alt={item.title}
                            width={24}
                            height={24}
                            className="w-5 h-5"
                          />
                        </div> */}
                        <p className="text-lg font-semibold">{item.title}</p>
                      </div>
                      {item.lines.map((line) =>
                        item.href ? (
                          <a
                            key={line}
                            href={item.href}
                            className="block text-sm text-white/90 hover:underline break-words"
                          >
                            {line}
                          </a>
                        ) : (
                          <p
                            key={line}
                            className="text-sm text-white/90 break-words"
                          >
                            {line}
                          </p>
                        )
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 mt-auto">
              <p className="text-lg font-semibold">Lets Connect:</p>
              <div className="mt-3 flex items-center gap-3">
                <div className="p-3 rounded-full border border-secondary">
                  <Image
                    src="/instagram-contact.svg"
                    alt="instagram"
                    width={23}
                    height={23}
                    className="w-[23px] h-[23px]"
                  />
                </div>
                <a
                  href="https://www.instagram.com/thorpehesleydentalpractice/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:underline"
                >
                  @thorpehesleydental
                </a>
              </div>
              <div className="mt-3 flex items-center gap-3">
                <div className="p-3 rounded-full border border-secondary">
                  <Image
                    src="/facebook-contact.svg"
                    alt="instagram"
                    width={23}
                    height={23}
                    className="w-[23px] h-[23px]"
                  />
                </div>
                <a
                  href="https://www.facebook.com/p/Thorpe-Hesley-Dental-Practice-Rotherham-100084515931701/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:underline"
                >
                  Facebook
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-lg min-h-[200px] sm:min-h-[220px] lg:min-h-[230px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19005.85159649926!2d-1.4568228667380645!3d53.455386682595936!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487979fce0d6d20b%3A0x9a968364bda6c08d!2sThorpe%20Hesley%20Surgery!5e0!3m2!1sen!2suk!4v1757839842529!5m2!1sen!2suk"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[200px] sm:min-h-[220px] lg:min-h-[230px]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default PracticeMap;
