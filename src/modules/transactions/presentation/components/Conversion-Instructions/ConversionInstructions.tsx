import Counter from '@/src/modules/marketing/presentation/components/Counter/Counter';
import TransactionCalculator from '@/src/modules/transactions/presentation/components/calculator/TransactionCalculator';

const ConversionInstructions = () => {
  return (
    <section className="flex w-full max-w-7xl flex-col items-center justify-start gap-4 space-y-4 px-0 py-0 navbar-desktop:flex-row navbar-desktop:items-start navbar-desktop:justify-between navbar-desktop:space-x-4 navbar-desktop:space-y-0 navbar-desktop:py-5">
      <article className="steps flex w-full flex-1 flex-col items-start pt-6 md:pt-8 navbar-desktop:max-w-[590px]">
        <h1
          style={{ fontFamily: 'var(--font-open-sans)' }}
          className="font-titleFont text-3xl/[120%] font-normal text-atracita dark:text-darkText md:text-[38px]/[120%]"
        >
          Envía y recibe dinero de billeteras virtuales y criptomonedas
        </h1>
        <Counter />
        <p className="font-textFont text-2xl text-atracita dark:text-darkText">
          <span className="font-bold">operaciones realizadas con éxito</span> respaldan nuestra eficiencia y seguridad.
        </p>
      </article>
      <aside className="flex-1 max-sm:w-full">
        <TransactionCalculator />
      </aside>
    </section>
  );
};

export default ConversionInstructions;
