"use client";

import { useState } from "react";
import Container from "@/components/container";
import HeadingTwo from "@/components/heading-two";

type FAQItem = {
  question: string;
  answer: string;
};

type FAQGridProps = {
  heading: string;
  items: FAQItem[];
};

const FAQGrid = ({ heading, items }: FAQGridProps) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  const hasOddCount = items.length % 2 === 1;

  return (
    <section className="pt-5 lg:pt-10 bg-white">
      <Container>
        <div className="max-w-5xl mx-auto text-center mb-12">
          <HeadingTwo className="text-secondary">{heading}</HeadingTwo>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {items.map((item, index) => {
            const isOpen = activeIndex === index;
            const isSingleInLastRow = hasOddCount && index === items.length - 1;

            return (
              <div
                key={item.question}
                className={`border border-black/10 rounded-2xl bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg ${
                  isSingleInLastRow
                    ? "md:col-span-2 md:max-w-xl md:mx-auto"
                    : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  className="w-full  cursor-pointer text-left px-6 py-5 flex items-start justify-between gap-4"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-lg text-black">
                    {item.question}
                  </span>
                  <span
                    className={`mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-primary text-primary text-sm transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                    aria-hidden
                  >
                    +
                  </span>
                </button>
                <div
                  className={`px-6 text-sm text-black/80 leading-relaxed transition-all duration-300 ease-out ${
                    isOpen
                      ? "max-h-[320px] opacity-100 pb-5"
                      : "max-h-0 opacity-0 pb-0"
                  }`}
                  style={{ overflow: "hidden" }}
                >
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default FAQGrid;
