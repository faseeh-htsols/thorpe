import Container from "@/components/container";
import HeadingTwo from "@/components/heading-two";
import { ROOT_CANAL_OVERVIEW } from "@/constant";

const RootCanalOverview = () => {
  const { heading, description } = ROOT_CANAL_OVERVIEW;

  return (
    <section className="py-6">
      <Container>
        <div className="max-w-3xl mx-auto space-y-6 text-center">
          <HeadingTwo className="text-black">{heading}</HeadingTwo>
          <p className="text-base text-black/80 leading-relaxed">
            {description}
          </p>
        </div>
      </Container>
    </section>
  );
};

export default RootCanalOverview;
