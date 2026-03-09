'use client';
import FlyerTrabajo from '@/src/modules/marketing/presentation/features/recommendations/FlyerTrabajo/FlyerTrabajo';
import { fraudPrevention } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import FraudDesktop from './desktop/FraudDesktop';
import FraudMobile from './mobile/FraudMobile';
import AnimatedBlurredCircles from '@/src/modules/shared/presentation/components/ui/animations/AnimatedBlurredCircles';
import { useState } from 'react';

const FraudPrevention = () => {
  const [selectedTextIndex, setSelectedTextIndex] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleButtonClick = (key: number) => {
    setIsAnimating(true);
    setTimeout(() => {
      setSelectedTextIndex(key);
      setIsAnimating(false);
    }, 500);
  };

  return (
    <main className="flex w-full flex-col items-center gap-10 pt-16">
      <AnimatedBlurredCircles tope="top-[40px]" />
      <h1
        style={{ fontFamily: 'var(--font-open-sans)' }}
        className="self-center text-center text-3xl font-normal md:mt-8 md:text-[38px] lg:mt-10"
      >
        Concientización sobre el fraude
      </h1>

      <section className="mx-[clamp(20px,5vw,56px)] flex w-[clamp(320px,90vw,1000px)] flex-col gap-2 md:gap-2 lg:flex-row lg:gap-20">
        <FraudMobile
          isAnimating={isAnimating}
          selectedTextIndex={selectedTextIndex}
          handleButtonClick={handleButtonClick}
        />

        <FraudDesktop
          isAnimating={isAnimating}
          selectedTextIndex={selectedTextIndex}
          handleButtonClick={handleButtonClick}
        />
      </section>
      <div className="my-20 hidden w-[100%] bg-contain bg-center lg:mb-[-100px] lg:block">
        <FlyerTrabajo href="" imageSrc={fraudPrevention} />
      </div>
    </main>
  );
};

export default FraudPrevention;
