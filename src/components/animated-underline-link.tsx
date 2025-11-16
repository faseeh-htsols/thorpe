"use client";

import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import React, { useEffect, useRef } from "react";

type AnimatedLinkProps = {
  href: string;
  children: React.ReactNode;
  underlineClassName?: string; // e.g. "bg-white" or "bg-[#31B57B]"
  showArrow?: boolean;         // toggle arrow icon
  arrowClassName?: string;     // rotate/size tweaks
    className?: string;      // <- NEW: classes on the <Link>
   textClassName?: string;
};

export default function AnimatedUnderlineLink({
  href,
  children,
  underlineClassName,
  showArrow = false,
  arrowClassName = "w-[18px] h-[18px] -rotate-45",
   className,
  textClassName,
}: AnimatedLinkProps) {
  const underlineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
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
      className={["inline-flex items-center gap-2", className].filter(Boolean).join(" ")}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
<span className={["relative inline-block pb-[2px]", textClassName].filter(Boolean).join(" ")}>
        {children}
        <span
          ref={underlineRef}
          className={`absolute left-0 bottom-0 h-[3px] w-full ${underlineClassName ?? "bg-current"}`}
        />
      </span>
      {showArrow && (
        <Image
          src="/arrow-right.svg"
          width={20}
          height={20}
          alt=""
          className={arrowClassName}
          aria-hidden
        />
      )}
    </Link>
  );
}
