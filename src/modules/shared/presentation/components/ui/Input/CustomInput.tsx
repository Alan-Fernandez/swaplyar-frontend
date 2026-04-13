'use client';
import React from 'react';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';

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
  className?: string;
  classNameInput?: string;
  maxLength?: number;
  isSelect?: boolean;
}

const CustomInput: React.FC<CustomInputProps> = ({
  label,
  type = 'text',
  value,
  defaultValue,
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
}) => {
  const [isFocused, setIsFocused] = React.useState(false);
  const [internalValue, setInternalValue] = React.useState('');
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const inputProps = register ? register(name, validation) : {};
  const { isDark } = useDarkTheme();
  const isControlled = value !== undefined;

  // Combinar la ref de react-hook-form con nuestra ref interna
  const { ref: registerRef } = inputProps as { ref?: (instance: HTMLInputElement | null) => void };
  const combinedRef = React.useCallback(
    (element: HTMLInputElement | null) => {
      if (registerRef) {
        registerRef(element);
      }
      inputRef.current = element;
    },
    [registerRef],
  );

  const hasValue = (isControlled ? value : internalValue) !== '';
  const isLabelFloating = isFocused || hasValue;

  // Verificar si el input tiene valor al montarse o actualizarse (para modo edición)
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
    <div className={['relative w-full', className].filter(Boolean).join(' ')}>
      <div
        className={[
          'flex h-[40px] w-full items-center rounded-2xl border transition-colors duration-150 sm:h-[45px] md:h-[50px]',
          children ? '' : 'px-2',
          error
            ? isDark
              ? 'border-errorColorDark bg-custom-grayD-900 text-custom-whiteD-200 focus-within:border-errorColorDark'
              : 'text-custom-dark border-errorColor bg-custom-whiteD-200 focus-within:border-errorColor'
            : isDark
              ? 'border-inputLightDisabled bg-custom-grayD-900 text-custom-whiteD-200 focus-within:border-custom-whiteD-200 hover:border-custom-whiteD-200'
              : 'text-custom-dark border-inputLightDisabled bg-custom-whiteD-200 focus-within:border-inputLight hover:border-inputLight',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {children && <div className={`pr-2' flex items-center ${isSelect ? 'pl-2.5' : ''}`}>{children}</div>}
        <input
          type={type}
          name={name}
          disabled={disabled}
          readOnly={readOnly}
          maxLength={maxLength}
          {...inputProps}
          ref={combinedRef}
          value={isControlled ? value : undefined}
          defaultValue={defaultValue}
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
          className={[
            'peer flex-1 border-none bg-transparent px-2 font-textFont focus:outline-none focus:ring-0',
            classNameInput,
            isDark
              ? 'text-custom-whiteD-200 placeholder:text-placeholderDark'
              : 'text-custom-dark placeholder:text-inputLightDisabled',
          ]
            .filter(Boolean)
            .join(' ')}
        />
        <label
          htmlFor={name}
          className={[
            'pointer-events-none absolute px-1 font-textFont transition-all duration-200 ease-in-out',
            isLabelFloating ? 'left-3' : children && !isSelect ? 'left-[108px]' : 'left-3',
            isLabelFloating
              ? `-top-2 text-[12px] opacity-100 ${isDark ? 'bg-inputDark' : 'bg-custom-whiteD-200'}`
              : 'top-1/2 -translate-y-1/2 text-[14px]',
            'text-inputLightDisabled',
            error && (isDark ? '!text-errorColorDark' : '!text-errorColor'),
            isDark
              ? 'peer-hover:text-custom-whiteD-200 peer-focus:text-custom-whiteD-200 hover:border-custom-whiteD-200 hover:text-custom-whiteD-200 focus:border-custom-whiteD-200 dark:bg-custom-grayD-900'
              : 'peer-hover:text-inputLight peer-focus:text-inputLight',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {label}
        </label>
      </div>
      {error && (
        <span
          className={[
            'absolute left-3 top-[-0.5rem] px-1 font-textFont text-xs',
            isDark ? 'text-errorTextColorDark dark:bg-custom-grayD-900' : 'bg-custom-whiteD-200 text-errorColor',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {error}
        </span>
      )}
    </div>
  );
};

export default CustomInput;
