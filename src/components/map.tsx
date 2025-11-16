import React from "react";
import Container from "./container";

const Map = () => {
  return (
    <div className="py-5 lg:py-10">
      <Container>
        <div className="w-full h-[60vh] relative ">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19005.85159649926!2d-1.4568228667380645!3d53.455386682595936!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487979fce0d6d20b%3A0x9a968364bda6c08d!2sThorpe%20Hesley%20Surgery!5e0!3m2!1sen!2s!4v1757839842529!5m2!1sen!2s"
            width="600"
            height="450"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 w-full h-full rounded-2xl"
          ></iframe>
        </div>
      </Container>
    </div>
  );
};

export default Map;
