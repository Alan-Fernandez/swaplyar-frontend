import { mockTexts } from "@/src/modules/marketing/infrastructure/data/mockFraudPrev";
import Link from 'next/link';
import { cn } from '@/src/modules/shared/infrastructure/utils/utils';

interface FraudDesktopProps {
  handleButtonClick: (arg: number) => void;
  selectedTextIndex: number;
  isAnimating: boolean;
}

const FraudDesktop: React.FC<FraudDesktopProps> = ({ selectedTextIndex, handleButtonClick, isAnimating }) => {
  return (
    <section className="pointer-events-none flex w-full max-w-[1204px] scale-95 flex-col gap-8 opacity-0 transition-all duration-500 ease-in-out md:pointer-events-auto md:scale-100 md:opacity-100 lg:flex-row lg:gap-12">
      {/* Columna izquierda – botones */}
      <article className="flex w-full scale-95 select-none flex-col items-start gap-4 opacity-0 transition-all duration-500 ease-in-out md:scale-100 md:opacity-100 lg:w-[350px] shrink-0">
        {mockTexts.map((mock, key) => (
          <button
            key={key}
            className={cn(
              "flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition-all duration-200",
              "font-titleFont text-lg font-medium",
              selectedTextIndex === key
                ? "bg-azul-m-500/10 text-azul-m-500 dark:bg-marfil-50/10 dark:text-marfil-50 font-semibold"
                : "text-atracita-700 hover:bg-gray-100 dark:text-marfil-200 dark:hover:bg-white/5"
            )}
            onClick={() => handleButtonClick(key)}
          >
            <span className={cn(
              "h-1.5 w-1.5 rounded-full transition-all duration-200",
              selectedTextIndex === key ? "bg-azul-m-500 dark:bg-marfil-50" : "bg-transparent group-hover:bg-atracita-300"
            )} />
            {mock.button}
          </button>
        ))}
      </article>

      {/* Columna derecha – contenido */}
      <article className="flex w-full flex-1 scale-95 flex-col items-start gap-6 opacity-0 transition-all duration-500 ease-in-out md:scale-100 md:opacity-100">
        <h2 className="w-full border-b border-atracita-200 pb-4 font-titleFont text-3xl font-semibold text-atracita-900 dark:border-white/10 dark:text-marfil-50">
          {mockTexts[selectedTextIndex]?.mainTitle}
        </h2>

        {selectedTextIndex !== null ? (
          <section
            className={cn(
              "w-full transition-all duration-500 ease-in-out",
              isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0',
              "rounded-3xl p-6 lg:p-8",
              "liquid-glass" // Using global class for consistent style
            )}
          >
            {mockTexts[selectedTextIndex]?.items.map((it, index) => (
              <div key={index} className="flex flex-col gap-3 mb-6 last:mb-0">
                <h3 className="font-titleFont text-xl font-semibold text-azul-m-500 dark:text-azul-m-200">
                  {it.title}
                </h3>
                <p className="font-textFont font-light text-atracita-800 dark:text-marfil-100 leading-relaxed">
                  {it.text}
                </p>

                {it.links?.map((link, idx) => (
                  <Link
                    key={idx}
                    href={link.link || '#'}
                    className="mt-1 inline-flex items-center font-textFont font-medium text-azul-m-500 hover:underline dark:text-azul-m-200"
                  >
                    {link.text}
                  </Link>
                ))}

                {it.list && (
                  <ul className="mt-2 list-disc pl-5 space-y-1">
                    {it.list.map((item, idx) => (
                      <li key={idx} className="font-textFont font-light text-atracita-800 dark:text-marfil-100">
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        ) : (
          <p className="font-textFont text-atracita-600 dark:text-marfil-200">
            Selecciona una opción para ver más detalles.
          </p>
        )}
      </article>
    </section>
  );
};

export default FraudDesktop;
