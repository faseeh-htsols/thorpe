import Container from "@/components/container";
import { TEAM_FULL } from "@/constant";
import Image from "next/image";
import React from "react";

const Team = () => {
  return (
    <div className="pt-6">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-7">
          {TEAM_FULL.map((item) => (
            <div key={item.name} className="flex flex-col">
              <div>
                <Image
                  src={item.image}
                  width={500}
                  height={500}
                  quality={100}
                  className="w-auto h-[500px]"
                  alt={item.name}
                />
              </div>
              <div className="mx-4 grow  -mt-18 relative bg-primary p-6 rounded-xl">
                <h3 className="text-[22px] text-center text-white font-semibold">
                  {item.name}
                </h3>
                <p className="text-xl mb-3 text-center font-semibold text-secondary">
                  {item.designation}
                </p>
                {item.gdc && (
                  <p className="text-white text-center">
                    <a
                      href={`https://olr.gdc-uk.org/SearchRegister/SearchResult?RegistrationNumber=${item.gdc}`}
                    >
                      GDC no.{item.gdc}
                    </a>
                  </p>
                )}
                {item.education && (
                  <p className="text-white text-center">{item.education}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default Team;
