"use client";
import Container from "@/components/container";
import HeadingTwo from "@/components/heading-two";
import { OUR_VALUES_FULL } from "@/constant";
import Image from "next/image";
import React, { useRef } from "react";
import Button from "@/components/button";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const OurValues = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const setCardRef = (el: HTMLDivElement | null, i: number) => {
    cardsRef.current[i] = el;
  };

  useGSAP(
    () => {
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.4,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 100%",
              // markers: true,
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    },
    { scope: containerRef }
  );
  return (
    <div className="bg-primary py-10" ref={containerRef}>
      <Container>
        <div className="mb-8">
          <HeadingTwo className="text-center text-white">
            {OUR_VALUES_FULL.heading}
          </HeadingTwo>
        </div>
        <div className="flex flex-row flex-wrap justify-center gap-8 ">
          {OUR_VALUES_FULL.data.map((item, i) => (
            <div
              key={item.name}
              ref={(el) => setCardRef(el, i)}
              className="bg-white/10 lg:w-[calc(33.33%-22px)] shadow-[0_4px_4px_0_rgba(0,0,0,0.12)] flex flex-col justify-center gap-4 text-white rounded-t-full py-12 min-h-[400px] px-7 pt-7 transition-all duration-75 hover:bg-secondary"
            >
              <div className="flex justify-center ">
                <Image
                  src={item.image}
                  height={60}
                  alt={item.name}
                  width={60}
                  className="w-[50px] h-[50px]"
                />
              </div>
              <h3 className="text-lg text-center font-semibold">{item.name}</h3>
              <p className="text-center">{item.para}</p>
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-10">
          <Button href="/contact-us" bg="secondary">
            Book Your Appointment
          </Button>
        </div>
      </Container>
    </div>
  );
};

export default OurValues;
