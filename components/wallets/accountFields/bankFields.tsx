'use client';

import CustomInput from '@/components/ui/Input/CustomInput';

import {
  getTransferIdentificationType,
  validateTaxIdentification,
} from '@/utils/validationUtils';

interface BankFieldsProps {
  register: any;
  errors: any;
  defaultValues?: {
    firstName?: string;
    lastName?: string;
    bankName?: string;
    documentValue?: string;
    accountNumber?: string;
    currency?: string;
  };
}

const BankFields = ({ register, errors, defaultValues }: BankFieldsProps) => (
  <>
    <input type="hidden" {...register('accountType')} defaultValue="bank" />
    <input type="hidden" {...register('currency')} defaultValue={defaultValues?.currency || 'ARS'} />
    <input type="hidden" {...register('ownerType')} defaultValue="individual" />
    <input type="hidden" {...register('ownerType')} defaultValue="individual" />

    <CustomInput
      label="Nombre"
      name="firstName"
      placeholder="Nombre"
      register={register}
      validation={{ required: 'El nombre es obligatorio' }}
      error={errors.firstName?.message}
      defaultValue={defaultValues?.firstName}
    />

    <CustomInput
      label="Apellido"
      name="lastName"
      placeholder="Apellido"
      register={register}
      validation={{ required: 'El apellido es obligatorio' }}
      error={errors.lastName?.message}
      defaultValue={defaultValues?.lastName}
    />

    <CustomInput
      label="Nombre del banco"
      name="bankName"
      placeholder="Nombre del banco"
      register={register}
      validation={{ required: 'El nombre del banco es obligatorio' }}
      error={errors.bankName?.message}
      defaultValue={defaultValues?.bankName}
    />

    <CustomInput
      label="DNI/CUIT/CUIL"
      name="documentValue"
      placeholder="DNI/CUIT/CUIL"
      register={register}
      validation={{
        required: 'El DNI/CUIT/CUIL es obligatorio',
        validate: validateTaxIdentification,
      }}
      error={errors.documentValue?.message}
      defaultValue={defaultValues?.documentValue}
    />

    <CustomInput
      label="CBU/CVU/ALIAS"
      name="accountNumber"
      placeholder="CBU/CVU/ALIAS"
      register={register}
      validation={{
        required: 'El CBU/CVU/ALIAS es obligatorio',
        validate: (value: string) => {
          const tipo = getTransferIdentificationType(value);
          if (tipo) return true;
          return 'El formato de CBU/CVU/ALIAS es inválido';
        },
      }}
      error={errors.accountNumber?.message}
      defaultValue={defaultValues?.accountNumber}
    />
  </>
);

export default BankFields;
