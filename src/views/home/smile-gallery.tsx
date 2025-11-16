"use client";

import { useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { Autoplay } from "swiper/modules"; // use v9+ modules API
import Container from "@/components/container";
import HeadingTwo from "@/components/heading-two";
import React from "react";
import { SMILE_GALLERY_HOME } from "@/constant";

const SmileGallery = () => {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <div>
      <div className="bg-tertiary py-10 mb-6">
        <Container>
          <HeadingTwo className="text-center">Smile Gallery</HeadingTwo>
        </Container>
      </div>
      <div className="pb-10">
        <Swiper
          modules={[Autoplay]}
          loop
          onSwiper={(s) => (swiperRef.current = s)}
          spaceBetween={24}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 5 },
          }}
          autoplay={{ delay: 2000, disableOnInteraction: false }}>
          {SMILE_GALLERY_HOME.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="mx-5 lg:mx-0">
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={600}
                  height={600}
                  className="w-full h-auto rounded-xl"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className="bg-tertiary py-10 mb-6"></div>
    </div>
  );
};

export default SmileGallery;
