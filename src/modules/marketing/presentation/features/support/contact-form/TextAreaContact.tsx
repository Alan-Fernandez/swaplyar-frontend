'use client';
import React from 'react';

interface AuthTextareaProps {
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
}

const AuthTextarea: React.FC<AuthTextareaProps> = ({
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
  className,
}) => {
  const [isFocused, setIsFocused] = React.useState(false);
  const inputProps = register ? register(name, validation) : {};

  return (
    <div className="relative w-full">
      <textarea
        name={name}
        rows={rows}
        defaultValue={defaultValue}
        value={value}
        disabled={disabled}
        {...inputProps}
        onChange={(e) => {
          onChange?.(e);
          if (inputProps.onChange) inputProps.onChange(e);
        }}
        onFocus={() => setIsFocused(true)}
        onBlur={(e) => setIsFocused(e.target.value !== '')}
        className={[
          `peer w-full resize-none rounded-2xl border bg-custom-whiteD-200 p-3 pt-5 font-titleFont text-lightText dark:bg-transparent dark:text-custom-whiteD-200 ${className}`,
          error
            ? '!border-errorColor text-errorColor hover:!border-errorColor focus:!border-errorColor focus:!ring-errorColor'
            : 'border-inputLightDisabled hover:border-inputLight focus:border-inputLight dark:border-custom-whiteD-200 dark:hover:border-custom-whiteD-200 dark:focus:border-custom-whiteD-200',
        ]
          .filter(Boolean)
          .join(' ')}
      />

      <label
        htmlFor={name}
        className={[
          'absolute left-3 px-1 font-textFont transition-all duration-200 ease-in-out',
          isFocused || value || defaultValue
            ? 'top-[-0.6rem] bg-custom-whiteD-200 text-[12px] opacity-100 dark:bg-custom-grayD-900'
            : 'top-3 text-[14px]',
          'text-inputLightDisabled peer-hover:text-inputLight peer-focus:text-inputLightDisabled dark:text-inputLightDisabled peer-hover:dark:text-custom-whiteD-200 peer-focus:dark:text-custom-whiteD-200',
          error && '!text-errorColor',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {label}
      </label>

      {error && (
        <span className="absolute left-3 top-[-0.6rem] bg-custom-whiteD-200 px-1 text-sm text-errorColor dark:bg-custom-grayD-900">
          {error}
        </span>
      )}
    </div>
  );
};

export default AuthTextarea;
