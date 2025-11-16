"use client";

import Container from "@/components/container";
import Button from "@/components/button";
import { NAV_ITEMS } from "@/constant";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useLayoutEffect } from "react";
// , useEffect
import Sidebar from "./sidebar";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
gsap.registerPlugin(ScrollTrigger);
const Navbar = () => {
  const pathname = usePathname();
  const [megaMenu, setmegaMenu] = useState(false);
  const [megaMenu2, setmegaMenu2] = useState(false);
  const [dropDown, setDropDown] = useState<boolean | number>(false);
  const navbarRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLDivElement>(null); // eslint-disable-line
  const rowRef = useRef<HTMLDivElement>(null); // the flex row inside <Container>
  const listRef = useRef<HTMLUListElement>(null); // the <ul> with nav items
  const [isSticky, setIsSticky] = useState(false); // eslint-disable-line
  useLayoutEffect(() => {
    const row = rowRef.current;
    const list = listRef.current;
    if (!row || !list) return;
    const compute = () => {
      const pr = row.getBoundingClientRect(); // container row (max-w-[1300px])
      const lr = list.getBoundingClientRect(); // UL
      const wedge = 18; // left arrow width
      const pad = 12; // right padding inside the bar

      // distance from container-left to UL-left (minus wedge)
      const left = Math.max(0, lr.left - pr.left - wedge);

      // distance from UL-right to container-right (plus a small pad)
      const right = Math.max(0, pr.right - lr.right + pad);

      row.style.setProperty("--nav-left", `${left}px`);
      row.style.setProperty("--nav-right", `${right}px`);
    };

    const ro = new ResizeObserver(compute);
    ro.observe(row);
    ro.observe(list);
    window.addEventListener("resize", compute);
    compute();
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", compute);
    };
  }, []);
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: document.documentElement, // Watches the entire page
        start: "top -680px", // Triggers animation when scrolled past 300px
        end: "+1000000000000",
        toggleActions: "play reverse play reverse", // Ensures smooth transition
        onEnter: () => {
          setIsSticky(true);
          setmegaMenu(false);
          setDropDown(false);
        },
        onLeaveBack: () => setIsSticky(false),
        // markers: true, // Debugging (remove in production)
      },
    });

    // Navbar Animation
    tl.from(navbarRef.current, {
      y: -100,
      opacity: 0,
      duration: 1,
      ease: "power2.out",
    }).from(".logo-sec", {
      y: -50,
      opacity: 0,
      duration: 0.5,
      ease: "power2.out",
    });
    // .addLabel("navItemsStart"); // Add label for chaining animations

    // Animate each ".nav-items" sequentially
    // gsap.utils
    //   .toArray<HTMLLIElement>(".nav-items-sec")
    //   .forEach((item, index) => {
    //     tl.from(
    //       item,
    //       {
    //         yPercent: 20,
    //         opacity: 0,
    //         duration: 0.4,
    //         ease: "power2.out",
    //       },
    //       `navItemsStart+=${index * 0.2}` // Stagger animation for each item
    //     );
    //   });
  }, []);

  // useEffect(() => {
  //   const handleScroll = () => {
  //     setIsSticky(window.scrollY > 30);
  //   };

  //   window.addEventListener("scroll", handleScroll);
  //   return () => {
  //     window.removeEventListener("scroll", handleScroll);
  //   };
  // }, []);

  return (
    <header className="relative" ref={mainRef}>
      {/* <Container>
        <div className="mb-7"></div>
      </Container> */}
      <nav
        className={`transiton-all navbar absolute inset-0 w-full bg-transparent py-10 z-30`}
      >
        <Container>
          <div
            className={`flex xl:gap-9 lg:gap-6 items-center justify-between lg:items-stretch relative z-20`}
          >
            <div className={``}>
              <Link href={"/"}>
                <Image
                  src={"/logo.png"}
                  className={`w-[250px] h-auto logo`}
                  // ${isSticky ? "hidden" : "block"}
                  alt="logo"
                  width={300}
                  height={300}
                  priority
                />
              </Link>
              {/* <Image
                src={"/sticky-logo.webp"}
                className={`w-[50px] h-auto ${isSticky ? "block" : "hidden"}`}
                // ${isSticky ? "block" : "hidden"}
                alt="logo"
                width={300}
                height={300}
              /> */}
            </div>
            <ul
              className={`hidden grow lg:flex flex-row lg:items-center justify-between xl:gap-0 lg:gap-2 relative ps-[106px]  text-white`}
            >
              <div className="absolute -top-[29px] left-[59px] bg-secondary h-[139px] w-[1px] rotate-56"></div>
              <div
                className="absolute left-0 h-full w-[300%] bg-white/20 border border-secondary"
                style={{
                  clipPath: "polygon(4% 0, 100% 0, 100% 100%, 0% 100%)",
                }}
              ></div>
              {NAV_ITEMS.map((navItem, upperIndex) => (
                <li
                  key={navItem.name}
                  className={`nav-items py-4 ${
                    navItem.dropdownType == "simple"
                      ? "relative"
                      : navItem.dropdownType !== "mega"
                      ? "flex items-center"
                      : ""
                  } `}
                >
                  {navItem.dropdownType === "mega" ? (
                    <div
                      onMouseOver={() => setmegaMenu(true)}
                      onMouseLeave={() => setmegaMenu(false)}
                      className="hover:cursor-pointer flex items-center h-full"
                    >
                      {navItem.link ? (
                        <Link
                          className="text-white relative py-2"
                          href={navItem.link}
                          onClick={() => setmegaMenu(false)}
                        >
                          {navItem.name}
                        </Link>
                      ) : (
                        <p className="text-white flex gap-1 relative py-2">
                          {navItem.name}
                          <Image
                            src={"/down-arrow.svg"}
                            alt="image"
                            width={30}
                            height={30}
                            className="w-[10px] h-[6px] mt-3"
                          />
                        </p>
                      )}
                      <div
                        className={`top-[60px] z-[1001] absolute left-0 w-full bg-white rounded-2xl shadow-secondary shadow-2xl p-4 transition-all preserve-3d duration-500 ${
                          megaMenu ? "block animate-dropdown" : "hidden"
                        }`}
                        // ${
                        //   isSticky ? "top-[47px]" : "top-[51px]"
                        // }
                      >
                        <div className="grid grid-cols-3">
                          {navItem.subItems.map((item, subItemIndex) => (
                            <div
                              key={item.title}
                              className={`px-6 group ${
                                navItem.subItems.length - 1 === subItemIndex
                                  ? ""
                                  : "border-r border-primary"
                              }`}
                            >
                              {item.link ? (
                                <Link
                                  href={item.link}
                                  onClick={() => setmegaMenu(false)}
                                >
                                  <p
                                    dangerouslySetInnerHTML={{
                                      __html: item.title,
                                    }}
                                    className="uppercase mb-4 text-white"
                                  ></p>
                                </Link>
                              ) : (
                                <p
                                  className={` relative mb-4 text-white text-[18px] font-semibold text-center py-3 bg-secondary transition-all duration-150 group-hover:bg-primary`}
                                >
                                  <span
                                    className={`absolute left-1/2 -bottom-6 -translate-x-1/2 transition-all duration-150 opacity-0 group-hover:opacity-100`}
                                    aria-hidden
                                    style={{
                                      width: 0,
                                      height: 0,
                                      borderLeft: "28px solid transparent",
                                      borderRight: "28px solid transparent",
                                      borderTop: `28px solid  #0F5157`,
                                      filter:
                                        "drop-shadow(0 6px 12px rgba(0,0,0,.15))",
                                    }}
                                  />
                                  {item.title}
                                </p>
                              )}
                              <div className="bg-white w-full h-[1px] mb-4"></div>
                              <ul className="flex flex-col gap-2  ps-4 marker:text-black">
                                {item.navLinks.map((innerItem) => (
                                  <div key={innerItem.name}>
                                    <li>
                                      <Link
                                        href={innerItem.link}
                                        onClick={() => setmegaMenu(false)}
                                        target={
                                          innerItem.link.startsWith("https")
                                            ? "_blank"
                                            : undefined
                                        }
                                        dangerouslySetInnerHTML={{
                                          __html: innerItem.name,
                                        }}
                                        className={`text-primary ${
                                          pathname === innerItem.link
                                            ? "text-secondary"
                                            : ""
                                        } text-sm transition-all duration-200 relative before:content-[''] before:absolute before:left-0 before:bottom-0 before:transition-all before:duration-300 before:h-[1px] before:w-0 before:bg-secondary hover:before:w-full`}
                                      ></Link>
                                    </li>
                                  </div>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : navItem.dropdownType === "simple" ? (
                    <div
                      className="hover:cursor-pointer flex items-center h-full"
                      onMouseOver={() => setDropDown(upperIndex)}
                      onMouseLeave={() => setDropDown(false)}
                    >
                      {navItem.link ? (
                        <Link
                          className="text-white"
                          href={navItem.link}
                          onClick={() => setDropDown(false)}
                        >
                          {navItem.name}
                        </Link>
                      ) : (
                        <p className="text-white flex gap-1">
                          {navItem.name}
                          <Image
                            src={"/down-arrow.svg"}
                            alt="image"
                            width={30}
                            height={30}
                            className="w-[10px] h-[6px] mt-3"
                          />
                        </p>
                      )}
                      <div
                        className={`top-[40px] absolute  left-0 w-[200px] bg-white rounded-2xl shadow-secondary p-4 ${
                          dropDown === upperIndex
                            ? "block animate-dropdown"
                            : "hidden"
                        }`}
                        // ${
                        //   isSticky ? "top-[47px]" : "top-[51px]"
                        // }
                      >
                        <ul className="flex flex-col gap-3">
                          {navItem.subItems.map((item) => (
                            <div key={item.name}>
                              <li className="text-primary text-sm">
                                <Link
                                  href={item.link}
                                  onClick={() => setDropDown(false)}
                                  target={
                                    item.link.startsWith("https")
                                      ? "_blank"
                                      : undefined
                                  }
                                  className={`text-primary ${
                                    pathname === item.link
                                      ? "text-secondary"
                                      : ""
                                  } text-sm transition-all duration-200 relative before:content-[''] before:absolute before:left-0 before:bottom-0 before:transition-all before:duration-300 before:h-[1px] before:w-0 before:bg-secondary hover:before:w-full`}
                                >
                                  {item.name}
                                </Link>
                              </li>
                            </div>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <Link href={navItem.link} className="text-white relative">
                      {navItem.name}
                    </Link>
                  )}
                </li>
              ))}
              <li className="py-4">
                <Button href="tel:01142457561" bg="secondary" numberIcon>
                  0114 245 7561
                </Button>
              </li>
            </ul>
            <div className="lg:hidden block">{!isSticky && <Sidebar />}</div>
          </div>
        </Container>
      </nav>
      <nav
        ref={navbarRef}
        className={`transiton-all 
        navbar  navbar-anim ${
          isSticky ? "fixed top-0 left-0 w-full z-[1000]   p-4" : "hidden"
        }
        `}
        id="navbar"
      >
        <Container>
          <div
            className={`flex xl:gap-9 lg:gap-6 items-center justify-between lg:items-stretch relative z-20 bg-primary shadow-2xl px-5 lg:px-6 rounded-full`}
          >
            <div className={`flex items-center`}>
              <Link href={"/"} className="py-1">
                <Image
                  src={"/logo.png"}
                  className={`w-[250px] h-[60px] object-contain lg:h-auto logo logo-sec`}
                  // ${isSticky ? "hidden" : "block"}
                  alt="logo"
                  width={300}
                  height={300}
                  priority
                />
              </Link>
              {/* <Image
                src={"/sticky-logo.webp"}
                className={`w-[50px] h-auto ${isSticky ? "block" : "hidden"}`}
                // ${isSticky ? "block" : "hidden"}
                alt="logo"
                width={300}
                height={300}
              /> */}
            </div>
            <ul
              className={`hidden grow lg:flex flex-row lg:items-center justify-between xl:gap-0 lg:gap-2 relative ps-[106px]  text-white`}
            >
              {NAV_ITEMS.map((navItem, upperIndex) => (
                <li
                  key={navItem.name}
                  className={`nav-items py-4 ${
                    navItem.dropdownType == "simple"
                      ? "relative"
                      : navItem.dropdownType !== "mega"
                      ? "flex items-center"
                      : ""
                  } `}
                >
                  {navItem.dropdownType === "mega" ? (
                    <div
                      onMouseOver={() => setmegaMenu(true)}
                      onMouseLeave={() => setmegaMenu(false)}
                      className="hover:cursor-pointer flex items-center h-full"
                    >
                      {navItem.link ? (
                        <Link
                          className="text-white relative py-2"
                          href={navItem.link}
                          onClick={() => setmegaMenu(false)}
                        >
                          {navItem.name}
                        </Link>
                      ) : (
                        <p className="text-white flex gap-1 relative py-2">
                          {navItem.name}
                          <Image
                            src={"/down-arrow.svg"}
                            alt="image"
                            width={30}
                            height={30}
                            className="w-[10px] h-[6px] mt-3"
                          />
                        </p>
                      )}
                      <div
                        className={`top-[60px] z-[1001] absolute left-0 w-full bg-white rounded-2xl shadow-secondary shadow-2xl p-4 transition-all preserve-3d duration-500 ${
                          megaMenu ? "block animate-dropdown" : "hidden"
                        }`}
                        // ${
                        //   isSticky ? "top-[47px]" : "top-[51px]"
                        // }
                      >
                        <div className="grid grid-cols-3">
                          {navItem.subItems.map((item, subItemIndex) => (
                            <div
                              key={item.title}
                              className={`px-6 group ${
                                navItem.subItems.length - 1 === subItemIndex
                                  ? ""
                                  : "border-r border-primary"
                              }`}
                            >
                              {item.link ? (
                                <Link
                                  href={item.link}
                                  onClick={() => setmegaMenu(false)}
                                >
                                  <p
                                    dangerouslySetInnerHTML={{
                                      __html: item.title,
                                    }}
                                    className="uppercase mb-4 text-white"
                                  ></p>
                                </Link>
                              ) : (
                                <p
                                  className={` relative mb-4 text-white text-[18px] font-semibold text-center py-3 bg-secondary transition-all duration-150 group-hover:bg-primary`}
                                >
                                  <span
                                    className={`absolute left-1/2 -bottom-6 -translate-x-1/2 transition-all duration-150 opacity-0 group-hover:opacity-100`}
                                    aria-hidden
                                    style={{
                                      width: 0,
                                      height: 0,
                                      borderLeft: "28px solid transparent",
                                      borderRight: "28px solid transparent",
                                      borderTop: `28px solid  #0F5157`,
                                      filter:
                                        "drop-shadow(0 6px 12px rgba(0,0,0,.15))",
                                    }}
                                  />
                                  {item.title}
                                </p>
                              )}
                              <div className="bg-white w-full h-[1px] mb-4"></div>
                              <ul className="flex flex-col gap-2 list list-disc ps-4 marker:text-black">
                                {item.navLinks.map((innerItem) => (
                                  <li key={innerItem.name}>
                                    <Link
                                      href={innerItem.link}
                                      onClick={() => setmegaMenu(false)}
                                      target={
                                        innerItem.link.startsWith("https")
                                          ? "_blank"
                                          : undefined
                                      }
                                      dangerouslySetInnerHTML={{
                                        __html: innerItem.name,
                                      }}
                                      className={`text-primary ${
                                        pathname === innerItem.link
                                          ? "text-secondary"
                                          : ""
                                      } text-sm transition-all duration-200 relative before:content-[''] before:absolute before:left-0 before:bottom-0 before:transition-all before:duration-300 before:h-[1px] before:w-0 before:bg-secondary hover:before:w-full`}
                                    ></Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : navItem.dropdownType === "simple" ? (
                    <div
                      className="hover:cursor-pointer flex items-center h-full"
                      onMouseOver={() => setDropDown(upperIndex)}
                      onMouseLeave={() => setDropDown(false)}
                    >
                      {navItem.link ? (
                        <Link
                          className="text-white"
                          href={navItem.link}
                          onClick={() => setDropDown(false)}
                        >
                          {navItem.name}
                        </Link>
                      ) : (
                        <p className="text-white flex gap-1">
                          {navItem.name}
                          <Image
                            src={"/down-arrow.svg"}
                            alt="image"
                            width={30}
                            height={30}
                            className="w-[10px] h-[6px] mt-3"
                          />
                        </p>
                      )}
                      <div
                        className={`top-[40px] absolute  left-0 w-[200px] bg-white rounded-2xl shadow-secondary p-4 ${
                          dropDown === upperIndex
                            ? "block animate-dropdown"
                            : "hidden"
                        }`}
                        // ${
                        //   isSticky ? "top-[47px]" : "top-[51px]"
                        // }
                      >
                        <ul className="flex flex-col gap-3">
                          {navItem.subItems.map((item) => (
                            <li key={item.name} className="text-black text-sm">
                              <Link
                                href={item.link}
                                onClick={() => setDropDown(false)}
                                target={
                                  item.link.startsWith("https")
                                    ? "_blank"
                                    : undefined
                                }
                                className={`text-primary ${
                                  pathname === item.link ? "text-secondary" : ""
                                } text-sm transition-all duration-200 relative before:content-[''] before:absolute before:left-0 before:bottom-0 before:transition-all before:duration-300 before:h-[1px] before:w-0 before:bg-secondary hover:before:w-full`}
                              >
                                {item.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <Link href={navItem.link} className="text-white relative">
                      {navItem.name}
                    </Link>
                  )}
                </li>
              ))}
              <li className="py-4">
                <Button href="tel:01142457561" bg="secondary" numberIcon>
                  0114 245 7561
                </Button>
              </li>
            </ul>
            <div className="lg:hidden block">
              <Sidebar />
            </div>
          </div>
        </Container>
      </nav>
    </header>
  );
};

export default Navbar;
