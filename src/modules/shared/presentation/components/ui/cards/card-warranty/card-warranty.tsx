// /components/ui/cards/card-warranty/card-warranty.tsx
'use client';
import { useState, useEffect, useRef } from 'react';
import { useSwipeable } from 'react-swipeable';
import Image from 'next/image';
import SwipeHands from '../../animations/SwipeHands';
import clsx from 'clsx';
import { rotateCard } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';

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

const CardWarranty: React.FC<CaedAboutUsProps> = ({ cardsData }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showSwipeHands, setShowSwipeHands] = useState(false);
  const sectionRef = useRef(null);
  const [activeCards, setActiveCards] = useState<{ [key: number]: boolean }>({});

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

  const handleCardClick = (index: number) => {
    if (currentIndex !== index) {
      setCurrentIndex(index);
    } else {
      handleToggle(index);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCardClick(index);
    }
    if (e.key === 'ArrowRight') handleNext();
    if (e.key === 'ArrowLeft') handlePrev();
  };

  const swipeHandlersMobile = useSwipeable({
    onSwipedLeft: handleNext,
    onSwipedRight: handlePrev,
    preventScrollOnSwipe: true,
    trackMouse: true,
  });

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
    <div ref={sectionRef} className="relative flex h-full w-full justify-center p-4 pb-8 md:pb-12">
      {showSwipeHands && (
        <div className="block md:hidden">
          <SwipeHands />
        </div>
      )}

      <section
        {...swipeHandlersMobile}
        className="relative flex h-[272px] items-center justify-center md:h-[312px] lg:h-[272px] lg:w-full lg:justify-between"
      >
        {cardsData.map((card: CardData, index: number) => {
          const isCurrent = index === currentIndex;
          const isNext = index === (currentIndex + 1) % cardsData.length;
          const isPrev = index === (currentIndex - 1 + cardsData.length) % cardsData.length;

          const isBack1 = index === (currentIndex - 1 + cardsData.length) % cardsData.length;
          const isBack2 = index === (currentIndex - 2 + cardsData.length) % cardsData.length;

          const isClick = !!activeCards[index];
          return (
            <article
              key={index}
              tabIndex={0}
              onClick={() => handleCardClick(index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`linear group absolute cursor-pointer transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-azul-m-500/50 rounded-2xl ${isCurrent ? 'z-20 scale-100 md:z-0 md:scale-90 lg:z-0 lg:scale-90' : 'z-10 scale-90 blur-sm md:z-0 md:blur-none lg:z-0 lg:blur-none'} ${isPrev ? '-translate-x-20 md:-translate-x-0' : ''} ${isNext ? 'translate-x-20 md:translate-x-0' : ''} ${isCurrent ? 'md:translate-y-0 lg:translate-y-0' : ''
                } ${isBack1 ? 'md:left-0' : isBack2 ? 'md:right-0' : ''} md:static lg:static`}
              style={{
                transition: 'transform 0.3s linear, left 0.3s linear, right 0.3s linear',
              }}
            >
              <div
                className={clsx(
                  'relative h-[284px] w-[231px] [perspective:1000px]',
                )}
              >
                <div
                  className={clsx(
                    'relative h-full w-full transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]',
                    isClick && '[transform:rotateY(180deg)]',
                  )}
                >
                  {/* Front Face - Kigen Enhanced */}
                  <div className="absolute flex h-full w-full flex-col items-center justify-center rounded-2xl border border-atracita/10 bg-white text-black shadow-lg shadow-azul-m/20 [backface-visibility:hidden] dark:border-marfil/10 dark:bg-atracita-800 dark:text-white lg:shadow-azul-m/30">
                    <Image
                      src={card.src}
                      alt={card.alt}
                      layout="fill"
                      objectFit="cover"
                      className="rounded-2xl shadow-none"
                    />
                    <Image
                      src={rotateCard}
                      alt="Icono de rotacion de la card"
                      width={25}
                      height={25}
                      className="absolute right-2 top-2 drop-shadow-md"
                    />
                    <h3 className="absolute bottom-0 mt-2 w-full rounded-bl-2xl rounded-br-2xl bg-atracita-800 p-[10px] font-titleFont font-bold text-darkText shadow-inner">
                      {card.title}
                    </h3>
                  </div>

                  {/* Back Face - Kigen Enhanced */}
                  <div className="absolute flex h-full w-full flex-col items-center justify-center rounded-2xl border border-atracita/10 bg-azul-m-900 p-4 text-darkText shadow-lg shadow-azul-m/20 [backface-visibility:hidden] [transform:rotateY(180deg)] dark:border-marfil/10 dark:bg-atracita-800 dark:text-darkText lg:shadow-azul-m/30">
                    <Image
                      src={rotateCard}
                      alt="Icono de rotacion de la card"
                      width={25}
                      height={25}
                      className="absolute right-2 top-2 drop-shadow-md"
                    />
                    <h3 className="self-start font-titleFont font-bold text-marfil">{card.backTitle}</h3>
                    <p className="mt-2 font-textFont font-light text-marfil/90">{card.backText}</p>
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

export default CardWarranty;
