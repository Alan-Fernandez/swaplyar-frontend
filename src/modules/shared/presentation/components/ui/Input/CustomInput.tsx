'use client';
import React from 'react';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { cn } from '@/src/modules/shared/infrastructure/utils/utils';

interface CustomInputProps {
  label: string;
  type?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onClick?: (e: React.MouseEvent<HTMLInputElement, MouseEvent>) => void;
  error?: string;
  placeholder?: string;
  name?: string;
  register?: any;
  validation?: any;
  disabled?: boolean;
  readOnly?: boolean;
  children?: React.ReactNode;
  className?: string; // Container className
  classNameInput?: string; // Input className
  maxLength?: number;
  isSelect?: boolean;
  autoComplete?: string; // Nuevo prop para accesibilidad y autocompletado
}

const CustomInput: React.FC<CustomInputProps> = ({
  label,
  type = 'text',
  value,
  onChange,
  error,
  name,
  register,
  validation,
  disabled = false,
  readOnly = false,
  isSelect = false,
  children,
  className = '',
  classNameInput = '',
  maxLength,
  autoComplete,
}) => {
  const [isFocused, setIsFocused] = React.useState(false);
  const [isInputFocused, setIsInputFocused] = React.useState(false); // Track actual input focus
  const [internalValue, setInternalValue] = React.useState('');
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const inputProps = register ? register(name, validation) : {};
  const { isDark } = useDarkTheme();

  // Combine refs
  const combinedRef = React.useCallback(
    (element: HTMLInputElement | null) => {
      if (inputProps.ref) {
        inputProps.ref(element);
      }
      inputRef.current = element;
    },
    [inputProps.ref],
  );

  const hasValue = !!value || !!internalValue;
  // Logic: Show error only if it exists AND the user is NOT currently focusing the input.
  const showError = error && !isInputFocused;

  // Force label to float if showing error so it appears "at the top"
  const isLabelFloating = isFocused || hasValue || !!showError;

  const errorId = showError ? `${name}-error` : undefined;

  // Initialize value
  React.useEffect(() => {
    if (inputRef.current && inputRef.current.value) {
      setInternalValue(inputRef.current.value);
      setIsFocused(true);
    }
  }, []);

  React.useEffect(() => {
    if (hasValue) setIsFocused(true);
  }, [hasValue]);



  return (
    <div className={cn('relative w-full', className)}>
      <div
        className={cn(
          // Base styles
          'flex h-[38px] w-full items-center rounded-2xl border transition-all duration-200 md:h-[45px] lg:h-[48px] backdrop-blur-sm',
          // Padding logic
          children ? '' : 'px-2',

          // LIQUID GLASS & KIGEN COLORS (Default State)
          'border-azul-m-500/40', // Light mode
          'dark:border-azul-m-200/40', // Dark mode

          // Hover State
          'hover:border-azul-m-500', // Light
          'dark:hover:border-azul-m-200', // Dark (Soft Blue #A0B5DA)

          // Focus State (via focus-within on container)
          'focus-within:border-azul-m-500 focus-within:ring-1 focus-within:ring-azul-m-500/50', // Light
          'dark:focus-within:border-azul-m-200 dark:focus-within:ring-1 dark:focus-within:ring-azul-m-200/50', // Dark

          // Error State (Overrides everything IF visible)
          showError && 'border-red-500 focus-within:border-red-500 focus-within:ring-red-500/50 dark:border-red-500',

          // Disabled State
          // disabled && 'opacity-50 cursor-not-allowed bg-gray-100 dark:bg-gray-800'
          disabled && 'cursor-not-allowed'
        )}
      >
        {children && <div className={cn('flex items-center', isSelect ? 'pl-2.5' : 'pr-2')}>{children}</div>}

        <input
          type={type}
          value={value}
          name={name}
          id={name} // Added ID for label association
          disabled={disabled}
          readOnly={readOnly}
          maxLength={maxLength}
          autoComplete={autoComplete} // Pass prop to input
          aria-invalid={!!showError}
          aria-describedby={errorId}
          {...inputProps}
          ref={combinedRef}
          onChange={(e) => {
            setInternalValue(e.target.value);
            onChange?.(e);
            if (inputProps.onChange) inputProps.onChange(e);
          }}
          onFocus={() => {
            setIsFocused(true);
            setIsInputFocused(true);
          }}
          onBlur={(e) => {
            setInternalValue(e.target.value);
            setIsFocused(e.target.value !== '');
            setIsInputFocused(false);
          }}
          className={cn(
            'peer flex-1 border-none bg-transparent px-2 font-textFont focus:outline-none focus:ring-0',
            // Fix Autofill Background (Make it transparent via delay hack)
            '[&:-webkit-autofill]:shadow-[0_0_0_1000px_transparent_inset] [&:-webkit-autofill]:transition-[background-color] [&:-webkit-autofill]:duration-[5000000s]',
            'text-atracita-800 placeholder:text-inputLightDisabled', // Light
            'dark:text-marfil-100 dark:placeholder:text-placeholderDark', // Dark
            classNameInput
          )}
        />

        <label
          htmlFor={name}
          id={errorId}
          className={cn(
            'pointer-events-none absolute px-1 font-textFont font-light transition-all duration-200 ease-in-out',
            // Position Logic
            isLabelFloating
              ? '-top-2 left-3 text-[12px] opacity-100'
              : `top-1/2 -translate-y-1/2 text-[14px] ${children && !isSelect ? 'left-[120px]' : 'left-3'}`, // Adjusted left for country selector space

            // Base Color (Default)
            'text-azul-m-500 dark:text-marfil-200',

            // Floating Color (Active)
            isLabelFloating && 'text-azul-m-500 dark:text-azul-m-200',

            // Floating Background to cover border
            isLabelFloating && 'bg-marfil-50 dark:bg-[#1A1A1A] rounded-full', // Matches approximate background

            // Error Color (Only if visible)
            showError && 'text-red-500 dark:text-red-500',

            // Hover/Focus Interactions
            !showError && !isLabelFloating && 'peer-hover:text-azul-m-500 peer-focus:text-azul-m-500 dark:peer-hover:text-marfil-100'
          )}
        >
          {showError ? error : label}
        </label>
      </div>

      {/* Error Message Removed (Now in label) */}
    </div>
  );
};

export default CustomInput;
