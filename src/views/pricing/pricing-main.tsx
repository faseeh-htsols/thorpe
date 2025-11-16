"use client";

import React from "react";
import Banner from "@/components/banner";
import Container from "@/components/container";
import { FEES } from "@/constant";
import HeadingTwo from "@/components/heading-two";

const PricingMain = () => {
  return (
    <div>
      <Banner pageKey="pricing" />
      <Container>
        <div className="py-4">
          <div className="flex items-center justify-center my-10 mb-14">
            <div className="flex-1 h-px bg-primary max-w-2xl"></div>
            <HeadingTwo className=" text-center px-8">Private Fees</HeadingTwo>
            <div className="flex-1 h-px bg-primary max-w-2xl"></div>
          </div>

          <div className="space-y-16">
            {FEES.map((category, index) => {
              const headerColors = ["bg-primary", "bg-secondary"];
              const headerColor = headerColors[index % headerColors.length];
              const rows =
                category.data?.filter((item) => Boolean(item.treatment)) ?? [];

              if (!rows.length) {
                return null;
              }

              return (
                <div key={category.name ?? index} className="relative">
                  <div className="rounded-xl border border-black bg-white overflow-hidden">
                    <div className="divide-y divide-black">
                      {rows.map((item, rowIndex) => {
                        const rowPadding =
                          rowIndex === 0
                            ? "pt-6 pb-4"
                            : rowIndex === rows.length - 1
                            ? "pt-4 pb-6"
                            : "py-4";

                        return (
                          <div
                            key={`${category.name}-${rowIndex}`}
                            className="grid grid-cols-[minmax(0,1fr)_110px] sm:grid-cols-[minmax(0,1fr)_160px] bg-white"
                          >
                            <div
                              className={`px-6 text-gray-800 text-left ${rowPadding} max-sm:text-sm`}
                            >
                              {item.treatment}
                            </div>
                            <div
                              className={`px-6 border-l border-black text-right text-gray-800 font-medium whitespace-nowrap tabular-nums ${rowPadding} max-sm:text-sm`}
                            >
                              {item.price}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <div className="absolute left-1/2 -translate-x-1/2 -top-6 z-10">
                    <div
                      className={`inline-block rounded-md px-6 py-2 text-lg font-semibold text-white shadow-sm whitespace-nowrap max-sm:text-sm max-sm:px-3 ${headerColor}`}
                    >
                      {category.name}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="pt-5">
            <ul className="space-y-2 text-secondary list-disc pl-5">
              <li>
                Prices do not include scale & polish or radiographs. First
                visits usually involve a minimum of 2 x-rays at an additional
                cost
              </li>
              <li>
                Prices do not include scale & polish, fluoride or radiographs
              </li>
            </ul>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default PricingMain;
