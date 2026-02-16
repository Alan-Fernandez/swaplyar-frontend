import { ChangeEvent, Fragment, useEffect, useRef } from 'react';
import { UseFormRegister, UseFormWatch, UseFormSetValue } from 'react-hook-form';
import clsx from 'clsx';

interface VerificationCodeInputProps {
  // Control del formulario
  register: UseFormRegister<any>;
  watch: UseFormWatch<any>;
  setValue: UseFormSetValue<any>;

  // Callbacks
  onComplete?: (code: string) => void | Promise<void>;
  onChange?: (code: string) => void;

  // Estados
  isDisabled?: boolean;
  isLoading?: boolean;
  error?: string | boolean;

  // Estilos
  isDark?: boolean;
  className?: string;

  // Configuración
  codeLength?: number;
  fieldName?: string;

  // Funciones adicionales
  clearErrors?: () => void;
}

export const VerificationCodeInput: React.FC<VerificationCodeInputProps> = ({
  register,
  watch,
  setValue,
  onComplete,
  onChange,
  isDisabled = false,
  isLoading = false,
  error,
  className = '',
  codeLength = 6,
  fieldName = 'verificationCode',
  clearErrors,
}) => {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleInputChange = (index: number, event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;

    if (/^\d*$/.test(value)) {
      if (clearErrors) {
        clearErrors();
      }

      const newVerificationCode = [...(watch(fieldName) || Array(codeLength).fill(''))];
      // Take only the last character if multiple are typed (though maxLength handles this usually)
      const lastChar = value.slice(-1);
      newVerificationCode[index] = lastChar;
      setValue(fieldName, newVerificationCode);

      // Callback onChange
      if (onChange) {
        onChange(newVerificationCode.join(''));
      }

      // Auto-navegación al siguiente input
      if (lastChar && index < codeLength - 1) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyDown = (index: number, event: React.KeyboardEvent<HTMLInputElement>) => {
    const { key } = event;
    const currentVal = watch(`${fieldName}.${index}`);

    if (key === 'Backspace') {
      if (!currentVal && index > 0) {
        // If empty, move back and delete previous
        event.preventDefault();
        const newCode = [...(watch(fieldName) || Array(codeLength).fill(''))];
        newCode[index - 1] = '';
        setValue(fieldName, newCode);
        inputRefs.current[index - 1]?.focus();
      } else if (currentVal) {
        // If has value, standard backspace clears it (native behavior), but we ensure sync
        // Using native behavior is fine, but we might want to prevent default if we want custom control
        // For now let native handle clearing the current char
      }
    } else if (key === 'ArrowLeft') {
      event.preventDefault();
      if (index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    } else if (key === 'ArrowRight') {
      event.preventDefault();
      if (index < codeLength - 1) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();

    if (clearErrors) {
      clearErrors();
    }

    const pastedData = event.clipboardData.getData('text').replace(/\s/g, '');
    const characters = pastedData.slice(0, codeLength).split('');

    characters.forEach((char, i) => {
      // Find the appropriate index to start pasting from?
      // Usually paste starts from index 0 or current focused index.
      // Let's assume start from 0 for simplicity or map to current availability.
      // Actually, standard OTP paste fills from 0 usually.
      if (i < codeLength) {
        setValue(`${fieldName}.${i}`, char);
      }
    });

    // Callback onChange
    if (onChange) {
      onChange(characters.join(''));
    }

    // Focus the last filled input or the first empty one
    const focusIndex = Math.min(characters.length, codeLength - 1);
    inputRefs.current[focusIndex]?.focus();
  };

  // Auto-submit cuando se completa el código
  const verificationCodeValues = watch(fieldName);

  useEffect(() => {
    if (onComplete) {
      const code = verificationCodeValues?.join('') || '';

      if (code.length === codeLength && /^\d+$/.test(code) && !isLoading && !error) {
        onComplete(code);
      }
    }
  }, [verificationCodeValues, onComplete, codeLength, isLoading, error]);

  return (
    <div className={clsx('flex justify-center', className)}>
      {[...Array(codeLength)].map((_, index) => {
        const hasValue = watch(`${fieldName}.${index}`)?.length > 0;

        return (
          <Fragment key={index}>
            <div className={clsx('relative size-[46px] rounded-full md:size-[56px] lg:size-[58px]')}>
              <input
                id={`code-${index}`}
                type="text"
                maxLength={1}
                disabled={isDisabled || isLoading}
                className={clsx(
                  // Estilos base
                  'h-full w-full rounded-full border-2 border-[#90B0FE] bg-transparent p-0 text-center text-2xl text-inputLight transition-all duration-200 hover:border-[#012A8E] focus:border-[#012A8E] focus:shadow-[inset_0_0_6px_1px_rgba(1,42,142,0.3)] focus:outline-none dark:border-[#FAF6EF] dark:text-marfil dark:hover:border-[#012A8E80] dark:focus:border-4 dark:focus:border-[#012A8E80] dark:focus:shadow-[inset_0_0_6px_1px_rgba(250,246,239,0.5)] sm:text-3xl',
                  // Estado con valor
                  hasValue && !error
                    ? '!border-custom-blue shadow-[inset_0px_0_6px_1px_rgba(1,42,142,0.3)] dark:!border-custom-whiteD-500 dark:shadow-[inset_0_0_6px_1px_rgba(1,42,142,0.5)]'
                    : '',
                  // Estado de error
                  error ? 'border-errorColor focus:shadow-[inset_0_2px_4px_0_rgba(240,82,82,0.3)]' : '',
                )}
                ref={(el) => {
                  register(`${fieldName}.${index}`).ref(el);
                  inputRefs.current[index] = el;
                }}
                onPaste={handlePaste}
                onChange={(event) => handleInputChange(index, event)}
                onKeyDown={(event) => handleKeyDown(index, event)}
              />
            </div>
          </Fragment>
        );
      })}
    </div>
  );
};
