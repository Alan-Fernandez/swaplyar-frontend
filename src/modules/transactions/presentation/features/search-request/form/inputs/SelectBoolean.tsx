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
          errorMessage ? 'text-red-500 dark:text-red-500' : 'text-azul-m-500 dark:text-azul-m-500',
          'font-textFont font-light text-sm sm-phone:ml-0 md:text-base',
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
                ? 'border-azul-m-500 bg-azul-m-500 text-marfil-50'
                : 'border-azul-m-500 bg-transparent text-azul-m-500 hover:bg-azul-m-500 hover:text-marfil-50 dark:border-azul-m-200 dark:text-azul-m-200 dark:hover:bg-azul-m-200 dark:hover:text-atracita-900',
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
