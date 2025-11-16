import FAQGrid from "@/components/faq-grid";
import { ROOT_CANAL_FAQ } from "@/constant";

const RootCanalFaq = () => {
  return <FAQGrid heading={ROOT_CANAL_FAQ.heading} items={ROOT_CANAL_FAQ.items} />;
};

export default RootCanalFaq;
