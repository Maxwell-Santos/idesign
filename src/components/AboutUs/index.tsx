import Image from "next/image";

export function AboutUs() {
  return (
    <section id="about">
      <div className="py-10 md:py-20 flex items-center">
        <div className="flex-1">
          <h2>Sobre nós</h2>
          <span>
            Na BeautyInside, temos orgulho de nossos valores
            <br />- serviço, integridade, e excelência.
          </span>
        </div>

        <button
          className="py-3 px-7 hover:shadow-md shadow-xl text-button transition-all 
        hover:translate-y-1"
        >
          Ver mais
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-4 ">
        <div className="grid grid-cols-2 grid-rows-2 gap-3 flex-1">
          <div className="about">
            <h3>1.</h3>
            <h3>Quem somos</h3>
            <p>
              A BeautyInside é apaixonada por criar espaços funcionais e
              esteticamente agradáveis
            </p>
          </div>

          <div className="about">
            <h3>2.</h3>
            <h3>O que fazemos</h3>
            <p>
              Transformamos ambientes, trazendo beleza, conforto e
              funcionalidade para cada projeto
            </p>
          </div>

          <div className="about">
            <h3>3.</h3>
            <h3>Como somamos com sua casa</h3>
            <p>Use our multimedia lecturers, videos, and coaching sessions</p>
          </div>

          <div className="about">
            <h3>4.</h3>
            <h3>Criando uma história de sucesso</h3>
            <p>
              With access to online learning resources anyone can transform.
            </p>
          </div>
        </div>

        <div className="flex flex-1 gap-4">
          <div className="frame">
            <div className="a relative">
              <Image
                src={"/assets/int1.jpg"}
                alt=""
                blurDataURL="/assets/int1.jpg"
                placeholder="blur"
                height={300}
                width={300}
              />
            </div>
            <div className="b relative">
              <Image
                src={"/assets/int2.jpg"}
                blurDataURL="/assets/int2.jpg"
                alt=""
                placeholder="blur"
                height={400}
                width={300}
                // fill
              />
            </div>
          </div>

          <div className="frame">
            <div className="b relative">
              <Image
                src={"/assets/int3.jpg"}
                blurDataURL="/assets/int3.jpg"
                alt=""
                placeholder="blur"
                height={400}
                width={300}
              />
            </div>
            <div className="a relative">
              <Image
                src={"/assets/int4.jpg"}
                blurDataURL="/assets/int4.jpg"
                alt=""
                placeholder="blur"
                height={300}
                width={300}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
