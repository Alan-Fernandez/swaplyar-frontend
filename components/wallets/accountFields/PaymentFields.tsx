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
        label="Nombre de la cuenta"
        name="accountAlias"
        register={register}
        validation={{
          required: 'El nombre de la cuenta es obligatorio',
          minLength: { value: 2, message: 'Debe tener al menos 2 caracteres' },
        }}
        error={errors.accountAlias?.message}
        placeholder="Nombre de la cuenta"
      />

      <CustomInput
        label="Nombre"
        name="firstName"
        register={register}
        validation={{
          required: 'El nombre es obligatorio',
          minLength: { value: 2, message: 'Debe tener al menos 2 caracteres' },
        }}
        error={errors.firstName?.message}
        placeholder="Nombre"
      />

      <CustomInput
        label="Apellido"
        name="lastName"
        register={register}
        validation={{
          required: 'El apellido es obligatorio',
          minLength: { value: 2, message: 'Debe tener al menos 2 caracteres' },
        }}
        error={errors.lastName?.message}
        placeholder="Apellido"
      />

      <CustomInput
        label="Correo electrónico"
        name="email"
        type="email"
        register={register}
        validation={{
          required: 'El correo es obligatorio',
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Correo electrónico inválido',
          },
        }}
        error={errors.email?.message}
        placeholder="Correo electrónico"
      />

      <input type="hidden" {...register('currency')} value={currency} />
      {/* Esta hardcodeado por ahora */}
      <input type="hidden" {...register('paymentProviderId')} value="8387cd06-a946-40a9-bb49-46c4f81aaf9d" />
      <input type="hidden" {...register('ownerType')} value={ownerType} />
    </>
  );
};

export default PaymentFields;
