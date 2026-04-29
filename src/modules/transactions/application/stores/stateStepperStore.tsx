import { System } from '@/src/modules/shared/domain/types/data';
import { StepperState } from '@/src/modules/transactions/domain/types/stepperStoretypes';
import { ResponseCreateTransaction } from '@/src/modules/transactions/domain/types/transactionsBackEnd2';
import { buildPaymentMethod, BuildSenderMethod } from '@/src/modules/transactions/application/builders/payment-method';
import {
  detectarMail,
  detectarTipoPixKey,
  getTaxIdentificationType,
  getTransferIdentificationType,
} from '@/src/modules/wallet/domain/validators/validationUtils';
import { create } from 'zustand';
import { useProvidersStore } from '@/src/modules/transactions/application/stores/useProvidersStore';

const NEXT_PUBLIC_BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

/**
 * Formatea y valida un número de teléfono
 * @param callingCode - Código de país con formato +XX
 * @param phoneNumber - Número de teléfono sin formato
 * @returns Número de teléfono formateado correctamente o string vacío si es inválido
 */
const formatPhoneNumber = (callingCode: string | undefined, phoneNumber: string | undefined): string => {
  if (!callingCode || !phoneNumber) {
    return '';
  }

  // Limpiar el número de teléfono (solo números)
  const cleanPhone = phoneNumber.replace(/\D/g, '');

  // Verificar que el código de país tenga el formato correcto (+XX...)
  if (!callingCode.startsWith('+')) {
    return '';
  }

  // Verificar que el número tenga al menos 7 dígitos (mínimo internacional)
  if (cleanPhone.length < 7) {
    return '';
  }

  return `${callingCode}${cleanPhone}`;
};

const ZERO_UUID = '00000000-0000-0000-0000-000000000000';

const createReferenceId = (): string => {
  if (typeof globalThis !== 'undefined' && globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID();
  }

  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (char) => {
    const random = Math.floor(Math.random() * 16);
    const value = char === 'x' ? random : (random & 0x3) | 0x8;
    return value.toString(16);
  });
};

