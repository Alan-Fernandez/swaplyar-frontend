import React from 'react';
import clsx from 'clsx';
import { FieldError, SelectBooleanProps } from '@/src/modules/transactions/domain/types/request/request';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';

const SelectBoolean: React.FC<SelectBooleanProps> = ({ selectedOption, setSelectedOption, errors, blockAll }) => {
  const fieldName = 'own_account';
  const errorMessage = (errors as { [key: string]: FieldError })[fieldName]?.message;
  const { isDark } = useDarkTheme();

  const options = ['SI', 'NO'];

  return (
    <div className="flex items-center gap-4">
      <label
        className={clsx(
          errorMessage ? 'text-errorColor' : 'text-gray-900 dark:text-gray-300',
          'font-textFont text-sm text-lightText dark:text-darkText sm-phone:ml-0 md:text-base',
        )}
      >
        ¿Se transfiere a una cuenta propia?
      </label>
      <div className="flex gap-4">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            disabled={blockAll}
            onClick={() => setSelectedOption(option)}
            className={clsx(
              'flex h-6 w-6 items-center justify-center rounded-full border text-xs transition-colors sm:h-8 sm:w-8 md:text-base',
              selectedOption === option
                ? isDark
                  ? 'border-custom-grayD-500 bg-buttonsLigth text-custom-whiteD-500'
                  : 'border-buttonsLigth bg-buttonsLigth text-custom-whiteD-500'
                : isDark
                  ? 'border-custom-grayD-500 bg-transparent text-custom-grayD-500 hover:bg-buttonsLigth hover:text-custom-whiteD-500'
                  : 'border-buttonsLigth bg-transparent text-buttonsLigth hover:bg-buttonsLigth hover:text-custom-whiteD-500',
              blockAll && 'cursor-not-allowed opacity-50',
            )}
          >
            {option}
          </button>
        ))}
      </div>
      {errorMessage && <p className="mt-1 text-sm text-errorColor">{errorMessage}</p>}
    </div>
  );
};

export default SelectBoolean;
