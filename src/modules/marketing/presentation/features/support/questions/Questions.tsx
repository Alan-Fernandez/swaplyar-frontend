'use client';

import React, { useState } from 'react';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import useQuestion from '@/src/modules/shared/application/hooks/useQuestion';
import FlyerTrabajo from '@/src/modules/marketing/presentation/features/recommendations/FlyerTrabajo/FlyerTrabajo';
import AnimatedBlurredCircles from '@/src/modules/shared/presentation/components/ui/animations/AnimatedBlurredCircles';
import SkeletonQuestions from '@/src/modules/shared/presentation/feedback/SkeletonQuestions/SkeletonQuestions';
import { BannerQuestions } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';

const slugify = (text: string) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .normalize('NFD') // decompose accents
    .replace(/[\u0300-\u036f]/g, '') // remove accents
    .replace(/[^a-z0-9 -]/g, '') // remove invalid chars
    .replace(/\s+/g, '-') // replace spaces with -
    .replace(/-+/g, '-'); // collapse dashes
};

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
  const questionId = slugify(question.title);

  return (
    <div
      id={questionId}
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
        aria-expanded={isOpen}
        aria-controls={`answer-${questionId}`}
        className={clsx(
          'flex w-full items-center justify-between p-4 text-left transition-colors duration-200 hover:bg-transparent',
        )}
      >
        <h3
          className={clsx(
            'font-titleFont text-[21px] transition-colors duration-300',
            isOpen ? 'font-semibold' : 'font-light',
            isDark
              ? isOpen
                ? 'text-marfil'
                : 'text-marfil group-hover:text-marfil'
              : isOpen
                ? 'text-custom-blue-800'
                : 'text-atracita group-hover:text-custom-blue-800',
          )}
        >
          {question.title}
        </h3>

        {/* Icon wrapper with circular background logic */}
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
            id={`answer-${questionId}`}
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
                  'w-[90%] rounded-2xl p-4 text-left font-textFont leading-relaxed',
                  isDark ? 'bg-[#4b4b4b]' : 'bg-[#eeeae3]',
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

const FrequentlyQuestions = () => {
  const { questions = [] } = useQuestion({ force: true, path: '/questions', minCount: 11, scope: 'faq' });
  const { isDark } = useDarkTheme();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const uniqueQuestions = Array.isArray(questions)
    ? questions.filter(
      (q, i, self) =>
        i ===
        self.findIndex(
          (x) =>
            String(x.id) === String(q.id) ||
            (typeof x.title === 'string' &&
              typeof q.title === 'string' &&
              x.title.trim().toLowerCase() === q.title.trim().toLowerCase()),
        ),
    )
    : [];

  const handleToggle = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: uniqueQuestions.map((q) => ({
      '@type': 'Question',
      name: q.title,
      acceptedAnswer: {
        '@type': 'Answer',
        text: q.description || q.descripcion || '',
      },
    })),
  };

  return (
    <main
      className={clsx(
        'relative flex w-full flex-col items-center justify-center',
        isDark ? 'text-custom-whiteD' : 'text-custom-grayD',
      )}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <AnimatedBlurredCircles tope={'top-[20px]'} />

      <header className={'mb-10 mt-10 text-center text-4xl lg:mt-20'}>
        <p
          style={{ fontFamily: 'var(--font-open-sans)' }}
          className="font-titleFont text-3xl font-normal md:text-[38px]"
        >
          Preguntas Frecuentes
        </p>
      </header>

      {/* Main Container tailored to match QuestionHowToUse layout but with uniqueQuestions */}
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-24">
        {uniqueQuestions.length > 0 ? (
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
          <SkeletonQuestions />
        )}
      </section>

      <section className="hidden h-auto w-full md:block">
        <FlyerTrabajo href="" imageSrc={BannerQuestions} />
      </section>
    </main>
  );
};

export default FrequentlyQuestions;
