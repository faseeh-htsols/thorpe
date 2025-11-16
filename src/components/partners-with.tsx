"use client";

import { useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { Autoplay } from "swiper/modules"; // v9+ modules API
import { PARTNERS_WITH } from "@/constant";

const PartnersWith = () => {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <div className="py-10">
      <Swiper
        className="w-full"
        modules={[Autoplay]}
        onSwiper={(s) => (swiperRef.current = s)}
        spaceBetween={24}
        slidesPerView={2}
        breakpoints={{
          600: { slidesPerView: 2 },
          768: { slidesPerView: 4 },
          1024: { slidesPerView: 6 },
        }}
        loop
        autoplay={{ delay: 1800, disableOnInteraction: false }}
        speed={600}
      >
        {PARTNERS_WITH.map((item, index) => (
          <SwiperSlide
            key={index}
            className="px-5 flex items-center justify-center"
          >
            <Image
              src={item.src}
              alt={item.alt}
              width={2000}
              height={2000}
              className="w-48 h-auto "
              quality={100}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default PartnersWith;
