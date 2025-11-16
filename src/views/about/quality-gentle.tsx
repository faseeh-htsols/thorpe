import Button from "@/components/button";
import Container from "@/components/container";
import HeadingTwo from "@/components/heading-two";
import Image from "next/image";
import React from "react";

const QualityGentle = () => {
  return (
    <div className="py-3 lg:py-3">
      <Container>
        <div className="mb-8">
          <HeadingTwo className="text-center">
            Quality, Gentle and Caring Dentistry
          </HeadingTwo>
        </div>
        <div className="text-center mb-5">
          <p className="mb-4">
            At Thorpe Hesley Dental Care, we pride ourselves on service and
            patient care. The team at Thorpe Hesley understand that choosing a
            dentist is a relationship that can last for many years, which has an
            essential influence on your overall health and self-confidence.
            Whether you are looking for affordable general dental care for the
            whole family or for cosmetic dentistry you can rely on – we&apos;re
            here to help. Established for decades, at Thorpe Hesley Dental, we
            are passionate about providing accessible NHS dentistry and a wide
            choice of cosmetic dental treatments to help patients look after and
            make the most of their smiles. 
          </p>
          <p>
            From our helpful, friendly, and knowledgeable reception team to our
            experienced and caring dentists, our policy is to ensure that time
            is spent to understand every patient&apos;s unique needs and provide
            a lifetime of oral health and wellness for you and your family.
          </p>
        </div>
        <div className="flex justify-center mb-5">
          <Button href="/contact-us" bg="secondary">
            Book Your Appointment
          </Button>
        </div>
        <div>
          <Image
            src={"/quality-gentle.png"}
            alt="image"
            width={1000}
            height={1000}
            quality={100}
            className="w-full lg:h-[400px] lg:object-contain"
          />
        </div>
      </Container>
    </div>
  );
};

export default QualityGentle;
