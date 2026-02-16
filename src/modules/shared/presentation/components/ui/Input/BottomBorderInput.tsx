'use client';
import React from 'react';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';

interface BottomBorderInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  register?: any;
  validation?: any;
}

const BottomBorderInput: React.FC<BottomBorderInputProps> = ({
  label,
  error,
  name,
  register,
  validation,
  children,
  className = '',
  ...props // Capture remaining props (aria-label, type, value, etc.)
}) => {
  const [isFocused, setIsFocused] = React.useState(false);
  const inputProps = register ? register(name, validation) : {};
  const { isDark } = useDarkTheme();

  // Use props.value if controlled, or check inputProps
  const hasValue = !!props.value || (inputProps?.value && inputProps.value !== '');
  const isLabelFloating = isFocused || hasValue;

  return (
    <div className={`relative h-[38px] w-full md:h-[45px] lg:h-[48px] ${className}`}>
      <div
        className={`flex h-full w-full items-center border-0 border-b transition-colors duration-150
          ${error ? '!border-b-errorColor' : ''}
          ${isDark
            ? 'border-b-azul-m-200/40 focus-within:border-b-azul-m-200 hover:border-b-azul-m-200'
            : 'border-b-azul-m-500/40 focus-within:border-b-azul-m-500 hover:border-b-azul-m-500'
          }
        `}
      >
        {children && <div className="flex items-center pr-2">{children}</div>}
        <input
          name={name}
          id={name} // Ensure ID matches htmlFor
          aria-invalid={!!error}
          aria-describedby={error ? `${name}-error` : undefined}
          {...props} // Spread standard HTML attributes
          {...inputProps} // Spread react-hook-form props
          onChange={(e) => {
            props.onChange?.(e); // User handler
            if (inputProps.onChange) inputProps.onChange(e); // RHF handler
          }}
          onFocus={(e) => {
            props.onFocus?.(e);
            setIsFocused(true);
          }}
          onBlur={(e) => {
            props.onBlur?.(e);
            setIsFocused(e.target.value !== '');
          }}
          className={`peer h-full flex-1 border-0 bg-transparent px-2 font-textFont focus:outline-none focus:ring-0
            ${isDark
              ? 'text-custom-whiteD-200 placeholder:text-placeholderDark'
              : 'text-custom-dark placeholder:text-inputLightDisabled'
            }
          `}
        />
        <label
          htmlFor={name}
          id={error ? `${name}-error` : undefined}
          className={`pointer-events-none absolute px-1 font-textFont transition-all duration-200 ease-in-out
            ${isLabelFloating ? 'left-3 -top-2 text-[12px] opacity-100' : children ? 'left-[108px] top-1/2 -translate-y-1/2 text-[14px]' : 'left-3 top-1/2 -translate-y-1/2 text-[14px]'}
            ${error
              ? (isDark ? '!text-errorColorDark' : '!text-errorColor')
              : (isLabelFloating
                ? (isDark ? 'text-azul-m-200' : 'text-azul-m-500')
                : 'text-inputLightDisabled'
              )
            }
          `}
        >
          {error ? (
            <span className={`font-textFont text-xs ${isDark ? 'text-errorTextColorDark' : 'text-errorColor'} `}>
              {error}
            </span>
          ) : (
            <span>{label}</span>
          )}
        </label>
      </div>
    </div>
  );
};

export default BottomBorderInput;
