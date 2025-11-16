"use client";

import Button from "@/components/button";
import Container from "@/components/container";
import HeadingTwo from "@/components/heading-two";
import { WHY_THORPE } from "@/constant";
import parse from "html-react-parser";
import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const WhyThorpe = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const imageEl = imageWrapperRef.current;
      const imageContainerEl = imageContainerRef.current;

      if (imageEl) {
        gsap.set(imageEl, {
          clipPath: "inset(15% 15% 15% 15%)",
          scale: 1.1,
        });
      }

      if (imageEl && imageContainerEl) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: imageContainerEl,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        });

        tl.to(imageEl, {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.6,
          ease: "power3.out",
        }).to(
          imageEl,
          {
            scale: 1,
            duration: 0.3,
            ease: "power3.out",
          },
          "-=0.3"
        );
      }
      const fadeInElements = gsap.utils.toArray<HTMLElement>(".fade-in-up");

      fadeInElements.forEach((element) => {
        gsap.fromTo(
          element,
          {
            opacity: 0,
            y: 30,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 80%",
              end: "bottom 20%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <div className="py-5" ref={containerRef}>
      <Container>
        <div className="flex flex-col lg:flex-row justify-end relative lg:gap-0 gap-4">
          <div className="relative lg:absolute lg:left-0 rounded-xl text-center z-10 lg:top-1/2 px-12 py-12 bg-tertiary lg:-translate-y-1/2 lg:w-[55%]">
            <HeadingTwo className="mb-4 text-center fade-in-up">
              {parse(WHY_THORPE.heading)}
            </HeadingTwo>
            <div className="flex flex-col gap-4 mb-4">
              {WHY_THORPE.paras.map((item, index) => (
                <p key={index} className="fade-in-up">
                  {item}
                </p>
              ))}
            </div>
            <div className="flex justify-center fade-in-up">
              <Button href={WHY_THORPE.btnLink} bg="secondary">
                {WHY_THORPE.btnContent}
              </Button>
            </div>
          </div>
          <div className="p-6 relative lg:w-[62%]" ref={imageContainerRef}>
            <div className="absolute top-0 left-0 w-[80%] border border-secondary rounded-2xl h-[80%]" />
            <div className="absolute bottom-0 right-0 w-[80%] border border-secondary rounded-2xl h-[80%]" />
            <div
              ref={imageWrapperRef}
              className="relative overflow-hidden rounded-2xl will-change-transform"
            >
              <Image
                src={WHY_THORPE.image}
                width={1000}
                height={1000}
                quality={100}
                alt={WHY_THORPE.heading}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default WhyThorpe;
