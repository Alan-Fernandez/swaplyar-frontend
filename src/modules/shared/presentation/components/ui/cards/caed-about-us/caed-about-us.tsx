// /components/ui/cards/caed-about-us/caed-about-us.tsx

'use client';
import { useState, useEffect, useRef } from 'react';
import { useSwipeable } from 'react-swipeable';
import Image from 'next/image';

import SwipeHands from '../../animations/SwipeHands';
import clsx from 'clsx';
import { useSize } from '@/src/modules/shared/application/hooks/useSize';
import { RefreshCw } from 'lucide-react';

interface CardData {
  src: string;
  alt: string;
  title: string;
  backTitle: string;
  backText: string;
}

interface CaedAboutUsProps {
  cardsData: CardData[];
}

const CaedAboutUs: React.FC<CaedAboutUsProps> = ({ cardsData }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showSwipeHands, setShowSwipeHands] = useState(false);
  const sectionRef = useRef(null);
  const [activeCards, setActiveCards] = useState<{ [key: number]: boolean }>({});
  const { size } = useSize();

  const handleToggle = (index: number) => {
    setActiveCards((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex === cardsData.length - 1 ? 0 : prevIndex + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? cardsData.length - 1 : prevIndex - 1));
  };

  const swipeHandlersMobile = useSwipeable({
    onSwipedLeft: handleNext,
    onSwipedRight: handlePrev,
    preventScrollOnSwipe: true,
    trackMouse: true,
  });

  const isThreeCards = cardsData.length === 3;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowSwipeHands(true);
        }
      },
      { threshold: 1 },
    );

    const currentSectionRef = sectionRef.current;

    if (currentSectionRef) {
      observer.observe(currentSectionRef);
    }

    return () => {
      if (currentSectionRef) {
        observer.unobserve(currentSectionRef);
      }
    };
  }, []);

  return (
    <div ref={sectionRef} className="relative flex h-full w-full justify-center">
      {showSwipeHands && (
        <div className="block md:hidden">
          <SwipeHands />
        </div>
      )}

      <section
        {...swipeHandlersMobile}
        className="relative flex h-[272px] items-center justify-center md:h-[312px] md:min-w-[680px] lg:h-[272px] lg:w-full lg:justify-between"
      >
        {cardsData.map((card: CardData, index: number) => {
          const isCurrent = index === currentIndex;
          const isSecondCurrent = index === (currentIndex + 1) % cardsData.length && size >= 768;
          const isNext = index === (currentIndex + 1) % cardsData.length;
          const isPrev = index === (currentIndex - 1 + cardsData.length) % cardsData.length;

          const isBack1 = index === (currentIndex - 1 + cardsData.length) % cardsData.length;
          const isBack2 = index === (currentIndex - 2 + cardsData.length) % cardsData.length;

          const isClick = !!activeCards[index];
          return (
            <article
              key={index}
              className={`linear absolute cursor-pointer transition-all duration-300 ${isCurrent || isSecondCurrent ? 'z-20 scale-100 lg:z-0' : 'z-10 scale-90 blur-sm md:scale-100 lg:z-0 lg:blur-none'} ${isPrev ? '-translate-x-20 md:-translate-x-0' : ''} ${isNext ? 'translate-x-20 md:translate-x-0' : ''} ${isCurrent
                ? 'md:absolute md:left-[18%] md:-translate-y-[10%] lg:translate-y-0'
                : isSecondCurrent
                  ? 'md:right-[18%] md:-translate-y-[10%] lg:translate-y-0'
                  : ''
                } ${isBack1 ? 'md:left-0' : isBack2 ? 'md:right-0' : ''} lg:static`}
              style={{
                transition: 'transform 0.3s linear, left 0.3s linear, right 0.3s linear',
              }}
            >
              <div
                className={clsx('relative h-64 w-52 group focus:outline-none focus:ring-2 focus:ring-azul-m-500 rounded-2xl', {
                  'card-active': isClick,
                })}
                tabIndex={0}
                role="button"
                aria-label={`Ver más sobre ${card.title}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleToggle(index);
                  }
                }}
                onMouseEnter={() => handleToggle(index)}
                onMouseLeave={() => handleToggle(index)}
              >
                <div
                  className={clsx(
                    "relative h-full w-full transition-all duration-700 [transform-style:preserve-3d]",
                    isClick ? '[transform:rotateY(180deg)]' : 'group-hover:[transform:rotateY(180deg)]'
                  )}
                >
                  {/* Front Face */}
                  <div className="absolute h-full w-full flex flex-col items-center justify-center rounded-2xl [backface-visibility:hidden]
                    bg-white text-black shadow-lg shadow-black/50 dark:bg-gray-800 dark:text-white lg:shadow-[#012A8E80]">
                    <Image
                      src={card.src}
                      alt={card.alt}
                      layout="fill"
                      objectFit="cover"
                      className="rounded-2xl shadow-md shadow-black/50 lg:shadow-[#012A8E80]"
                    />
                    <RefreshCw size={25} color="white" className="absolute right-2 top-2 rotate-90" strokeWidth={2} />
                    <h3 className="font-vold absolute bottom-0 mt-2 w-full rounded-bl-2xl rounded-br-2xl bg-[#323232] p-[10px] font-textFont text-darkText">
                      {card.title}
                    </h3>
                  </div>

                  {/* Back Face */}
                  <div className="absolute h-full w-full flex flex-col items-center justify-center rounded-2xl p-4 [backface-visibility:hidden] [transform:rotateY(180deg)]
                    bg-[#000c29] text-darkText shadow-md shadow-black/50 dark:text-darkText lg:shadow-[#012A8E80]">
                    <RefreshCw size={25} color="white" className="absolute right-2 top-2 rotate-90" />
                    <h3 className="self-start font-textFont font-bold">{card.backTitle}</h3>
                    <p className="mt-2 font-textFont font-light">{card.backText}</p>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
};

export default CaedAboutUs;
