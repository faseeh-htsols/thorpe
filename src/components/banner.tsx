"use client";
import React, { useEffect, useState } from "react";
import Container from "@/components/container";
import HeadingOne from "@/components/heading-one";
import Button from "@/components/button";
import { BannerData } from "@/constant";
import Link from "next/link";

interface BannerProps {
  pageKey: string;
}

const Banner: React.FC<BannerProps> = ({ pageKey }) => {
  // Get the banner data for the current page
  const bannerData = BannerData[pageKey];
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  if (!bannerData) {
    return null;
  }

  return (
    <div
      style={{ backgroundImage: `url(${bannerData.backgroundImage})` }}
      className="bg-cover bg-bottom py-[200px] pb-[150px] lg:pb-[250px] text-white"
    >
      <Container>
        <div
          className={`lg:w-[678px] transition-all duration-700 ease-out ${
            animate ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"
          }`}
        >
          {bannerData.tagline && (
            <p className="bg-secondary text-wite p-2 rounded-full w-fit mb-6 text-center lg:text-left">
              {bannerData.tagline}
            </p>
          )}
          <HeadingOne className="mb-6">{bannerData.title}</HeadingOne>
          {bannerData.description && (
            <div className="border-l-4 text-[20px] border-white ps-5 mb-6">
              <p>{bannerData.description}</p>
            </div>
          )}
          {((bannerData.buttonText && bannerData.buttonLink) ||
            (bannerData.phoneNumber && bannerData.phoneLink)) && (
            <div className="flex flex-wrap items-center gap-4">
              {bannerData.buttonText && bannerData.buttonLink && (
                <Button href={bannerData.buttonLink} bg="secondary">
                  {bannerData.buttonText}
                </Button>
              )}
              {bannerData.phoneNumber && bannerData.phoneLink && (
                <Button href={bannerData.phoneLink} bg="transparent" numberIcon>
                  {bannerData.phoneNumber}
                </Button>
              )}
            </div>
          )}
          {bannerData.breadcrumbs && (
            <div className="flex items-center gap-2 mt-4 lg:flex-no-wrap flex-wrap">
              {bannerData.breadcrumbs.map((item, index) => (
                <React.Fragment key={index}>
                  {index > 0 && <span className="text-white">›</span>}
                  {item.link ? (
                    <Link
                      href={item.link}
                      className="text-white hover:text-secondary"
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <span className="text-white">{item.name}</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          )}
        </div>
      </Container>
    </div>
  );
};

export default Banner;
