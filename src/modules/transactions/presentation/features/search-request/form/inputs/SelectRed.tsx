import IconArbitrum from '@/src/modules/shared/presentation/components/icons/IconsRed/IconArbitrum';
import IconBnb from '@/src/modules/shared/presentation/components/icons/IconsRed/IconBnb';
import IconOptimism from '@/src/modules/shared/presentation/components/icons/IconsRed/IconOptimism';
import IconTron from '@/src/modules/shared/presentation/components/icons/IconsRed/IconTron';
import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { FieldError, SelectRedProps } from '@/src/modules/transactions/domain/types/request/request';
import { cn } from '@/src/modules/shared/infrastructure/utils/utils';
import { ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import CustomInput from '@/src/modules/shared/presentation/components/ui/Input/CustomInput';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';

const options = [
  { value: 'arbitrum', label: 'Arbitrum One', image: <IconArbitrum className="h-7 w-7" /> },
  { value: 'bnb', label: 'BNB Chain (BEP-20)', image: <IconBnb className="h-7 w-7" /> },
  { value: 'tron', label: 'Tron (TRC20)', image: <IconTron className="h-7 w-7" /> },
  { value: 'optimism', label: 'Optimism', image: <IconOptimism className="h-7 w-7" /> },
];

const SelectRed: React.FC<SelectRedProps> = ({ selectedRed, setSelectedRed, errors, blockAll }) => {
  const fieldName = 'red_selection';
  const errorMessage = (errors as { [key: string]: FieldError })[fieldName]?.message;
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const { isDark } = useDarkTheme();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} className="relative w-full">
      <div className="relative w-full cursor-pointer" onClick={() => !blockAll && setIsOpen(!isOpen)}>
        <CustomInput
          label="Selecciona la red"
          value={selectedRed?.label ?? ''}
          readOnly
          disabled={blockAll}
          isSelect={true}
          classNameInput="cursor-pointer"
        >
          <>
            {selectedRed?.image && (
              <span className="flex h-7 w-7 items-center justify-center">{selectedRed.image}</span>
            )}
            <ChevronDown
              className={cn('absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 transition-transform', {
                'rotate-180': isOpen,
              })}
            />
          </>
        </CustomInput>
      </div>

      {isOpen && (
        <motion.ul
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          className={`scrollable-list absolute top-full z-10 mt-1 max-h-48 w-full overflow-y-auto rounded-[32px] pl-2 ${isDark ? 'bg-custom-grayD-800' : 'bg-custom-whiteD'}`}
        >
          {options.map((option) => (
            <li
              key={option.value}
              className={clsx(
                'scrollable-list mx-2 my-2 flex cursor-pointer items-center gap-2 rounded-full font-textFont',
                isDark ? 'text-custom-whiteD hover:bg-custom-grayD-700' : 'text-inputLight hover:bg-custom-whiteD-500',
                {
                  [isDark ? 'bg-custom-grayD-700 text-custom-whiteD' : 'bg-custom-whiteD-500']:
                    selectedRed?.value === option.value,
                },
              )}
              onClick={() => {
                setSelectedRed(option);
                setIsOpen(false);
              }}
            >
              <span className="flex h-8 w-8 items-center justify-center">{option.image}</span>
              <span>{option.label}</span>
            </li>
          ))}
        </motion.ul>
      )}

      {errorMessage && <p className="mt-1 text-sm text-red-500">{errorMessage}</p>}
    </div>
  );
};

export default SelectRed;
