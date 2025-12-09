'use client';

import CustomInput from '@/components/ui/Input/CustomInput';

interface PaymentFieldsProps {
  register: any;
  errors: any;
  currency: 'USD' | 'EUR';
  ownerType: 'individual';
  defaultValues?: {
    accountAlias?: string;
    firstName?: string;
    lastName?: string;
    email?: string;
  };
}

const PaymentFields: React.FC<PaymentFieldsProps> = ({ register, errors, currency, ownerType, defaultValues }) => {
  return (
    <>
      <CustomInput
        label="Alias"
        name="accountAlias"
        register={register}
        validation={{
          required: 'El alias de la cuenta es obligatorio',
          minLength: { value: 2, message: 'Debe tener al menos 2 caracteres' },
        }}
        error={errors.accountAlias?.message}
        placeholder="Alias de la cuenta"
        defaultValue={defaultValues?.accountAlias}
      />

      <CustomInput
        label="Correo electrónico"
        name="emailAccount"
        type="email"
        register={register}
        validation={{
          required: 'El correo es obligatorio',
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Correo electrónico inválido',
          },
        }}
        error={errors.emailAccount?.message}
        placeholder="Correo electrónico"
        defaultValue={defaultValues?.email}
      />

      <input type="hidden" {...register('currency')} value={currency} />
      <input type="hidden" {...register('ownerType')} value={ownerType} />
    </>
  );
};

export default PaymentFields;
