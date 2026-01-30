// app/components/InvertSystems/InvertSystems.tsx
'use client';

import SwapVertIcon from '@mui/icons-material/SwapVert';
import { System } from '@/src/modules/shared/domain/types/data';
import clsx from 'clsx';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';

interface InvertSystemsProps {
  onInvert: () => void;
  selectedReceivingSystem: System | null;
}

export default function InvertSystems({ onInvert, selectedReceivingSystem }: InvertSystemsProps) {
  const { isDark } = useDarkTheme();
  return (
    <button
      className={clsx(
        selectedReceivingSystem?.id === 'pix'
          ? 'border-disabledButtonsLigth bg-disabledButtonsLigth dark:border-disabledButtonsDark dark:bg-disabledButtonsDark dark:text-darkText'
          : isDark
            ? 'buttonSecondDark dark:text-lightText'
            : 'buttonSecond',
        'relative m-1 max-h-[28px] max-w-[48px] items-center justify-center rounded-3xl border border-buttonsLigth bg-buttonsLigth font-titleFont font-semibold text-darkText dark:border-darkText dark:bg-darkText sm:max-h-[34px] sm:max-w-[60px]',
      )}
      disabled={selectedReceivingSystem?.id === 'pix'}
      onClick={onInvert}
      aria-label="Invertir sistemas"
    >
      <SwapVertIcon className={clsx('mx-3 my-0.5 sm:mx-4 sm:my-1', isDark ? 'text-lightText' : 'text-darkText')} />
    </button>
  );
}
