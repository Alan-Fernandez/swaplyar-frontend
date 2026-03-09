import { useEffect, useRef, useState } from 'react';
import { cn } from '@/src/modules/shared/infrastructure/utils/utils';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import {
  CountryOption,
  FieldError,
  SelectCodeCountryProps,
} from '@/src/modules/transactions/domain/types/request/request';
import { defaultCountryOptions } from '@/src/modules/shared/infrastructure/constants/defaultCountryOptions';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';

const SelectCountry: React.FC<SelectCodeCountryProps & { disabled?: boolean }> = ({
  selectedCodeCountry,
  setSelectedCodeCountry,
  errors,
  classNames,
  maxHeightModal = false,
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const fieldName = 'calling_code';
  const errorMessage = (errors as { [key: string]: FieldError })[fieldName]?.message;
  const [countryOptions, setCountryOptions] = useState<CountryOption[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { isDark } = useDarkTheme();

  useEffect(() => {
    const fetchCountries = async () => {
      setCountryOptions(defaultCountryOptions);

      if (!selectedCodeCountry) {
        const defaultOption = defaultCountryOptions.find((option) => option.callingCode === '+54');
        setSelectedCodeCountry(defaultOption);
      }
      return;
    };

    fetchCountries();
  }, [selectedCodeCountry, setSelectedCodeCountry]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div ref={dropdownRef} className="">
      <button
        className={` ${classNames} flex w-full items-center justify-between gap-1 rounded-lg bg-transparent py-2 font-textFont font-light focus:outline-none ${isDark ? 'text-marfil-200' : 'text-azul-m-500'} `}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        type="button"
        disabled={selectedCodeCountry?.label === undefined || disabled}
      >
        <span>{`${selectedCodeCountry?.label === undefined ? 'Cargando...' : selectedCodeCountry?.value}`}</span>
        <ChevronDown className={cn('h-5 w-5 transition-transform', { 'rotate-180': isOpen })} />
        <span>{`${selectedCodeCountry?.label === undefined ? '' : selectedCodeCountry?.callingCode}`}</span>
      </button>
      {isOpen && (
        <motion.ul
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          className={`scrollable-list absolute top-full z-50 mt-2 w-full ${maxHeightModal ? 'max-h-32' : 'max-h-40'} ${isDark ? 'border border-atracita-700 bg-atracita-900' : 'border border-marfil-200 bg-marfil-50'} overflow-y-auto rounded-[32px] py-4 shadow-lg`}
        >
          {countryOptions.map((country, index) => (
            <li
              key={index}
              className={cn(
                'mx-1 my-1 flex cursor-pointer justify-between rounded-xl px-3 font-textFont leading-5',
                isDark ? 'text-marfil-100 hover:bg-atracita-800' : 'text-atracita-700 hover:bg-marfil-200',
                {
                  [isDark ? 'bg-atracita-800 text-marfil-50' : 'bg-marfil-200 text-atracita-900']:
                    selectedCodeCountry?.callingCode === country.callingCode,
                },
              )}
              onClick={() => {
                setSelectedCodeCountry(country);
                setIsOpen(false);
              }}
            >
              <span>{country.country}</span>
              <span>{country.callingCode}</span>
            </li>
          ))}
        </motion.ul>
      )}
      {errorMessage && <p className="mt-1 text-sm text-red-500 dark:text-red-500">{errorMessage}</p>}
    </div>
  );
};

export default SelectCountry;
