import Container from "@/components/container";
import { ROOT_CANAL_SYMPTOMS } from "@/constant";
import Image from "next/image";

const RootCanalSymptoms = () => {
  const { description, points, footer } = ROOT_CANAL_SYMPTOMS;

  return (
    <section className="py-16 lg:py-20 bg-secondary/5">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <p className="text-xl text-black font-bold mb-4">{description}</p>
            <ol className="space-y-3 list-decimal list-inside text-black/80 text-base">
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ol>
            {footer && (
              <p className="text-base text-black/80 leading-relaxed">{footer}</p>
            )}
          </div>
          <div className="flex justify-center">
            <Image
              src="/roots.png"
              alt="Dentist explaining root canal symptoms"
              width={640}
              height={480}
              className="w-full max-w-[480px] rounded-3xl shadow-lg object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default RootCanalSymptoms;
