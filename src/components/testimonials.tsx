"use client";

import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";

import Container from "@/components/container";
import HeadingTwo from "@/components/heading-two";
import { TESTIMONIALS } from "@/constant";
import { Autoplay } from "swiper/modules";

const Testimonials = ({ bg }: { bg?: boolean }) => {
  const swiperRef = useRef<SwiperType | null>(null);
  return (
    <div
      className={`py-6 lg:py-9 ${
        bg ? "bg-[url(/meet-team-bg.png)] bg-cover" : " "
      }`}>
      <Container>
        <div className="mb-5">
          <p className="text-2xl font-semibold text-center mb-4 text-primary">
            {TESTIMONIALS.heading}
          </p>
          <HeadingTwo className="text-center font-primary">
            {TESTIMONIALS.para}
          </HeadingTwo>
        </div>
        <div className="w-full testimonial-swiper">
          <Swiper
            modules={[Autoplay]}
            loop={true}
            autoplay={{
              delay: 3000, // time between slides
              disableOnInteraction: false, // keep autoplay after manual nav
              pauseOnMouseEnter: true, // pause on hover (desktop)
            }}
            speed={600}
            onSwiper={(s) => (swiperRef.current = s)}
            spaceBetween={24} // gap between slides
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 1 }, // sm
              768: { slidesPerView: 2 }, // md
              1024: { slidesPerView: 3 }, // lg+
            }}
            // Optional:
            // loop
            // grabCursor
          >
            {TESTIMONIALS.testimonials.map((item, index) => (
              <SwiperSlide key={`${item.name}-${index}`}>
                <div className="p-4 pb-6 relative">
                  <div className="inner-test relative px-4 py-7 pb-8 ">
                    <h3 className="font-semibold text-xl mb-5">{item.name}</h3>
                    <p className="">{item.para}</p>
                    <div className="absolute top-3 right-7 arrows">
                      <svg
                        width="57"
                        height="41"
                        viewBox="0 0 57 41"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg">
                        <path d="M25.0283 15.6342C25.0283 6.06226 19.5382 0 11.949 0C4.84419 0 0 4.94553 0 11.965C0 18.9844 4.68272 22.9728 10.4958 22.9728C12.272 22.9728 13.7252 22.6537 15.017 22.1751C15.017 27.7588 10.0113 32.0661 3.06799 33.3424V41C15.9858 39.4047 25.0283 29.035 25.0283 15.6342ZM57 15.6342C57 6.06226 51.5099 0 43.9207 0C36.8159 0 31.9717 4.94553 31.9717 11.965C31.9717 18.9844 36.4929 22.9728 42.306 22.9728C44.0822 22.9728 45.5354 22.6537 46.8272 22.1751C46.8272 27.7588 41.983 32.0661 35.0397 33.3424V41C47.9575 39.4047 57 29.035 57 15.6342Z" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute w-full left-0 bottom-0 h-[50%] rounded-2xl bg-secondary"></div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              className="border border-black group hover:border-secondary hover:bg-secondary rounded-md w-[30px] h-[30px] flex justify-center items-center cursor-pointer"
              aria-label="Previous">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-[20px] h-[15px]">
                <path
                  d="M15 8L1 8M1 8L8 15M1 8L8 1"
                  stroke="#262626"
                  className="group-hover:stroke-white"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              className="border border-black hover:border-secondary hover:bg-secondary group rounded-md p-1  w-[30px] h-[30px] flex justify-center items-center cursor-pointer"
              aria-label="Next">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-[20px] h-[20px]">
                <path
                  d="M5 12H19"
                  stroke="black"
                  className="group-hover:stroke-white"
                />
                <path
                  d="M12 5L19 12L12 19"
                  stroke="black"
                  className="group-hover:stroke-white"
                />
              </svg>
            </button>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Testimonials;
