import Image from "next/image";

export function Sponsorships() {
  return (
    <section
      className="w-full max-w-none bg-sponsorship flex flex-col items-center justify-center py-5
      my-10 md:my-20"
    >
      <span className="uppercase font-bold text-[#041947] opacity-90">
        mais de 1k + confiam no nosso trabalho
      </span>
      <div className="flex justify-center flex-col sm:flex-row gap-5 md:gap-10 my-5">
        {[
          "/companies/fortune.svg",
          "/companies/microsoft.svg",
          "/companies/entrepreneur-2.svg",
        ].map((company: any, index) => (
          <Image
            key={index + "company"}
            src={company}
            alt={`imagem de empresa patrocinadora`}
            className="h-[20px] object-contain"
            width={40}
            height={20}
          />
        ))}
      </div>
    </section>
  );
}
