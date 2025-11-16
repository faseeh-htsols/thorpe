import Banner from "@/components/banner";
import Container from "@/components/container";
import HeadingTwo from "@/components/heading-two";
import Image from "next/image";
import CrownsAndBridgesCare from "@/components/crowns-and-bridges-care";
import QuickAppointments from "@/components/quick-appointments";
import Testimonials from "@/components/testimonials";
import {
  SMILEFAST_COMPOSITE_BONDING_CONTENT,
  SMILEFAST_COMPOSITE_BONDING_PRICING,
} from "@/constant";

function Main() {
  const { intro, details, image } = SMILEFAST_COMPOSITE_BONDING_CONTENT;
  const introParagraphs = intro?.paragraphs ?? [];
  const detailParagraphs = details?.paragraphs ?? [];
  const bulletPoints = details?.bulletPoints ?? [];
  const closingParagraphs = details?.closingParagraphs ?? [];

  return (
    <div>
      <Banner pageKey="smilefastCompositeBonding" />

      <section className="">
        <Container>
          <div className="mx-auto max-w-3xl text-center space-y-6">
            <HeadingTwo className="text-black text-center">
              {intro.heading}
            </HeadingTwo>
            {introParagraphs.map((paragraph) => (
              <p key={paragraph} className="text-base text-black/80 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <Container>
          <div className="flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-16">
            <div className="w-full lg:w-1/2 space-y-6">
        
              {detailParagraphs.map((paragraph) => (
                <p key={paragraph} className="text-base text-black/80 leading-relaxed">
                  {paragraph}
                </p>
              ))}
              {bulletPoints.length > 0 && (
                <ul className="list-disc list-inside space-y-2 text-base text-black/80">
                  {bulletPoints.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
              {closingParagraphs.map((paragraph) => (
                <p key={paragraph} className="text-base text-black/80 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="w-full lg:w-1/2">
              <div className="relative max-w-md w-full lg:ml-auto">
                <div
                  className="absolute inset-0 rounded-[32px] translate-x-4 translate-y-4"
                  aria-hidden
                />
                <div className="relative rounded-[32px] overflow-hidden shadow-xl">
                  <Image
                    src={image}
                    alt={intro.heading}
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

      <CrownsAndBridgesCare content={SMILEFAST_COMPOSITE_BONDING_PRICING} />
      <Testimonials />
      <QuickAppointments />
    </div>
  );
}

export default Main;