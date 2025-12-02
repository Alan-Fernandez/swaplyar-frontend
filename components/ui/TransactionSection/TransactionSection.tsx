// components/TransactionSection.tsx
import SystemSelect from '@/components/Transaction/SystemSelect/SystemSelect';
import { System } from '@/types/data';
import { InputTransactionCalculator } from '../InputTransactionCalculator/InputTransactionCalculator';
import { useDarkTheme } from '../theme-Provider/themeProvider';
import { useDebounce } from '@/hooks/useDebounce';
import { useEffect, useState } from 'react';

interface TransactionSectionProps {
  systems: System[];
  selectedSystem: System | null;
  onSystemSelect: (system: System) => void;
  showOptions: boolean;
  toggleSelect: () => void;
  value: string;
  onChange: (value: string) => void;
  isSending: boolean;
}

const TransactionSection: React.FC<TransactionSectionProps> = ({
  systems,
  selectedSystem,
  onSystemSelect,
  showOptions,
  toggleSelect,
  value,
  onChange,
  isSending,
}) => {
  const { isDark } = useDarkTheme();
  const [localValue, setLocalValue] = useState(value);

  const debouncedValue = useDebounce(localValue, 2000);

  // Cuando el debounce termina, llama onChange
  useEffect(() => {
    onChange(debouncedValue);
  }, [debouncedValue]);

  // Sync external value changes (ej: cuando se invierte el sistema)
  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  return (
    <div
      className={`sm:border-1 relative flex w-full flex-row-reverse items-end rounded-2xl border-[1px] text-custom-blue-800 dark:text-darkText max-sm:max-h-[70px] sm:flex-row-reverse md:min-h-[100px] ${isDark ? 'bg-darkBackground border-whiteD text-whiteD' : 'border-custom-blue-800'} `}
    >
      <div className="h-full w-full max-sm:order-2">
        <SystemSelect
          systems={systems}
          selectedSystem={selectedSystem}
          onSystemSelect={onSystemSelect}
          inputId={`${isSending ? 'send' : 'receive'}InputUniqueID`}
          isSending={isSending}
          showOptions={showOptions}
          toggleSelect={toggleSelect}
        />
      </div>
      <div className="h-full w-full max-sm:order-1">
        <InputTransactionCalculator
          id={`${isSending ? 'send' : 'receive'}InputUniqueID`}
          value={localValue}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLocalValue(e.target.value)}
          placeholder="0"
        />
      </div>
      <div className="absolute left-5 right-5 h-[2px] -translate-y-1/2 bg-custom-blue-800 dark:bg-custom-whiteD max-sm:hidden sm:left-1/2 sm:right-auto sm:top-[50%] sm:h-[calc(100%-30px)] sm:w-[1px] sm:-translate-x-1/2 sm:-translate-y-1/2 md:top-[55%] md:h-[calc(100%-27px)] md:-translate-y-10 lg:top-1/2 lg:h-[calc(100%-20px)]"></div>
    </div>
  );
};

export default TransactionSection;
