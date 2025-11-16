"use client";
import Button from "@/components/button";
import Container from "@/components/container";
import HeadingTwo from "@/components/heading-two";
import { MEET_THE_TEAM } from "@/constant";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay } from "swiper/modules";

const MeetTeam = () => {
  const [active, setActive] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <div className="py-10 bg-[url(/meet-team-bg.png)]">
      <Container>
        <div className="mb-10">
          <HeadingTwo className="text-center mb-4">
            {MEET_THE_TEAM.heading}
          </HeadingTwo>
          <div className="flex justify-center">
            <Button
              href={MEET_THE_TEAM.link}
              bg="secondary"
              notIcon
              hoverBg="primary"
              className="hover:bg-primary">
              {MEET_THE_TEAM.btn}
            </Button>
          </div>
        </div>
        <Swiper
          modules={[Autoplay]}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          loop
          spaceBetween={16}
          slidesPerView={1}
          breakpoints={{
            768: {
              slidesPerView: 1,
            },
            1024: {
              slidesPerView: 5,
            },
          }}>
          {MEET_THE_TEAM.teamMembers.map((item, index) => {
            const isActive = isMobile || index === active;
            return (
              <SwiperSlide
                key={item.name}
                onMouseEnter={() => !isMobile && setActive(index)}>
                <div className="px-4 flex justify-center">
                  <Image
                    src={item.image}
                    width={600}
                    height={600}
                    className="aspect-square rounded-full object-cover"
                    alt={item.name}
                    quality={100}
                  />
                </div>
                <div
                  className={`px-3 pt-24 pb-5 rounded-2xl -mt-18 transition-all duration-150 ${
                    isActive ? "bg-primary" : "bg-transparent"
                  }`}>
                  <h3
                    className={`font-semibold text-[20px] text-center transition-all duration-150 ${
                      isActive ? "text-white" : "text-primary"
                    }`}>
                    {item.name}
                  </h3>
                  <p
                    className={`font-semibold text-center mb-3 text-lg transition-all duration-150 text-secondary ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}>
                    {item.position}
                  </p>
                  {(item.gdc || item.education) && (
                    <p
                      className={`text-center text-white transition-all duration-150 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}>
                      <a
                        href={`https://olr.gdc-uk.org/SearchRegister/SearchResult?RegistrationNumber=${item.gdc}`}
                        target="_blank">
                        GDC no.{item.gdc}
                        <br />
                      </a>
                      {item.education && item.education}
                    </p>
                  )}
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </Container>
    </div>
  );
};

export default MeetTeam;
