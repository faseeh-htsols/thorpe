import Banner from "@/components/banner";
import Button from "@/components/button";
import Container from "@/components/container";
import HeadingTwo from "@/components/heading-two";
import Image from "next/image";
import QuickAppointments from "@/components/quick-appointments";
import Testimonials from "@/components/testimonials";
import { AIRFLOW_CONTENT, AIRFLOW_ONE } from "@/constant";
import CrownsAndBridgesCare from "@/components/crowns-and-bridges-care";

function Main() {
  const { intro, overview } = AIRFLOW_CONTENT;

  return (
    <div>
      <Banner pageKey="airflow" />

      <section className="pt-5">
        <Container>
          <div className="mx-auto max-w-3xl space-y-6 text-center">
            <p className="text-base text-black/80 leading-relaxed">{intro}</p>
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <Container>
          <div className="flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-16">
            <div className="w-full lg:w-1/2 space-y-6">
              <HeadingTwo className="text-black lg:text-left text-center">
                {overview.heading}
              </HeadingTwo>
              {overview.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base text-black/80 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
              {overview.cta && (
                <div className="pt-2 lg:block flex justify-center">
                  <Button href={overview.cta.href} bg="secondary">
                    {overview.cta.text}
                  </Button>
                </div>
              )}
            </div>
            <div className="w-full lg:w-1/2">
              <div className="relative max-w-md w-full lg:ml-auto">
                <div
                  className="absolute inset-0 rounded-[32px]  translate-x-4 translate-y-4"
                  aria-hidden
                />
                <div className="relative rounded-[32px] overflow-hidden shadow-xl">
                  <Image
                    src={overview.image}
                    alt={overview.heading}
                    width={520}
                    height={520}
                    className="w-full h-full object-cover"
                    quality={100}
                  />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
      <CrownsAndBridgesCare content={AIRFLOW_ONE} />
      <Testimonials />
      <QuickAppointments />
    </div>
  );
}

export default Main;