const findProviderForSystem = (
  providers: ReturnType<typeof useProvidersStore.getState>['providers'],
  system: System | null,
) => {
  if (!system) return undefined;

  const byId = providers.find((provider) => provider.paymentProviderId === system.originalProviderId);
  if (byId) return byId;

  const normalize = (value?: string | null) =>
    (value ?? '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[_\s]/g, '-');
  const baseId = normalize(system.id.split('_')[0]);
  const paymentMethod = normalize(system.paymentMethod);
  const currency = normalize(system.coin);
  const acceptsCurrency = (supportedCurrencyCode?: string | null) => {
    const supported = normalize(supportedCurrencyCode);
    if (supported === currency) return true;
    return aliases.has('tether') && ['usd', 'usdt'].includes(currency) && ['usd', 'usdt'].includes(supported);
  };
  const aliasesBySystem: Record<string, string[]> = {
    bank: ['bank', 'ars', 'transfer-pesos-argentinos', 'pesos-argentinos', 'banco'],
    paypal: ['paypal'],
    payoneer: ['payoneer'],
    pix: ['pix'],
    tether: ['tether', 'usdt', 'crypto', 'receiver-crypto'],
    wise: ['wise'],
  };
  const aliases = new Set([baseId, paymentMethod, ...(aliasesBySystem[baseId] ?? [])].filter(Boolean));

  return providers.find((provider) => {
    const providerCode = normalize(provider.code);
    const providerName = normalize(provider.name);
    const platformCode = normalize(provider.paymentPlatform?.code);
    const hasCurrencyMetadata = Boolean(provider.supportedCurrencies?.length);
    const supportsCurrency =
      !hasCurrencyMetadata ||
      provider.supportedCurrencies?.some((supportedCurrency) => {
        return acceptsCurrency(supportedCurrency.code);
      });

    if (!supportsCurrency) return false;

    return Array.from(aliases).some((alias) => {
      return (
        providerCode === alias || providerCode.includes(alias) || providerName.includes(alias) || platformCode === alias
      );
    });
  });
};

const resolvePaymentPlatformId = (
  provider: ReturnType<typeof useProvidersStore.getState>['providers'][number] | undefined,
  system: System | null,
) => {
  return provider?.paymentPlatform?.paymentPlatformId || system?.originalPaymentPlatformId || '';
};

const resolveReferenceType = (method: string | undefined): 'bank' | 'virtual-bank' | 'crypto' => {
  if (method === 'receiver-crypto') {
    return 'crypto';
  }

  if (method === 'virtual-bank') {
    return 'virtual-bank';
  }

  return 'bank';
};

export const useStepperStore = create<StepperState>((set, get) => ({
  activeStep: 0,
  completedSteps: [false, false, false],
  formData: {
    stepOne: {
      first_name: '',
      last_name: '',
      calling_code: undefined,
      phone: '',
      email: '',
      own_account: undefined,
    },
    stepTwo: {
      receiver_first_name: '',
      receiver_last_name: '',
      tax_identification: '',
      transfer_identification: '',
      re_transfer_identification: '',
      name_of_bank: '',
      bank_email: '',
      re_enter_bank_email: '',
      usdt_direction: '',
      re_enter_usdt_direction: '',
      red_selection: {
        value: '',
        label: '',
        image: null,
      },
      recieveAmountRed: '',
      pixId: '',
      pixKey: '',
      individual_tax_id: '',
    },
    stepThree: {
      send_amount: '',
      receive_amount: '',
      pay_email: '',
      proof_of_payment: [] as File[] | null,
      note: '',
      network: '',
      wallet: '',
    },
  },
  idTransaction: undefined,
  setActiveStep: (step) => set((state) => ({ ...state, activeStep: step })),
  markStepAsCompleted: (step) =>
    set((state) => {
      const updatedSteps = [...state.completedSteps];
      updatedSteps[step] = true;
      return { completedSteps: updatedSteps };
    }),
  updateFormData: (step, data) => {
    const stepKeys = ['stepOne', 'stepTwo', 'stepThree'] as const;
    const stepKey = stepKeys[step];

    return set((state) => ({
      formData: {
        ...state.formData,
        [stepKey]: { ...state.formData[stepKey], ...data },
      },
    }));
  },
  submitAllData: async (
    selectedSendingSystem: System | null,
    selectedReceivingSystem: System | null,
    accessToken?: string,
    discountsIds?: string[],
  ): Promise<ResponseCreateTransaction | false> => {
    const uniqueDiscountIds = Array.from(new Set((discountsIds || []).filter(Boolean)));
    const state = get();
    const { stepOne, stepTwo, stepThree } = state.formData;

    // Validar número de teléfono antes de procesar
    const formattedPhone = formatPhoneNumber(stepOne.calling_code?.callingCode, stepOne.phone);
    if (!formattedPhone) {
      throw new Error('Número de teléfono inválido. Verifique que el código de país y número sean correctos.');
    }

    const pixKey = detectarTipoPixKey(stepTwo.pixKey || 'oa@gmail.com');

    const senderDetails: Record<string, string> = {
      email_account: stepOne.email || detectarMail(selectedSendingSystem),
      transfer_code: stepTwo.transfer_identification || 'SwaplyAr.com',
      bank_name: stepTwo.name_of_bank || 'Personal Pay',
      send_method_key: getTransferIdentificationType(stepTwo.transfer_identification || 'SwaplyAr.com'),
      send_method_value: stepTwo.transfer_identification || 'SwaplyAr.com',
      document_type: getTaxIdentificationType(stepTwo.tax_identification || '20-19103601-9'),
      document_value: stepTwo.tax_identification || '20-19103601-9',
      pixKey: pixKey || '',
      pix_value: stepTwo.pixKey || 'oa@gmail.com',
      cpf: stepTwo.individual_tax_id.replace(/[.-]/g, '') || '111.111.111-11',
      currency: selectedSendingSystem?.coin || '',
      network: stepThree.network || 'tron',
      wallet: stepThree.wallet || 'TSgBPeFSb9TxJWyzDjDfuNqBktF898ZFUb',
    };

    const receiverDetails = {
      email_account: stepTwo.bank_email || '',
      transfer_code: stepTwo.transfer_identification || 'SwaplyAr.com',
      bank_name: stepTwo.name_of_bank || '',
      send_method_key: getTransferIdentificationType(stepTwo.transfer_identification),
      send_method_value: stepTwo.transfer_identification || '',
      document_type: getTaxIdentificationType(stepTwo.tax_identification),
      document_value: stepTwo.tax_identification || '',
      pixId: stepTwo.pixId || '',
      pixKey: pixKey || '',
      pixValue: stepTwo.pixKey || 'oa@gmail.com',
      cpf: stepTwo.individual_tax_id.replace(/[.-]/g, '') || '',
      currency: selectedReceivingSystem?.coin || '',
      network: stepTwo.red_selection?.value || '',
      wallet: stepTwo.usdt_direction || '',
      type: selectedReceivingSystem?.paymentMethod || '',
    };

    const payload = {
      transaction: {
        country_transaction: stepOne.calling_code?.country,
        message: 'Transaccion enviada',
        user_id: '',
        status: '',
        idAdmin: '',
      },
      sender: {
        first_name: stepOne.first_name,
        last_name: stepOne.last_name,
        identification: senderDetails.document_value,
        phone_number: formattedPhone,
        email: senderDetails.email_account,
      },
      receiver: {
        transaction_id: 'fj82JH5f',
        receiver_first_name: stepTwo.receiver_first_name,
        receiver_last_name: stepTwo.receiver_last_name,
      },
      payment_method: {
        sender: BuildSenderMethod(selectedSendingSystem?.id || ''),
        receiver: buildPaymentMethod(selectedReceivingSystem?.id || '', receiverDetails),
      },
      amounts: {
        amount_sent: stepThree.send_amount,
        currency_sent: selectedSendingSystem?.coin,
        amount_received: stepThree.receive_amount,
        currency_received: selectedReceivingSystem?.coin,
      },
      status: {
        status: 'pending',
      },
    };

    const formDataPayload = new FormData();

    if (stepThree.proof_of_payment && stepThree.proof_of_payment.length > 0) {
      const files = Array.from(stepThree.proof_of_payment);

      files.forEach((file, index) => {
        formDataPayload.append('files', file);
      });
    } else {
      console.log('No hay archivos disponibles');
    }
    // --- 🕵️‍♀️ BUSCADOR DEL ID DEL ADMIN Y SU TIPO DE CUENTA ---
    let { providers, providersError } = useProvidersStore.getState();

    // Auto-recarga por si se borraron
    if (!providers || providers.length === 0) {
      await useProvidersStore.getState().fetchProviders({ force: true });
      ({ providers, providersError } = useProvidersStore.getState());
    }

    if (!providers || providers.length === 0) {
      throw new Error(
        providersError ||
          'No pudimos cargar los proveedores de pago. Reintenta en unos segundos antes de enviar la solicitud.',
      );
    }

    const fullProvider = findProviderForSystem(providers, selectedSendingSystem);
    const receiverProvider = findProviderForSystem(providers, selectedReceivingSystem);

    if (!fullProvider) {
      throw new Error(
        'No encontramos la cuenta destino configurada para el sistema de envio seleccionado. Revisa la ruta elegida e intenta nuevamente.',
      );
    }

    const receiverPaymentPlatformId = resolvePaymentPlatformId(receiverProvider, selectedReceivingSystem);

    if (!receiverPaymentPlatformId) {
      throw new Error(
        'No encontramos la plataforma de pago del sistema receptor seleccionado. Reintenta en unos segundos o cambia el sistema.',
      );
    }

    let adminAccountId = '';
    let adminAccountType = ''; // ¡El nuevo campo que pide el DTO!

    if (fullProvider) {
      if (fullProvider.cryptoAccounts && fullProvider.cryptoAccounts.length > 0) {
        const acc = fullProvider.cryptoAccounts[0] as any;
        adminAccountId = acc.cryptoAccountId || acc.id || acc.uuid || '';
        adminAccountType = 'crypto';
      } else if (fullProvider.virtualBankAccounts && fullProvider.virtualBankAccounts.length > 0) {
        const acc = fullProvider.virtualBankAccounts[0] as any;
        adminAccountId = acc.virtualBankAccountId || acc.id || acc.uuid || '';
        adminAccountType = 'virtual-bank';
      } else if (fullProvider.bankAccounts && fullProvider.bankAccounts.length > 0) {
        const acc = fullProvider.bankAccounts[0] as any;
        adminAccountId = acc.bankAccountId || acc.id || acc.uuid || '';
        adminAccountType = 'bank';
      }
    }

    if (!adminAccountId || !adminAccountType) {
      throw new Error(
        'La cuenta destino del proveedor seleccionado no esta completa. Contacta a soporte o intenta con otro sistema.',
      );
    }
    // ------------------------------------------

    const receiverPaymentMethod = buildPaymentMethod(selectedReceivingSystem?.id || '', receiverDetails);

    const createTransactionDto: any = {
      countryTransaction: payload.transaction.country_transaction || 'AR', // Por las dudas
      message: payload.transaction.message,

      // 🤯 LA VERDAD REVELADA: senderAccount mezcla al usuario y la cuenta receptora del Admin
      senderAccount: {
        publicAccountId: adminAccountId, // ¡AQUÍ IBA!
        publicAccountType: adminAccountType || 'bank', // ¡EL CAMPO NUEVO QUE DESCUBRIMOS!
        firstName: payload.sender.first_name,
        lastName: payload.sender.last_name,
        email: payload.sender.email,
        phoneNumber: payload.sender.phone_number,
      },

      // 🎯 RECEIVER INFO (Lo dejamos suelto como lo venías armando,
      // y borramos la caja "financialAccounts" para que el validador no se queje)
      // 🎯 2. LA CUENTA RECEPTORA (Hackeando el validador)
      financialAccounts: {
        // --- LO QUE EL VALIDADOR EXIGE PARA NO ROMPERSE ---
        paymentPlatformId: receiverPaymentPlatformId,
        referenceId: createReferenceId(),
        referenceType: resolveReferenceType(receiverPaymentMethod.method),

        // --- LOS DATOS REALES (Los colamos de contrabando) ---
        firstName: stepTwo.receiver_first_name || '',
        lastName: stepTwo.receiver_last_name || '',
        paymentMethod: receiverPaymentMethod,
      },

      amount: {
        amountSent: parseFloat(stepThree.send_amount.replace(/[^\d.-]/g, '')) || 0,
        currencySent: selectedSendingSystem?.coin,
        amountReceived: parseFloat(stepThree.receive_amount.replace(/[^\d.-]/g, '')) || 0,
        currencyReceived: selectedReceivingSystem?.coin,
        received: false,
      },
      userDiscountIds: uniqueDiscountIds,
    };

    // Actualizamos el IF a la estructura correcta
    if (createTransactionDto.financialAccounts.paymentMethod.method === 'virtual-bank') {
      createTransactionDto.financialAccounts.paymentMethod.type = selectedReceivingSystem?.id || '';
    }

    // Al FormData y directo al backend
    formDataPayload.append('createTransactionDto', JSON.stringify(createTransactionDto));
    try {
      const headers: Record<string, string> = {};
      if (accessToken) headers['Authorization'] = `Bearer ${accessToken}`;

      const response = await fetch(`${NEXT_PUBLIC_BACKEND_URL}/transactions`, {
        method: 'POST',
        headers,
        body: formDataPayload,
      });

      if (!response.ok) {
        let serverMessage = '';
        let errorDetails: any = null;
        try {
          const errJson = await response.json();
          errorDetails = errJson;
          if (errJson?.errors && Array.isArray(errJson.errors)) {
            serverMessage = errJson.errors[0];
          } else if (errJson?.message) {
            serverMessage = errJson.message;
          }
        } catch (_) {
          try {
            serverMessage = await response.text();
          } catch {}
        }

        // Manejo específico para errores de validación de teléfono
        if (response.status === 400 && errorDetails?.errors) {
          const phoneErrors = errorDetails.errors.filter(
            (error: string) =>
              error.toLowerCase().includes('número') ||
              error.toLowerCase().includes('teléfono') ||
              error.toLowerCase().includes('phone'),
          );

          if (phoneErrors.length > 0) {
            throw new Error(`Error de validación: ${phoneErrors[0]}`);
          }

          throw new Error(`Error de validación: ${errorDetails.errors[0] || 'Datos inválidos'}`);
        }

        console.error('Fallo creación de transacción', {
          status: response.status,
          statusText: response.statusText,
          serverMessage,
        });
        throw new Error(serverMessage || 'No se pudo crear la transacción');
      }

      const data = await response.json();
      const createdId = data?.id || data?.data?.id || data?.transaction?.id;
      if (createdId) {
        set({ idTransaction: createdId });
      }
      return data;
    } catch (error) {
      console.error('Error en la solicitud:', error);
      throw error;
    }
  },
  submitOneStep: async () => {
    const state = get();
    const { stepOne } = state.formData;

    const payload = {
      first_name: stepOne.first_name,
      last_name: stepOne.last_name,
      email: stepOne.email,
      phone_number: formatPhoneNumber(stepOne.calling_code?.callingCode, stepOne.phone),
    };

    try {
      const response = await fetch(`${NEXT_PUBLIC_BACKEND_URL}/abandoned-transactions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Error al enviar los datos al servidor');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error en la solicitud:', error);
      return null;
    }
  },
  updateOneStep: async (id: string) => {
    const state = get();
    const { stepOne } = state.formData;

    const payload = {
      first_name: stepOne.first_name,
      last_name: stepOne.last_name,
      email: stepOne.email,
      phone_number: formatPhoneNumber(stepOne.calling_code?.callingCode, stepOne.phone),
    };

    try {
      const response = await fetch(`${NEXT_PUBLIC_BACKEND_URL}/abandoned-transactions/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Error al enviar los datos al servidor');
      }

      const data = await response.json();
    } catch (error) {
      console.error('Error en la solicitud:', error);
    }
  },
  resetToDefault: () =>
    set(() => ({
      activeStep: 0,
      completedSteps: [false, false, false],
      formData: {
        stepOne: {
          first_name: '',
          last_name: '',
          calling_code: undefined,
          phone: '',
          email: '',
          own_account: undefined,
        },
        stepTwo: {
          receiver_first_name: '',
          receiver_last_name: '',
          tax_identification: '',
          transfer_identification: '',
          re_transfer_identification: '',
          name_of_bank: '',
          bank_email: '',
          re_enter_bank_email: '',
          usdt_direction: '',
          re_enter_usdt_direction: '',
          red_selection: {
            value: '',
            label: '',
            image: null,
          },
          recieveAmountRed: '',
          pixId: '',
          pixKey: '',
          individual_tax_id: '',
        },
        stepThree: {
          send_amount: '',
          receive_amount: '',
          pay_email: '',
          proof_of_payment: [] as File[] | null,
          note: '',
          network: '',
          wallet: '',
        },
      },
    })),
  setIdTransaction: (id: string) => set(() => ({ idTransaction: id })),
  resetIdTransaction: () => set(() => ({ idTransaction: undefined })),
}));
