import Banner from "@/components/banner";
import Container from "@/components/container";
import DentalCrownIndications from "@/components/dental-crown-indications";
import HeadingTwo from "@/components/heading-two";
import QuickAppointments from "@/components/quick-appointments";
import Testimonials from "@/components/testimonials";
import CrownsAndBridgesCare from "@/components/crowns-and-bridges-care";
import { ALL_ONE, ALL_TEETH_MISSING_CONTENT } from "@/constant";

const AllTeethMissing = () => {
  const { intro, detail, benefitsIndication, implantRetainedDentures } =
    ALL_TEETH_MISSING_CONTENT;

  const detailDescription = detail.paragraphs.join("<br/><br/>");

  return (
    <div>
      <Banner pageKey="allTeethMissing" />

      <DentalCrownIndications
        content={{
          description: `${intro.description}<br/><br/>${intro.subDescription}`,
          ctaText: "Book A Consultation",
          ctaLink: "/contact-us",
          image: detail.image ?? benefitsIndication.image,
        }}
      />

      <section className="py-16 lg:py-20 bg-white">
        <Container>
          <div className="max-w-3xl mx-auto space-y-6 text-center">
            <HeadingTwo className="text-black text-center">
              {detail.heading}
            </HeadingTwo>
            {detail.subHeading && (
              <p className="text-xl uppercase font-bold tracking-widest text-secondary">
                {detail.subHeading}
              </p>
            )}
            <p
              className="text-base text-black/80 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: detailDescription }}
            />
          </div>
        </Container>
      </section>

      <DentalCrownIndications
        content={{
          ...(benefitsIndication.heading && { heading: benefitsIndication.heading }),
          description: benefitsIndication.paragraphs
            .map((paragraph) => paragraph)
            .join("<br/><br/>"),
          ctaText: "Book A Consultation",
          ctaLink: "/contact-us",
          image: benefitsIndication.image,
        }}
        reverseLayout={benefitsIndication.reverseLayout}
      />

      <DentalCrownIndications
        content={{
          ...(implantRetainedDentures.heading && { heading: implantRetainedDentures.heading }),
          description: implantRetainedDentures.paragraphs
            .map((paragraph) => paragraph)
            .join("<br/><br/>"),
          ctaText: "Book A Consultation",
          ctaLink: "/contact-us",
          image: implantRetainedDentures.image,
        }}
      />

      <CrownsAndBridgesCare content={ALL_ONE} />
      <Testimonials />
      <QuickAppointments />
    </div>
  );
};

export default AllTeethMissing;

