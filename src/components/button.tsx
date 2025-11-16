"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";

const Button = ({
  href,
  children,
  notIcon,
  bg,
  numberIcon = false,
  hoverBg, // optional override for hover background/border
  className, // Added className prop
}: {
  href: string;
  children: React.ReactNode;
  notIcon?: boolean;
  bg: "secondary" | "primary" | "transparent";
  numberIcon?: boolean;
  hoverBg?: "primary" | "secondary" | "transparent";
  className?: string; // Added className prop
}) => {
  const iconSrc = numberIcon ? "/call-navbar.svg" : "/btn-primary.svg";
  const iconAlt = numberIcon ? "phone icon" : "arrow";

  const hoverClasses =
    hoverBg === "primary"
      ? "group-hover:bg-primary group-hover:border-primary"
      : hoverBg === "secondary"
      ? "group-hover:bg-secondary group-hover:border-secondary"
      : hoverBg === "transparent"
      ? "group-hover:bg-transparent group-hover:border-white"
      : "";

  return (
    <Link
      href={href}
      className={`relative overflow-hidden group py-1 px-1 ${
        notIcon ? "px-3" : "ps-3"
      } rounded-full border transition-colors duration-300 ${
        bg === "secondary" ? "bg-secondary border-secondary" : ""
      } ${bg === "primary" ? "bg-primary border-primary" : ""} ${
        bg === "transparent"
          ? "bg-transparent border-white hover:bg-primary hover:border-primary group-hover:bg-primary group-hover:border-primary"
          : ""
      } ${hoverClasses} flex w-fit items-center text-white gap-3 ${className}`} // Add custom className
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0.5 bottom-0.5 right-0.5 z-0 rounded-full bg-white transition-all duration-300 ${
          notIcon ? "hidden" : "left-[calc(100%-3rem)] group-hover:left-0.5"
        }`}
      />
      <span className="relative z-10 text-lg font-medium text-white transition-colors duration-300 group-hover:text-secondary">
        {children}
      </span>
      {!notIcon && (
        <span className="relative z-10 bg-white shrink-0 w-[40px] h-[40px] flex justify-center items-center rounded-full">
          <Image
            src={iconSrc}
            alt={iconAlt}
            width={20}
            height={20}
            className="w-[17px] h-[21px]"
          />
        </span>
      )}
    </Link>
  );
};

export default Button;
