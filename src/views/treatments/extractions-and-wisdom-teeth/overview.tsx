import Button from "@/components/button";
import Container from "@/components/container";
import HeadingTwo from "@/components/heading-two";
import Image from "next/image";
import { EXTRACTIONS_AND_WISDOM_TEETH_CONTENT } from "@/constant";

const ExtractionsOverview = () => {
  const { heading, paragraphs, cta, image } = EXTRACTIONS_AND_WISDOM_TEETH_CONTENT;

  return (
    <section >
      <Container>
        <div className="flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-16">
          <div className="w-full lg:w-1/2 space-y-6">
            <HeadingTwo className="text-black lg:text-left text-center">{heading}</HeadingTwo>
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-base text-black/80 leading-relaxed">
                {paragraph}
              </p>
            ))}
            {cta && (
              <div className="pt-2 lg:block flex justify-center">
                <Button href={cta.href} bg="secondary">
                  {cta.text}
                </Button>
              </div>
            )}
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
                  alt={heading}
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
  );
};

export default ExtractionsOverview;
