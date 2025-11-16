import Button from "@/components/button";
import Container from "@/components/container";
import HeadingTwo from "@/components/heading-two";
import Image from "next/image";

type SplitSectionCta = {
  text: string;
  href: string;
};

type TreatmentSplitSectionProps = {
  heading?: string;
  points?: string[];
  paragraphs?: string[];
  image?: string;
  imageAlt?: string;
  cta?: SplitSectionCta;
  reverse?: boolean;
  backgroundClassName?: string;
};

const TreatmentSplitSection = ({
  heading,
  points,
  paragraphs,
  image,
  imageAlt,
  cta,
  reverse = false,
  backgroundClassName = "bg-white",
}: TreatmentSplitSectionProps) => {
  const hasImage = Boolean(image);
  const layoutClass = hasImage
    ? `flex flex-col-reverse ${reverse ? "lg:flex-row-reverse" : "lg:flex-row"} items-center gap-10 lg:gap-16`
    : "flex flex-col items-center gap-10";
  const offsetDirectionClass = reverse ? "lg:-translate-x-4" : "lg:translate-x-4";
  const imageAlignmentClass = reverse ? "lg:mr-auto" : "lg:ml-auto";
  const headingAlignmentClass = hasImage ? "lg:text-left text-center" : "text-center";
  const listAlignmentClass = hasImage ? "lg:text-left text-center" : "text-left";
  const paragraphAlignmentClass = hasImage ? "lg:text-left text-center" : "text-center";
  const textWrapperClass = hasImage
    ? "w-full lg:w-1/2 space-y-6"
    : "w-full max-w-3xl space-y-6 text-center";
  const paragraphsToRender = paragraphs ?? [];

  return (
    <section className={`py-6 lg:py-10 ${backgroundClassName}`}>
      <Container>
        <div className={layoutClass}>
          <div className={textWrapperClass}>
            {heading && (
              <HeadingTwo className={`text-black ${headingAlignmentClass}`}>
                {heading}
              </HeadingTwo>
            )}
            {points && points.length > 0 && (
              <ul className={`list-disc list-inside space-y-2 text-base text-black/80 ${listAlignmentClass}`}>
                {points.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {paragraphsToRender.length > 0 &&
              paragraphsToRender.map((paragraph) => (
                <p
                  key={paragraph}
                  className={`text-base text-black/80 leading-relaxed ${paragraphAlignmentClass}`}
                >
                  {paragraph}
                </p>
              ))}
            {cta && (
              <div className={`pt-2 flex justify-center ${hasImage ? "lg:justify-start" : ""}`}>
                <Button href={cta.href} bg="secondary">
                  {cta.text}
                </Button>
              </div>
            )}
          </div>
          {hasImage && image && (
            <div className="w-full lg:w-1/2">
              <div className={`relative max-w-md w-full ${imageAlignmentClass}`}>
                <div
                  className={`absolute inset-0 rounded-[32px] translate-y-4 translate-x-4 ${offsetDirectionClass}`}
                  aria-hidden
                />
                <div className="relative rounded-[32px] overflow-hidden shadow-xl">
                  <Image
                    src={image}
                    alt={imageAlt ?? heading ?? "Treatment illustration"}
                    width={520}
                    height={520}
                    className="w-full h-full object-cover"
                    quality={100}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
};

export default TreatmentSplitSection;