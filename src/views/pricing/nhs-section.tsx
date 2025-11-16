import React from "react";
import Container from "@/components/container";
import Link from "next/link";

type NHSRow = {
  id: string;
  content: React.ReactNode;
};

const rows: NHSRow[] = [
  {
    id: "contact",
    content: <p>Please contact the practice for further information.</p>,
  },
  {
    id: "more-info",
    content: (
      <p>
        Please click{"  "}
        <Link
          target="_blank"
          href="https://www.nhs.uk/services/dentist/thorpe-hesley-dental-practice/V001794"
          className="text-primary underline">
          here
        </Link>{" "}
        for more information
      </p>
    ),
  },
];

const NHSSection = () => {
  return (
    <Container>
      <section className="mt-12">
        <div className="w-full rounded-xl border border-black overflow-hidden">
          <header className="bg-secondary text-white text-center py-5 px-8">
            <h3 className="text-2xl font-semibold">NHS</h3>
          </header>

          <div className="border-t border-black divide-y divide-black text-center px-8">
            {rows.map((row) => (
              <div key={row.id} className="py-6 text-base text-black">
                {row.content}
              </div>
            ))}
          </div>
        </div>
      </section>
    </Container>
  );
};

export default NHSSection;
