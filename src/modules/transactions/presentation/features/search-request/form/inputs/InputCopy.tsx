import React, { FC, useState } from 'react';
import { UseFormRegister, FieldValues, FieldError } from 'react-hook-form';
import CustomInput from '@/src/modules/shared/presentation/components/ui/Input/CustomInput';
import { CopyButton } from '@/src/modules/shared/presentation/components/ui/CopyButton';

interface InputCopyProps {
  id: string;
  name: string;
  label?: string;
  type?: string;
  placeholder: string;
  register: UseFormRegister<FieldValues>;
  error?: FieldError;
  value?: string;
  disabled?: boolean;
  watch: (name: string) => string;
  rules?: object;
}

const InputCopy: FC<InputCopyProps> = ({
  id,
  name,
  label,
  type = 'text',
  placeholder,
  register,
  error,
  value,
  disabled,
  watch,
  rules,
}) => {
  const [valueForm, setValueForm] = useState<string | undefined>(watch(name));

  const { onChange, ...restRegister } = register(name, rules);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValueForm(event.target.value);
    onChange(event);
  };

  const textToCopy = value || valueForm || '';

  return (
    <div className="flex h-full flex-col">
      <div className="relative flex max-w-full items-center">
        <CustomInput
          name={name}
          label={label!}
          type={type}
          placeholder={placeholder}
          register={register}
          error={error?.message}
          value={value}
          disabled={disabled}
          className="w-full"
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2">
          <CopyButton textToCopy={textToCopy} size="lg" />
        </div>
      </div>
    </div>
  );
};

export default InputCopy;
