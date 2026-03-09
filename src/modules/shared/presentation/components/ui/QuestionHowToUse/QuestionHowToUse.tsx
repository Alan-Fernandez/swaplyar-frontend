'use client';

import React, { useState } from 'react';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import useQuestion from '@/src/modules/shared/application/hooks/useQuestion';
import SkeletonQuestions from '@/src/modules/shared/presentation/feedback/SkeletonQuestions/SkeletonQuestions';
import Link from 'next/link';
import { Button } from '@/src/modules/shared/presentation/components/ui/Button';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';

const FAQItem = ({
  question,
  isOpen,
  onClick,
  isDark,
}: {
  question: { title: string; description?: string; descripcion?: string };
  isOpen: boolean;
  onClick: () => void;
  isDark: boolean;
}) => {
  return (
    <div
      className={clsx(
        'group relative w-full overflow-hidden transition-colors duration-300',
        // Top border with clamped width (legacy style preservation)
        'after:absolute after:left-0 after:right-[clamp(50px,12vw,60px)] after:top-0 after:h-[1px]',
        isDark ? 'after:bg-[#ebe7e0]' : 'after:bg-[#012A8E]',
      )}
    >
      <button
        type="button"
        onClick={onClick}
        className={clsx(
          'flex w-full items-center justify-between p-4 text-left transition-colors duration-200 hover:bg-transparent',
        )}
      >
        <span
          className={clsx(
            'font-textFont text-[21px] transition-colors duration-300',
            isOpen ? 'font-semibold' : 'font-light',
            isDark
              ? isOpen
                ? 'text-marfil'
                : 'text-marfil group-hover:text-marfil' // Using Marfil for closed per request.
              : isOpen
                ? 'text-custom-blue-800'
                : 'text-atracita group-hover:text-custom-blue-800',
          )}
        >
          {question.title}
        </span>

        {/* Icon wrapper with circular background logic from original */}
        <div
          className={clsx(
            'flex h-10 w-10 min-w-[40px] items-center justify-center rounded-full transition-colors duration-300',
            isOpen
              ? isDark
                ? 'bg-custom-grayD-600'
                : 'bg-custom-blue-800'
              : !isDark
                ? 'bg-custom-grayD-200 group-hover:bg-custom-blue'
                : 'bg-custom-grayD-800 group-hover:bg-custom-grayD-600',
          )}
        >
          <motion.div
            initial={false}
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="flex items-center justify-center"
          >
            <ChevronDown
              className={clsx(
                'size-8 transition-colors duration-300',
                isDark
                  ? 'text-custom-grayD-500 group-hover:text-custom-whiteD'
                  : isOpen
                    ? 'text-custom-whiteD'
                    : 'text-custom-blue-300 group-hover:text-custom-whiteD',
                // Override for open state specific colors
                isOpen && isDark && 'text-custom-whiteD',
              )}
            />
          </motion.div>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial="collapsed"
            animate="open"
            exit="collapsed"
            variants={{
              open: { opacity: 1, height: 'auto' },
              collapsed: { opacity: 0, height: 0 },
            }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div
              className={clsx(
                'flex flex-col items-center justify-center px-4 pb-4',
                isDark ? 'text-custom-whiteD' : 'text-custom-grayD',
              )}
            >
              <div
                className={clsx(
                  'w-[90%] rounded-2xl p-4 text-left font-textFont',
                  isDark ? 'bg-[#4b4b4b]' : 'bg-[#eeeae3]', // matching rgba values from original
                )}
              >
                {question.description || question.descripcion}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const QuestionHowToUse = () => {
  const { isDark } = useDarkTheme();
  const { questions = [], loading } = useQuestion();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const uniqueQuestions = questions.filter(
    (question, index, self) => index === self.findIndex((q) => q.title === question.title),
  );

  const handleToggle = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <main
      className={clsx(
        'relative mx-auto flex w-[clamp(320px,92vw,1026px)] flex-col items-center justify-center gap-10 px-4 transition-all duration-300 md:mb-[50px] md:px-8 lg:mb-[50px] lg2:px-4',
        isDark ? 'text-custom-whiteD' : 'text-custom-grayD',
      )}
    >
      <header className="w-full text-center text-[36px]">
        <h2 className="font-titleFont font-semibold">Todo lo que necesitas saber antes de usar SwaplyAr</h2>
      </header>

      <section className="flex w-full flex-col gap-6">
        {loading ? (
          <SkeletonQuestions />
        ) : uniqueQuestions.length > 0 ? (
          uniqueQuestions.map((dato, index) => (
            <FAQItem
              key={dato.id ?? index}
              question={dato}
              isOpen={expandedIndex === index}
              onClick={() => handleToggle(index)}
              isDark={isDark}
            />
          ))
        ) : (
          <p className="py-6 text-center font-textFont text-lg">No hay preguntas disponibles por el momento.</p>
        )}
      </section>

      <div className="flex w-full flex-col justify-between gap-4 md:flex-row md:items-center">
        <p className="font-textFont text-lg">¿Tenés más dudas?</p>

        <Button asChild variant="glass" size="responsive" className="w-[280px] md:w-[320px] lg:w-[380px]">
          <Link href="/es/centro-de-ayuda/preguntas-frecuentes">Ir a Preguntas Frecuentes</Link>
        </Button>
      </div>
    </main>
  );
};

export default QuestionHowToUse;
