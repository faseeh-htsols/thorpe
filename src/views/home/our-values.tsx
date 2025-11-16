"use client";

import Container from "@/components/container";
import HeadingTwo from "@/components/heading-two";
import { OUR_VALUES } from "@/constant";
import Image from "next/image";
import React, { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type AnimatedLinkProps = {
  href: string;
  children: React.ReactNode;
};

const AnimatedUnderlineLink = ({ href, children }: AnimatedLinkProps) => {
  const underlineRef = useRef<HTMLSpanElement>(null);

  React.useEffect(() => {
    if (underlineRef.current) {
      gsap.set(underlineRef.current, { transformOrigin: "left", scaleX: 1 });
    }
  }, []);

  const handleEnter = () => {
    if (!underlineRef.current) return;
    gsap.to(underlineRef.current, {
      scaleX: 0,
      transformOrigin: "right",
      duration: 0.5,
      ease: "power2.out",
    });
  };

  const handleLeave = () => {
    if (!underlineRef.current) return;
    gsap.to(underlineRef.current, {
      scaleX: 1,
      transformOrigin: "left",
      duration: 0.5,
      ease: "power2.in",
    });
  };

  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}>
      <span className="relative inline-block pb-[2px]">
        {children}
        <span
          ref={underlineRef}
          className="absolute left-0 bottom-0 h-[1px] w-full bg-white"
        />
      </span>
      <Image
        src={"/arrow-right.svg"}
        width={20}
        height={20}
        alt="arrow"
        className="w-[18px] h-[18px] -rotate-45"
      />
    </Link>
  );
};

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
            delay: i * 0.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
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
            {OUR_VALUES.heading}
          </HeadingTwo>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-1">
          {OUR_VALUES.data.map((item, i) => (
            <div
              key={item.name}
              ref={(el) => setCardRef(el, i)}
              className="bg-white/10 shadow-[0_4px_4px_0_rgba(0,0,0,0.12)] flex flex-col gap-4 text-white rounded-t-full p-4 pt-7 transition-all duration-75 hover:bg-secondary will-change-transform mx-10 lg:mx-0">
              <div className="flex justify-center">
                <Image
                  src={item.image}
                  height={60}
                  width={60}
                  alt={item.name}
                  className="w-[50px] h-[50px]"
                />
              </div>
              <h3 className="text-lg text-center font-semibold">{item.name}</h3>
              <p className="text-center">{item.para}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center text-white">
          <AnimatedUnderlineLink href="/about-us">
            Read More
          </AnimatedUnderlineLink>
        </div>
      </Container>
    </div>
  );
};

export default OurValues;
