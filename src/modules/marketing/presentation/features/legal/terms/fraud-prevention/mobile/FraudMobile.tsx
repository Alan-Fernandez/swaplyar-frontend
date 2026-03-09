import { mockTexts } from "@/src/modules/marketing/infrastructure/data/mockFraudPrev";
import Link from 'next/link';
import { cn } from '@/src/modules/shared/infrastructure/utils/utils';

interface FraudMobileProps {
  handleButtonClick: (arg: number) => void;
  selectedTextIndex: number;
  isAnimating: boolean;
}

const FraudMobile: React.FC<FraudMobileProps> = ({ selectedTextIndex, handleButtonClick, isAnimating }) => (
  <section className="flex w-full flex-col items-start gap-8 md:hidden">
    {/* Todos los botones del menú arriba */}
    <div className="flex w-full flex-col gap-3">
      {mockTexts.map((item, key) => (
        <button
          key={key}
          className={cn(
            "flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition-all duration-200",
            "font-titleFont text-lg",
            selectedTextIndex === key
              ? "bg-azul-m-500/10 text-azul-m-500 dark:bg-marfil-50/10 dark:text-marfil-50 font-semibold"
              : "text-atracita-700 bg-white/50 border border-atracita-100 dark:bg-white/5 dark:border-white/10 dark:text-marfil-200"
          )}
          onClick={() => handleButtonClick(key)}
        >
          <span className={cn(
            "h-1.5 w-1.5 rounded-full transition-all duration-200",
            selectedTextIndex === key ? "bg-azul-m-500 dark:bg-marfil-50" : "bg-transparent"
          )} />
          {item.button}
        </button>
      ))}
    </div>

    {/* Contenido seleccionado abajo */}
    {selectedTextIndex !== null && (
      <section className="flex w-full flex-col items-start gap-4">
        <h2 className="w-full border-b border-atracita-200 pb-2 font-titleFont text-2xl font-semibold text-atracita-900 dark:border-white/10 dark:text-marfil-50">
          {mockTexts[selectedTextIndex]?.mainTitle}
        </h2>
        <article
          className={cn(
            "w-full transition-all duration-500 ease-in-out",
            isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0',
            "rounded-2xl p-5",
            "liquid-glass"
          )}
        >
          {mockTexts[selectedTextIndex]?.items.map((it, index) => (
            <div key={index} className="flex flex-col gap-3 mb-6 last:mb-0">
              <h3 className="font-titleFont text-lg font-semibold text-azul-m-500 dark:text-azul-m-200">
                {it.title}
              </h3>
              <p className="font-textFont font-light text-atracita-800 dark:text-marfil-100 leading-relaxed text-sm">
                {it.text}
              </p>
              {it.links?.map((link, idx) => (
                <Link
                  key={idx}
                  href={link.link || '#'}
                  className="mt-1 inline-flex items-center font-textFont font-medium text-sm text-azul-m-500 hover:underline dark:text-azul-m-200"
                >
                  {link.text}
                </Link>
              ))}
              {it.list && (
                <ul className="mt-2 list-disc pl-5 space-y-1">
                  {it.list.map((item, idx) => (
                    <li key={idx} className="font-textFont font-light text-atracita-800 dark:text-marfil-100 text-sm">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </article>
      </section>
    )}
  </section>
);

export default FraudMobile;
