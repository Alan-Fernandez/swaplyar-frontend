// StepIndicator.tsx
import Tick from '@/src/modules/shared/presentation/components/icons/Tick/Tick';
import React from 'react';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import clsx from 'clsx';

interface StepIndicatorProps {
  currentStep: number;
  completedSteps: boolean[];
  className: string;
}

const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep, completedSteps, className }) => {
  const { isDark } = useDarkTheme();
  return (
    <div className={clsx('z-50 mb-1.5 flex items-center justify-end')}>
      {completedSteps.map((completed, index) => (
        <React.Fragment key={index}>
          {index <= currentStep ? (
            <div className="flex h-5 w-5 items-center justify-center rounded-full border-lightText bg-lightText dark:border-darkText dark:bg-darkText sm:h-[30px] sm:w-[30px]">
              <Tick color={isDark ? '#414244' : '#FCFBFA'} className="h-3 w-3 sm:h-5 sm:w-5" />
            </div>
          ) : (
            <div
              className={`${className} border-1 rounded-full border ${isDark ? 'border-darkText' : 'border-lightText'}`}
            ></div>
          )}
          {index < completedSteps.length - 1 && (
            <div className="mx-0.5 h-[1px] w-4 bg-lightText dark:bg-darkText sm:w-11"></div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default StepIndicator;
