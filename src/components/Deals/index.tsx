import { MoneyIcon } from "./Icon";

export function Deals() {
  return (
    <section className="py-10 md:py-20">
      <div
        className="w-full h-full 
        flex items-start justify-center gap-10
        flex-col
        md:flex-row"
      >
        <div className="flex-1">
          <h2 className="mb-4">
            O Melhor
            <br />
            para você e seu bolso
          </h2>

          <p>Compras online para vendas no varejo direto ao consumidor</p>
        </div>

        <div className="flex flex-col items-start justify-center w-full xs:space-x-4 flex-1 xs:flex-row">
          <div className="deal">
            <MoneyIcon />
            <span>1.5% cashback</span>
            <p>Cashback ativo para nossos clientes</p>
          </div>
          <div className="deal">
            <MoneyIcon />
            <span>termos de 30-dias</span>
            <p>Até 30 dias assegurados para o seu negócio</p>
          </div>
          <div className="deal">
            <MoneyIcon />
            <span>Save Money</span>
            <p>Compras online para vendas no varejo direto ao consumidor</p>
          </div>
        </div>
      </div>
    </section>
  );
}
