'use client';
import React from 'react';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { cn } from '@/src/modules/shared/infrastructure/utils/utils';

interface TextAreaContactProps {
  label: string;
  name: string;
  value?: string;
  defaultValue?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  error?: string;
  register?: any;
  validation?: any;
  disabled?: boolean;
  rows?: number;
  className?: string;
  textareaClassName?: string;
  maxLength?: number;
}

const TextAreaContact: React.FC<TextAreaContactProps> = ({
  label,
  name,
  value,
  defaultValue,
  onChange,
  error,
  register,
  validation,
  disabled = false,
  rows = 5,
  className = '',
  textareaClassName = '',
  maxLength,
}) => {
  const [isFocused, setIsFocused] = React.useState(false);
  const [internalValue, setInternalValue] = React.useState('');
  const inputProps = register ? register(name, validation) : {};
  const { isDark } = useDarkTheme();

  const hasValue = !!value || !!defaultValue || !!internalValue;
  const showError = error && !isFocused;
  const isLabelFloating = isFocused || hasValue || !!showError;

  return (
    <div className={cn('relative w-full', className)}>
      <div
        className={cn(
          // Base styles
          'flex w-full rounded-2xl border transition-all duration-200 backdrop-blur-sm h-full',
          // Padding logic
          'px-2 py-2',

          // LIQUID GLASS & KIGEN COLORS (Default State)
          'border-azul-m-500/40', // Light mode
          'dark:border-azul-m-200/40', // Dark mode

          // Hover State
          'hover:border-azul-m-500', // Light
          'dark:hover:border-azul-m-200', // Dark

          // Focus State (via focus-within on container)
          'focus-within:border-azul-m-500 focus-within:ring-1 focus-within:ring-azul-m-500/50', // Light
          'dark:focus-within:border-azul-m-200 dark:focus-within:ring-1 dark:focus-within:ring-azul-m-200/50', // Dark

          // Error State
          showError && 'border-red-500 focus-within:border-red-500 focus-within:ring-red-500/50 dark:border-red-500',

          // Disabled State
          disabled && 'opacity-50 cursor-not-allowed bg-gray-100 dark:bg-gray-800'
        )}
      >
        <textarea
          name={name}
          maxLength={maxLength}
          rows={rows}
          defaultValue={defaultValue}
          value={value}
          disabled={disabled}
          id={name}
          {...inputProps}
          onChange={(e) => {
            setInternalValue(e.target.value);
            onChange?.(e);
            if (inputProps.onChange) inputProps.onChange(e);
          }}
          onFocus={() => setIsFocused(true)}
          onBlur={(e) => {
            setInternalValue(e.target.value);
            setIsFocused(e.target.value !== '');
          }}
          className={cn(
            'peer flex-1 resize-none border-none bg-transparent px-2 font-textFont focus:outline-none focus:ring-0',
            'text-custom-dark placeholder:text-inputLightDisabled', // Light
            'dark:text-custom-whiteD-200 dark:placeholder:text-placeholderDark', // Dark
            'mt-2', // Space for floating label
            textareaClassName
          )}
        />

        <label
          htmlFor={name}
          className={cn(
            'pointer-events-none absolute px-1 font-textFont font-light transition-all duration-200 ease-in-out',
            // Position Logic
            isLabelFloating
              ? '-top-2 left-3 text-[12px] opacity-100'
              : 'top-4 left-3 text-[14px]', // Initial position

            // Base Color (Default)
            'text-azul-m-500 dark:text-marfil-200',

            // Floating Color
            isLabelFloating && 'text-azul-m-500 dark:text-azul-m-200',

            // Background to cover border when floating
            isLabelFloating && 'bg-marfil-50 dark:bg-[#1A1A1A] rounded-full',

            // Error Color
            showError && 'text-red-500 dark:text-red-500',

            // Hover/Focus Interactions matches CustomInput
            !showError && !isLabelFloating && 'peer-hover:text-azul-m-500 peer-focus:text-azul-m-500 dark:peer-hover:text-custom-whiteD-200'
          )}
        >
          {showError ? error : label}
        </label>
        {maxLength && (
          <div className="absolute bottom-2 right-2 text-xs text-custom-grayD-500 dark:text-custom-grayD-300 pointer-events-none">
            {(value?.length || internalValue.length)} / {maxLength}
          </div>
        )}
      </div>
    </div>
  );
};

export default TextAreaContact;
