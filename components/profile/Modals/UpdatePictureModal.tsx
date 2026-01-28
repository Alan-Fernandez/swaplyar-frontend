'use client';

import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { useRef } from 'react';
import LoadingGif from '@/src/modules/shared/presentation/feedback/LoadingGif/LoadingGif';

import clsx from 'clsx';

interface UpdatePictureModalProps {
  handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  loading: boolean;
  file: File | null;
}

export const UpdatePictureModal = ({ handleFileChange, loading, file }: UpdatePictureModalProps) => {
  const { isDark } = useDarkTheme();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSelectClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="mt-6">
      {/* Input oculto */}
      <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />

      <div
        className={`flex flex-col items-center justify-end gap-4 sm:flex-row lg:items-start ${file && 'justify-between'}`}
      >
        {/* Botón para seleccionar/cambiar archivo */}
        <button
          type="button"
          disabled={loading}
          onClick={handleSelectClick}
          className={clsx(
            loading
              ? 'border-disabledButtonsLigth dark:border-disabledButtonsDark dark:text-darkText'
              : isDark
                ? 'buttonSecondDark dark:text-lightText'
                : 'buttonSecond',
            !file && 'bg-buttonsLigth text-white',
            'relative h-[35px] w-[140px] items-center justify-center rounded-3xl border border-buttonsLigth px-[14px] py-[6px] font-titleFont text-[16px] font-semibold transition-opacity hover:opacity-90 disabled:opacity-50 dark:border-darkText dark:bg-disabledButtonsDark dark:text-darkText lg:h-[48px] lg:w-[174px] lg:py-[12px]',
          )}
        >
          {file ? 'Cambiar foto' : 'Cargar foto'}
        </button>

        {/* Botón para guardar - SOLO cuando hay archivo seleccionado */}
        {file &&
          (loading ? (
            <div className="flex h-[48px] w-[174px] justify-center">
              <LoadingGif color={isDark ? '#ebe7e0' : '#012c8a'} size="40px" />
            </div>
          ) : (
            <button
              type="submit"
              className={clsx(
                loading
                  ? 'border-disabledButtonsLigth bg-disabledButtonsLigth dark:border-disabledButtonsDark dark:bg-disabledButtonsDark dark:text-darkText'
                  : isDark
                    ? 'buttonSecondDark dark:text-lightText'
                    : 'buttonSecond',

                'relative h-[35px] w-[140px] items-center justify-center rounded-3xl border border-buttonsLigth bg-buttonsLigth px-[14px] py-[6px] font-titleFont text-[16px] font-semibold text-darkText transition-opacity hover:opacity-90 disabled:opacity-50 dark:border-darkText dark:bg-disabledButtonsDark dark:text-darkText lg:h-[48px] lg:w-[174px] lg:py-[12px]',
              )}
            >
              Guardar foto
            </button>
          ))}
      </div>
    </div>
  );
};
