import Container from "@/components/container";
import HeadingTwo from "@/components/heading-two";
import Image from "next/image";
import Button from "@/components/button";

type IndicationsContent = {
  heading?: string;
  description?: string;
  points?: string[];
  ctaText?: string;
  ctaLink?: string;
  image?: string;
};

type DentalCrownIndicationsProps = {
  content: IndicationsContent;
  reverseLayout?: boolean;
};

const DentalCrownIndications = ({
  content,
  reverseLayout = false,
}: DentalCrownIndicationsProps) => {
  const { heading, description, points, ctaText, ctaLink, image } = content;
  const layoutClasses = reverseLayout
    ? "flex flex-col-reverse lg:flex-row-reverse items-center gap-12"
    : "flex flex-col-reverse lg:flex-row items-center gap-12";

  const hasCta = Boolean(ctaText && ctaLink);

  return (
    <section className="relative py-6 lg:py-10">
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.75),rgba(255,255,255,0.75)), url("/indication-bg.png")',
        }}
        aria-hidden
      />
      <div className="absolute inset-0 -z-10 bg-white/75" aria-hidden />
      <Container>
        <div className={layoutClasses}>
          {image && (
            <div className="relative w-full lg:w-[48%] max-w-l">
              <div aria-hidden />
              <div className="relative rounded-[32px] overflow-hidden shadow-xl lg:translate-x-2 translate-y-2">
                <Image
                  src={image}
                  alt={heading ?? "Dental treatment"}
                  width={660}
                  height={520}
                  className="w-148 h-auto"
                  quality={100}
                />
              </div>
            </div>
          )}

          <div className="w-full lg:w-[52%] space-y-6">
            {heading && (
              <HeadingTwo className="text-black lg:text-left text-center">
                {heading}
              </HeadingTwo>
            )}
            {points && points.length > 0 && (
              <ul className="space-y-3 text-black/80 text-base list-disc list-inside">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
            {description && (
              <p
                className="text-base text-black/80 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: description }}
              />
            )}
            {hasCta && (
              <div className="pt-2 lg:block flex justify-center">
                <Button href={ctaLink!} bg="secondary">
                  {ctaText}
                </Button>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default DentalCrownIndications;
