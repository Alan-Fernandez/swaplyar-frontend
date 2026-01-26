'use client';
import React from 'react';

interface AuthInputProps {
  label: string;
  type?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  placeholder?: string;
  name?: string;
  register?: any;
  validation?: any;
  disabled?: boolean;
}

const AuthInput: React.FC<AuthInputProps> = ({
  label,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  name,
  register,
  validation,
  disabled = false,
}) => {
  const [isFocused, setIsFocused] = React.useState(false);
  // Para compatibilidad con react-hook-form, value y onChange pueden venir de register
  const inputProps = register ? register(name, validation) : {};
  return (
    <div className="relative mb-4 flex w-full flex-col">
      <label
        htmlFor={name}
        className={[
          'absolute -top-5 left-0 mb-1 ml-2.5 transform font-textFont text-sm text-lightText transition-all duration-200 ease-in-out dark:text-darkText',
          isFocused || value || (inputProps && inputProps.value)
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-2 opacity-0',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={(e) => {
          onChange?.(e);
          if (inputProps.onChange) inputProps.onChange(e);
        }}
        placeholder={isFocused || value ? '' : placeholder}
        name={name}
        disabled={disabled}
        {...inputProps}
        onFocus={() => setIsFocused(true)}
        onBlur={(e) => setIsFocused(e.target.value !== '')}
        className={[
          'rounded-2xl border bg-custom-whiteD-200 p-2 focus:shadow-none focus:outline-none focus:ring-0 dark:bg-inputDark',
          (value || (inputProps && inputProps.value)) && 'mt-5 border-inputLight dark:border-lightText',
          error
            ? 'mb-0 !border-errorColor text-errorColor placeholder-errorColor'
            : 'mb-5 border-inputLightDisabled placeholder-inputLightDisabled hover:border-inputLight hover:placeholder-inputLight dark:border-transparent dark:text-lightText dark:placeholder-placeholderDark dark:hover:border-lightText dark:hover:placeholder-lightText',
        ]
          .filter(Boolean)
          .join(' ')}
      />
      {error && <span className="mb-5 ml-2.5 mt-1 text-sm text-errorColor">{error}</span>}
    </div>
  );
};

export default AuthInput;
