import React from "react";
import Container from "@/components/container";

type DenplanRow = {
  label: string;
  price: string;
};

const rows: DenplanRow[] = [
  {
    label: "Cat A (1 examination and 2 hygiene visits a year)",
    price: "£13.25",
  },
  {
    label: "Cat B (2 examination and 2 hygiene visits a year)",
    price: "£17.50",
  },
  {
    label: "Cat C (2 examination and 4 hygiene visits a year)",
    price: "£25.75",
  },
];

const DenplanEssentials = () => {
  return (
    <Container>
      <section className="mt-5=4">
        <div className="w-full rounded-xl border border-black overflow-hidden">
          <header className="bg-primary text-white text-center py-5 px-8">
            <h3 className="text-2xl font-semibold">Denplan Essentials</h3>
          </header>

          <div className="px-8 py-6 text-center text-sm text-black/80">
            <p>
              A great plan covering examinations, hygiene and xrays from £10.50
              a month and providing 10% off additional routine treatments.
              Please ask the team or see the tab at the top for more details.
            </p>
          </div>

          <div className="border-t border-black divide-y divide-black">
            {rows.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[minmax(0,1fr)_140px] sm:grid-cols-[minmax(0,1fr)_160px]"
              >
                <div className="px-6 py-4 text-black text-base sm:text-lg">
                  {row.label}
                </div>
                <div className="px-6 py-4 border-l border-black text-right text-black font-medium tabular-nums">
                  {row.price}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Container>
  );
};

export default DenplanEssentials;
