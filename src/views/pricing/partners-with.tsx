"use client";

import { useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { Autoplay } from "swiper/modules";
import { PARTNERS_WITH } from "@/constant";
import Container from "@/components/container";

const PartnersWith = () => {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <Container>
      <div className="py-10">
        <Swiper
          className="w-full"
          modules={[Autoplay]}
          onSwiper={(s) => (swiperRef.current = s)}
          spaceBetween={24}
          slidesPerView={1}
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
                width={300}
                height={120}
                className="mx-auto h-12 md:h-16 w-full object-contain"
                quality={100}
                sizes="(min-width:1024px) 160px, (min-width:768px) 140px, 120px"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </Container>
  );
};

export default PartnersWith;