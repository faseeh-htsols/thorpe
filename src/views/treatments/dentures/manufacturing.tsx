import DentalCrownIndications from "@/components/dental-crown-indications";
import { DENTURES_MANUFACTURING_CONTENT } from "@/constant";

const DenturesManufacturing = () => {
  return (
    <DentalCrownIndications
      content={DENTURES_MANUFACTURING_CONTENT}
      reverseLayout
    />
  );
};

export default DenturesManufacturing;
