import Banner from "@/components/banner";
import Container from "@/components/container";
import HeadingTwo from "@/components/heading-two";
import TreatmentSplitSection from "@/components/treatment-split-section";
import TreatmentAccordionSection from "@/components/treatment-accordion-section";
import CrownsAndBridgesCare from "@/components/crowns-and-bridges-care";
import QuickAppointments from "@/components/quick-appointments";
import Testimonials from "@/components/testimonials";
import {
  DENTAL_IMPLANTS_ABOUT,
  DENTAL_IMPLANTS_BENEFITS_CONTENT,
  DENTAL_IMPLANTS_CARE,
  DENTAL_IMPLANTS_INTRO,
} from "@/constant";

const DentalImplants = () => {
  const { heading, points, paragraphs, image, secondaryImage, cta } = DENTAL_IMPLANTS_INTRO;
  const [introParagraph, ...confidenceParagraphs] = paragraphs;
  const introParagraphList = introParagraph ? [introParagraph] : [];

  return (
    <div>
      <Banner pageKey="dentalImplants" />

      <TreatmentSplitSection
        heading={heading}
        points={points}
        paragraphs={introParagraphList}
        image={image}
        cta={cta}
      />

      {confidenceParagraphs.length > 0 && (
        <TreatmentSplitSection
          paragraphs={confidenceParagraphs}
          image={secondaryImage ?? image}
          cta={cta}
          reverse
        />
      )}
      <section className="py-6 lg:py-10 bg-white">
        <Container>
          <div className="mx-auto max-w-3xl space-y-6 text-center">
            <HeadingTwo className="text-black text-center">
              {DENTAL_IMPLANTS_ABOUT.heading}
            </HeadingTwo>
            {DENTAL_IMPLANTS_ABOUT.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-base text-black/80 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </Container>
      </section>
      <TreatmentAccordionSection content={DENTAL_IMPLANTS_BENEFITS_CONTENT} />
      <CrownsAndBridgesCare content={DENTAL_IMPLANTS_CARE} />
      <Testimonials />
      <QuickAppointments />
    </div>
  );
};

export default DentalImplants;
