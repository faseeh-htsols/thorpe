"use client";

import { useEffect, useRef, useState } from "react";
import Container from "@/components/container";
import HeadingTwo from "@/components/heading-two";
import Image from "next/image";
import Button from "@/components/button";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

type AccordionItem = {
  title: string;
  description: string;
  image?: string;
};

type TreatmentAccordionContent = {
  intro?: {
    heading?: string;
    description?: string;
    subDescription?: string;
  };
  types?: {
    heading?: string;
    description?: string;
    items?: AccordionItem[];
  };
  image?: string;
  cta?: {
    text: string;
    href: string;
  };
};

type TreatmentAccordionSectionProps = {
  content: TreatmentAccordionContent;
  className?: string;
};

let gsapRegistered = false;

if (typeof window !== "undefined" && !gsapRegistered) {
  gsap.registerPlugin(useGSAP);
  gsapRegistered = true;
}

const TreatmentAccordionSection = ({
  content,
  className,
}: TreatmentAccordionSectionProps) => {
  const introContent = content.intro ?? {};
  const typesContent = content.types ?? {};
  const items = typesContent.items ?? [];
  const hasTypesIntro = Boolean(
    typesContent.heading || typesContent.description
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const imageAlt =
    introContent.heading ?? typesContent.heading ?? "Dental treatment";
  const panelsRef = useRef<(HTMLDivElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imageRefs = useRef<(HTMLImageElement | null)[]>([]);
  const prevIndexRef = useRef(0);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  useEffect(() => {
    if (!panelsRef.current.length) return;

    panelsRef.current.forEach((panel, index) => {
      if (!panel) return;

      if (activeIndex === index) {
        gsap.to(panel, {
          height: "auto",
          duration: 0.4,
          ease: "power2.out",
        });
      } else {
        gsap.to(panel, {
          height: 0,
          duration: 0.4,
          ease: "power2.in",
        });
      }
    });
  }, [activeIndex]);

  const accordionImages = items.map(
    (item) => item.image ?? content.image ?? null
  );
  const hasAccordionImages = accordionImages.every(
    (src): src is string => typeof src === "string" && src.length > 0
  );

  useEffect(() => {
    setActiveIndex(0);
    prevIndexRef.current = 0;
  }, [items.length]);

  useEffect(() => {
    imageRefs.current = imageRefs.current.slice(0, items.length);
    return () => {
      timelineRef.current?.kill();
    };
  }, [items.length]);

  useGSAP(
    () => {
      if (!hasAccordionImages) return;
      imageRefs.current.forEach((img, index) => {
        if (!img) return;
        gsap.set(img, {
          xPercent: index === 0 ? 0 : -110,
          opacity: index === 0 ? 1 : 0,
          zIndex: index === 0 ? 2 : 1,
        });
      });
      prevIndexRef.current = 0;
    },
    { scope: containerRef, dependencies: [items.length, hasAccordionImages] }
  );

  useEffect(() => {
    if (!hasAccordionImages) return;

    const prevIndex = prevIndexRef.current;
    if (prevIndex === activeIndex) return;

    const incoming = imageRefs.current[activeIndex];
    const outgoing = imageRefs.current[prevIndex];

    if (!incoming && !outgoing) {
      prevIndexRef.current = activeIndex;
      return;
    }

    timelineRef.current?.kill();
    const tl = gsap.timeline({
      defaults: { duration: 0.3, ease: "power3.inOut" },
    });
    timelineRef.current = tl;

    if (incoming) {
      tl.set(incoming, { xPercent: -110, opacity: 0, zIndex: 2 });
    }
    if (outgoing) {
      tl.set(outgoing, { xPercent: 0, opacity: 1, zIndex: 1 });
    }

    if (outgoing) {
      tl.to(outgoing, { xPercent: 0, opacity: 0.2, force3D: true }, 0);
    }
    if (incoming) {
      tl.to(incoming, { xPercent: 0, opacity: 1, force3D: true }, 0);
    }

    tl.eventCallback("onComplete", () => {
      if (outgoing) {
        gsap.set(outgoing, { xPercent: 110, opacity: 0, zIndex: 1 });
      }
      prevIndexRef.current = activeIndex;
      timelineRef.current = null;
    });

    return () => {
      tl.kill();
    };
  }, [activeIndex, hasAccordionImages]);

  const handleActivate = (index: number) => {
    if (index === activeIndex) return;
    setActiveIndex(index);
  };

  return (
    <section className={`py-6  ${className ?? ""}`}>
      <Container>
        {(introContent.heading ||
          introContent.description ||
          introContent.subDescription) && (
          <div className="max-w-3xl mx-auto text-center space-y-6">
            {introContent.heading && (
              <HeadingTwo className="text-center text-black">
                {introContent.heading}
              </HeadingTwo>
            )}
            {introContent.description && (
              <p
                className="text-base text-black/80 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: introContent.description }}
              ></p>
            )}
            {introContent.subDescription && (
              <p className="text-base text-black/70 leading-relaxed">
                {introContent.subDescription}
              </p>
            )}
          </div>
        )}

        {items.length > 0 && (
          <div className="mt-4">
            {hasTypesIntro && (
              <div className="text-center mb-12">
                <h3 className="flex flex-col bg-primary text-white rounded-2xl px-10 py-5 text-2xl font-semibold shadow-md w-full">
                  {typesContent.heading && <span>{typesContent.heading}</span>}
                  {typesContent.description && (
                    <span className="mt-2 text-sm font-normal text-white/90">
                      {typesContent.description}
                    </span>
                  )}
                </h3>
              </div>
            )}

            <div className="flex flex-col lg:flex-row gap-10 lg:gap-12 items-start">
              <div className="flex-1">
                {items.map((item, index) => {
                  const isActive = activeIndex === index;
                  const circleClasses = isActive
                    ? "bg-secondary text-white shadow-md"
                    : "bg-white text-secondary border border-secondary/40";

                  return (
                    <div key={item.title} className="flex gap-5 lg:gap-6">
                      <div className="flex flex-col items-center">
                        <button
                          type="button"
                          onClick={() => handleActivate(index)}
                          className={`w-12 cursor-pointer h-12 rounded-full flex items-center justify-center font-semibold transition-colors duration-200 ${circleClasses}`}
                          aria-pressed={isActive}
                        >
                          {index + 1}
                        </button>
                        {index < items.length - 1 && (
                          <span
                            className="w-px flex-1 bg-secondary/20"
                            aria-hidden
                          />
                        )}
                      </div>

                      <div className="flex-1 pb-8">
                        <button
                          type="button"
                          onClick={() => handleActivate(index)}
                          className={`text-left  cursor-pointer w-full font-semibold text-lg transition-colors duration-200 ${
                            isActive ? "text-primary" : "text-black"
                          }`}
                        >
                          {item.title}
                        </button>
                        <div
                          className={`overflow-hidden transition-[max-height] duration-300 ease-out ${
                            isActive ? "mt-3" : "mt-0"
                          }`}
                          ref={(el) => {
                            if (el) panelsRef.current[index] = el;
                          }}
                          // style={{ maxHeight: isActive ? "250px" : "0px" }}
                        >
                          <p className="text-sm text-black/80 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {content.cta && (
                  <div className="mt-8 lg:block flex justify-center">
                    <Button href={content.cta.href} bg="secondary">
                      {content.cta.text}
                    </Button>
                  </div>
                )}
              </div>

              {hasAccordionImages ? (
                <div className="flex-1 w-full">
                  <div className="rounded-3xl overflow-hidden shadow-lg max-w-md ml-auto">
                    <div
                      ref={containerRef}
                      className="relative w-full min-h-[360px]"
                    >
                      {accordionImages.map((src, index) => (
                        <Image
                          key={`${items[index]?.title ?? index}-visual`}
                          ref={(node) => {
                            imageRefs.current[index] = node;
                          }}
                          src={src}
                          alt={items[index]?.title ?? imageAlt}
                          fill
                          sizes="(min-width: 1024px) 420px, 100vw"
                          quality={100}
                          priority={index === 0}
                          className="absolute inset-0 h-full w-full object-cover will-change-transform"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ) : content.image ? (
                <div className="flex-1 w-full">
                  <div className="rounded-3xl overflow-hidden shadow-lg max-w-md ml-auto">
                    <Image
                      src={content.image}
                      alt={imageAlt}
                      width={520}
                      height={520}
                      quality={100}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
};

export default TreatmentAccordionSection;
