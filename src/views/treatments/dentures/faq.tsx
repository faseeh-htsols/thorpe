import FAQGrid from "@/components/faq-grid";
import { DENTURES_FAQ } from "@/constant";

const DenturesFaq = () => {
  return <FAQGrid heading={DENTURES_FAQ.heading} items={DENTURES_FAQ.items} />;
};

export default DenturesFaq;
