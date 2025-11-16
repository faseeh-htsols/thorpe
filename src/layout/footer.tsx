import Container from "@/components/container";
import { FOOTER_LINKS } from "@/constant";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function Footer() {
  const contactItems = [
    {
      imgSrc: "/phone-footer.svg",
      imgAlt: "phone",
      title: "Phone No",
      desc: "0114 245 7561",
      href: "tel:01142457561",
    },
    {
      imgSrc: "/email-footer.svg",
      imgAlt: "phone",
      title: "E-Mail:",
      desc: "enquiries@thorpehesleydp.co.uk",
      href: "mailto:enquiries@thorpehesleydp.co.uk",
    },
    {
      imgSrc: "/clock-footer.svg",
      imgAlt: "phone",
      title: "Business Hours:",
      desc: "Mon - Fri: 08:00am - 05:30pm<br/>Bank Holidays & Weekends: Closed",
    },
    {
      imgSrc: "/location-footer.svg",
      imgAlt: "phone",
      title: "Location",
      desc: "Sough Hall Avenue, Thorpe Hesley, Rotherham South Yorkshire, S61 2QP",
    },
  ];
  return (
    <div className='bg-[url("/footer-bg.png")] relative bg-cover mt-4 text-white'>
      <Container>
        <div className="pt-48 ">
          <div className="flex justify-center flex-col gap-10">
            <div className="w-full sm:w-[60%] md:w-[40%] lg:w-[30%] mx-auto">
              <Image
                src={"/footer-logo.png"}
                height={1000}
                width={1000}
                alt="footer logo"
                className="w-full h-auto"
              />
            </div>
            <div>
              <p className="text-center text-base font-light max-w-[1110px] mx-auto">
                Providing NHS and private treatments for decades
              </p>
            </div>
          </div>
          <div className="flex flex-row gap-3 flex-wrap justify-center lg:justify-between py-5 border-b items-center border-white">
            <div>
              <ul className="flex text-base justify-center flex-row flex-wrap lg:flex-nowrap gap-4 lg:gap-10">
                <li>
                  <Link href="/" className="hover:underline">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/about-us" className="hover:underline">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/about-us/team" className="hover:underline">
                    Meet The Team
                  </Link>
                </li>
                <li>
                  <Link href="/smile-gallery" className="hover:underline">
                    Smile Gallery
                  </Link>
                </li>
                <li>
                  <Link href="/fees" className="hover:underline">
                    Fees
                  </Link>
                </li>
                <li>
                  <Link href="/contact-us" className="hover:underline">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
            <div className="flex gap-2">
              <Link
                href={
                  "https://www.facebook.com/p/Thorpe-Hesley-Dental-Practice-Rotherham-100084515931701/"
                }
                target="_blank"
                className=""
              >
                <Image
                  src={"/facebook.svg"}
                  alt="insta"
                  width={50}
                  height={50}
                  className="cursor-pointer "
                  quality={100}
                />
              </Link>
              <Link
                href={"https://www.instagram.com/thorpehesleydentalpractice/"}
                target="_blank"
                className=""
              >
                <Image
                  src={"/insta-footer.svg"}
                  alt="insta"
                  width={50}
                  height={50}
                  className="cursor-pointer "
                  quality={100}
                />
              </Link>
            </div>
          </div>
          <div className="py-10 border-b border-white flex flex-wrap justify-between lg:flex-row gap-5">
            {contactItems.map((item, idx) => (
              <div
                key={idx}
                className={`${
                  idx === 0
                    ? "md:w-[48%] lg:w-[18%]"
                    : idx === 1
                    ? "md:w-[48%] lg:w-[25%]"
                    : idx === 2
                    ? "md:w-[48%] lg:w-[27%]"
                    : "md:w-[48%] lg:w-[25%]"
                } flex gap-5 items-center`}
              >
                <div className="p-3 border border-white rounded-full shrink-0">
                  <Image
                    src={item.imgSrc}
                    alt={item.imgAlt}
                    width={30}
                    height={30}
                    className="object-contain w-[20px] h-[20px]"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-lg">{item.title}</p>
                  {item.href && item.desc && (
                    <Link
                      href={item.href}
                      className="text-sm font-light hover:underline transition-all duration-200"
                      dangerouslySetInnerHTML={{ __html: item.desc }}
                    />
                  )}
                  {!item.href && (
                    <p
                      className="text-sm font-light"
                      dangerouslySetInnerHTML={{ __html: item.desc }}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col lg:flex-row gap-3 items-center justify-between py-5">
            <p className="text-sm lg:text-xs xl:text-sm lowercase">
              © 2025 Thorpe Hesley Dental Centre - All Rights Reserved / Site
              Last Updated 23/09/2025 <br /> Site Designed{" "}
              <span className="whitespace-nowrap">
                &amp; Maintained By{" "}
                <Link
                  href="https://www.smile-mc.co.uk/"
                  target="_blank"
                  className="hover:text-secondary cursor-pointer transition-colors"
                >
                  Smile Marketing &amp; Consultancy
                </Link>
              </span>
            </p>
            <ul className="flex flex-row justify-center flex-nowrap gap-2 sm:gap-4 md:gap-6 items-center text-[12px]  text-secondary">
              {FOOTER_LINKS.map((item) => (
                <li key={item.name} className="flex-shrink">
                  <Link href={item.link} className="whitespace-nowrap">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default Footer;
