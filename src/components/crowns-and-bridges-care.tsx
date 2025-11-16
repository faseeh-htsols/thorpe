import Button from "@/components/button";
import Container from "@/components/container";
import HeadingTwo from "@/components/heading-two";
import Image from "next/image";
import Link from "next/link";

type CareContent = {
  heading?: string;
  description?: string;
  phoneNumber?: string;
  phoneLink?: string;
  image?: string;
  imageLink?: string;
};

type CrownsAndBridgesCareProps = {
  content: CareContent;
};

const CrownsAndBridgesCare = ({ content }: CrownsAndBridgesCareProps) => {
  const { heading, description, phoneNumber, phoneLink, image, imageLink } =
    content;
  const headingHtml = heading ? { __html: heading } : null;

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="pointer-events-none absolute inset-0" aria-hidden />
      <Container>
        <div className="relative pt-5  lg:pt-5">
          <div className="mx-auto max-w-3xl space-y-6 text-center">
            {image && (
              <div className="mx-auto w-full max-w-xs">
                {imageLink ? (
                  <Link
                    href={imageLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block"
                  >
                    <div className="rounded-[32px] bg-white shadow-[0_0_30px_rgba(225,29,153,0.35)] transition-transform duration-300 ease-out group-hover:scale-[1.04] group-hover:shadow-[0_0_40px_rgba(225,29,153,0.45)]">
                      <div className="relative overflow-hidden rounded-[32px]">
                        <Image
                          src={image}
                          alt={heading ?? "Dental care visual"}
                          width={320}
                          height={160}
                          className="w-full h-auto object-contain transition-transform duration-300 ease-out group-hover:scale-105"
                        />
                      </div>
                    </div>
                  </Link>
                ) : (
                  <div className="rounded-[32px] bg-white shadow-[0_0_30px_rgba(225,29,153,0.35)]">
                    <div className="relative overflow-hidden rounded-[32px]">
                      <Image
                        src={image}
                        alt={heading ?? "Dental care visual"}
                        width={320}
                        height={160}
                        className="w-full h-auto object-contain"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}
            {headingHtml && (
              <HeadingTwo className="text-center text-primary">
                <span dangerouslySetInnerHTML={headingHtml}></span>
              </HeadingTwo>
            )}
            {description && (
              <p
                className="text-base leading-relaxed text-black/80"
                dangerouslySetInnerHTML={{ __html: description }}
              />
            )}
            {phoneLink && phoneNumber && (
              <div className="flex justify-center">
                <Button href={phoneLink} bg="secondary" numberIcon>
                  {phoneNumber}
                </Button>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default CrownsAndBridgesCare;

