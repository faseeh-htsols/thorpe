import Button from "@/components/button";
import Container from "@/components/container";
import HeadingTwo from "@/components/heading-two";
import Image from "next/image";

export type TreatmentCenterHighlightContent = {
  heading?: string;
  description?: string;
  ctaText?: string;
  ctaLink?: string;
  image?: string;
  imageAlt?: string;
};

type TreatmentCenterHighlightProps = {
  content: TreatmentCenterHighlightContent;
};

const TreatmentCenterHighlight = ({
  content,
}: TreatmentCenterHighlightProps) => {
  const { heading, description, ctaText, ctaLink, image, imageAlt } = content;
  const hasCta = Boolean(ctaText && ctaLink);

  const normalizedDescription = description
    ? description
        .trim()
        .replace(/<br\s*\/?>(?:\s|&nbsp;)?/gi, "<br />")
    : undefined;

  return (
    <section className="py-8 lg:py-14 bg-white">
      <Container>
        <div className="flex flex-col items-center gap-8 lg:gap-12">
          {heading && (
            <HeadingTwo className="text-center text-black max-w-4xl">
              {heading}
            </HeadingTwo>
          )}

          <div className="flex flex-col lg:flex-row items-center lg:items-center gap-10 lg:gap-16 w-full">
            {image && (
              <div className="w-full lg:w-1/2">
                <div className="relative max-w-xl mx-auto lg:mx-0">
                  <div className="relative rounded-[32px] overflow-hidden ">
                    <Image
                      src={image}
                      alt={imageAlt ?? heading ?? "Treatment illustration"}
                      width={560}
                      height={420}
                      className="w-full h-full object-cover"
                      quality={100}
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="w-full lg:w-1/2 space-y-4 text-center lg:text-left text-base text-black/80 leading-relaxed">
              {normalizedDescription && (
                <div
                  className="[&_p]:m-0 [&_p]:text-inherit [&_p]:leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: normalizedDescription }}
                />
              )}

              {hasCta && (
                <div className="pt-2 flex justify-center lg:justify-start">
                  <Button href={ctaLink!} bg="secondary">
                    {ctaText}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default TreatmentCenterHighlight;



