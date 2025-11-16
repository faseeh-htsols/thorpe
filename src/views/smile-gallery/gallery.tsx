"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Container from "@/components/container";
import HeadingTwo from "@/components/heading-two";
import {
  SMILE_GALLERY_CATEGORIES,
  type SmileGalleryCategory,
} from "@/constant";

type SlideDirection = "next" | "prev";
const AUTO_SLIDE_INTERVAL_MS = 5000;

const SmileGallerySection = () => {
  return (
    <section className="py-5">
      <Container>
        <div className="flex flex-col gap-12 lg:gap-16">
          {SMILE_GALLERY_CATEGORIES.map((category) => (
            <SmileGalleryCategoryCard key={category.id} category={category} />
          ))}
        </div>
      </Container>
    </section>
  );
};

const SmileGalleryCategoryCard = ({
  category,
}: {
  category: SmileGalleryCategory;
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<SlideDirection>("next");
  const [isInitial, setIsInitial] = useState(true);

  const totalSlides = Math.min(
    category.beforeImages.length,
    category.afterImages.length
  );

  useEffect(() => {
    setIsInitial(false);
  }, []);

  useEffect(() => {
    if (totalSlides <= 1) return;
    const intervalId = window.setInterval(() => {
      setDirection("next");
      setCurrentIndex((prevIndex) => (prevIndex + 1) % totalSlides);
    }, AUTO_SLIDE_INTERVAL_MS);
    return () => window.clearInterval(intervalId);
  }, [totalSlides]);

  if (totalSlides === 0) return null;

  const goPrevious = () => {
    setDirection("prev");
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goNext = () => {
    setDirection("next");
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  const beforeSrc = category.beforeImages[currentIndex];
  const afterSrc = category.afterImages[currentIndex];

  return (
    <article className="bg-white p-6 md:p-10">
      <header className="mb-8 text-center">
        <HeadingTwo className="text-[28px] font-semibold text-black md:text-[40px]">
          {category.title}
        </HeadingTwo>
      </header>
      <div className="flex flex-col items-center justify-center gap-6 md:flex-row md:gap-10">
        <GalleryNavButton
          icon="left"
          onClick={goPrevious}
          ariaLabel={`See previous ${category.title} transformation`}
          className="hidden md:flex"
        />

        <div className="relative w-full rounded-[10px] border-2 border-[#0F5157] bg-[rgba(243,243,243,1)] p-4 md:p-6">
          <div className="relative grid gap-4 md:grid-cols-2 md:gap-6">
            <div
              aria-hidden="true"
              className="absolute top-0 hidden h-full w-px -translate-x-1/2 md:block"
            />
            <GalleryImage
              src={beforeSrc}
              alt={`${category.title} before smile`}
              label="Before"
              direction={direction}
              shouldAnimate={!isInitial}
            />
            <GalleryImage
              src={afterSrc}
              alt={`${category.title} after smile`}
              label="After"
              labelColor="primary"
              cornerLabel="After"
              direction={direction}
              shouldAnimate={!isInitial}
            />
          </div>

          <div className="absolute left-1/2 top-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 md:flex">
            <div className="flex h-[86px] w-[86px] items-center justify-center rounded-full border-4 border-[#0F5157] bg-white text-[#0F5157]">
              <span className="flex items-center gap-0 leading-none">
                <span className="text-2xl font-bold">V</span>
                {/* sharp slash */}
                <span
                  aria-hidden
                  className="block h-10 w-[2px] rotate-[12deg] rounded-[1px] bg-[#0F5157]"
                />
                <span className="text-2xl font-bold">S</span>
              </span>
            </div>
          </div>
        </div>

        <GalleryNavButton
          icon="right"
          onClick={goNext}
          ariaLabel={`See next ${category.title} transformation`}
          className="hidden md:flex"
        />

        <div className="mt-4 flex w-full items-center justify-center gap-6 md:hidden">
          <GalleryNavButton
            icon="left"
            onClick={goPrevious}
            ariaLabel={`See previous ${category.title} transformation`}
          />
          <GalleryNavButton
            icon="right"
            onClick={goNext}
            ariaLabel={`See next ${category.title} transformation`}
          />
        </div>
      </div>
    </article>
  );
};

const GalleryNavButton = ({
  icon,
  onClick,
  ariaLabel,
  className,
}: {
  icon: "left" | "right";
  onClick: () => void;
  ariaLabel: string;
  className?: string;
}) => {
  const iconSrc = icon === "left" ? "/smile-left.svg" : "/smile-right.svg";
  const buttonClassName = [
    "group flex h-[48px] w-[48px] flex-shrink-0 items-center justify-center rounded-full border-2 border-[#0F5157] bg-white transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary cursor-pointer",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={buttonClassName}
    >
      <Image
        src={iconSrc}
        alt=""
        width={20}
        height={20}
        className="transition duration-200"
      />
    </button>
  );
};

const GalleryImage = ({
  src,
  alt,
  label,
  labelColor = "secondary",
  direction,
  shouldAnimate,
}: {
  src: string;
  alt: string;
  label: string;
  labelColor?: "primary" | "secondary";
  cornerLabel?: string;
  direction: SlideDirection;
  shouldAnimate: boolean;
}) => {
  const labelClassName =
    labelColor === "primary" ? "bg-primary" : "bg-secondary";

  const animationClass = shouldAnimate
    ? direction === "next"
      ? "slideLeft"
      : "slideRight"
    : "";

  return (
    <div
      key={`${src}-${direction}`}
      className={`relative rounded-[10px] border border-[#0F5157]/30 bg-white shadow-[0_18px_40px_rgba(14,99,86,0.08)] ${animationClass}`}
    >
      <div className="overflow-hidden rounded-[10px]">
        <Image
          src={src}
          alt={alt}
          width={1448}
          height={726}
          className="w-full h-auto"
          quality={100}
        />
      </div>
      <span
        className={`absolute bottom-0 right-6 z-10 translate-y-1/2 rounded-r-[10px] rounded-t-none px-6 py-2 text-sm font-semibold uppercase tracking-wide text-white ${labelClassName}`}
      >
        {label}
      </span>
      {label === "Before" && (
        <div className="pointer-events-none absolute -inset-4.5 z-[1] h-[calc(100%+25px)] w-[calc(100%+35px)] rounded-[10px] bg-[rgba(15,81,87,0.22)] md:-inset-[25px] md:h-[calc(100%+50px)] md:w-[calc(100%+42px)] md:rounded-s-[10px] md:rounded-tr-none md:rounded-br-none"></div>
      )}
    </div>
  );
};

export default SmileGallerySection;
