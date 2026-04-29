import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useProvidersStore } from './useProvidersStore';
import { useStepperStore } from './stateStepperStore';

vi.mock('@/src/modules/transactions/application/builders/payment-method', () => ({
  buildPaymentMethod: vi.fn((selectedSystem: string) => {
    if (selectedSystem === 'tether') {
      return { method: 'receiver-crypto' };
    }

    if (selectedSystem === 'pix' || selectedSystem.startsWith('payoneer') || selectedSystem === 'paypal') {
      return { method: 'virtual-bank' };
    }

    return { method: 'bank' };
  }),
  BuildSenderMethod: vi.fn(() => ({ method: 'bank' })),
}));

vi.mock('@/src/modules/wallet/domain/validators/validationUtils', () => ({
  detectarMail: vi.fn(() => 'admin@swaplyar.com'),
  detectarTipoPixKey: vi.fn(() => 'email'),
  getTaxIdentificationType: vi.fn(() => 'dni'),
  getTransferIdentificationType: vi.fn(() => 'cbu'),
}));

describe('useStepperStore submitAllData', () => {
  beforeEach(() => {
    vi.restoreAllMocks();

    useStepperStore.getState().resetToDefault();
    useProvidersStore.setState({
      providers: [],
      isLoadingProviders: false,
      hasFetchedProviders: false,
      providersError: null,
      fetchProviders: vi.fn(async () => []),
    });

    useStepperStore.setState((state) => ({
      ...state,
      formData: {
        ...state.formData,
        stepOne: {
          ...state.formData.stepOne,
          first_name: 'Alan',
          last_name: 'Tester',
          email: 'alan@example.com',
          phone: '1122334455',
          calling_code: {
            callingCode: '+54',
            country: 'ARG',
          } as never,
        },
        stepTwo: {
          ...state.formData.stepTwo,
          receiver_first_name: 'Jane',
          receiver_last_name: 'Doe',
          tax_identification: '20123456789',
          transfer_identification: '000123',
          individual_tax_id: '111.111.111-11',
        },
        stepThree: {
          ...state.formData.stepThree,
          send_amount: '100',
          receive_amount: '95',
          proof_of_payment: [],
        },
      },
    }));
  });

  it('frena el envio cuando no logra cargar providers', async () => {
    const fetchSpy = vi.spyOn(global, 'fetch');
    const submitAllData = useStepperStore.getState().submitAllData;

    await expect(
      submitAllData(
        {
          id: 'paypal_usd',
          coin: 'USD',
          paymentMethod: 'virtual_bank',
          originalProviderId: 'provider-1',
        } as never,
        {
          id: 'bank_ars',
          coin: 'ARS',
          paymentMethod: 'bank',
          originalProviderId: 'platform-1',
        } as never,
      ),
    ).rejects.toThrow(
      'No pudimos cargar los proveedores de pago. Reintenta en unos segundos antes de enviar la solicitud.',
    );

    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('usa la cuenta publica virtual del provider pix cuando existe', async () => {
    const fetchSpy = vi.spyOn(global, 'fetch').mockResolvedValue({
      ok: true,
      json: vi.fn(async () => ({ id: 'tx-1' })),
    } as never);

    useProvidersStore.setState({
      providers: [
        {
          paymentProviderId: 'pix-provider-id',
          code: 'pix',
          name: 'Pix',
          isActive: true,
          bankAccounts: [],
          cryptoAccounts: [],
          virtualBankAccounts: [
            {
              virtualBankAccountId: 'pix-virtual-account-id',
            },
          ],
          supportedCurrencies: [],
        } as never,
        {
          paymentProviderId: 'bank-provider-id',
          code: 'transfer-pesos-argentinos',
          name: 'Bank',
          isActive: true,
          paymentPlatform: {
            paymentPlatformId: 'bank-platform-id',
            code: 'bank',
            title: 'Bank',
          },
          bankAccounts: [
            {
              bankAccountId: 'bank-account-id',
            },
          ],
          cryptoAccounts: [],
          virtualBankAccounts: [],
          supportedCurrencies: [],
        } as never,
      ],
      isLoadingProviders: false,
      hasFetchedProviders: true,
      providersError: null,
      fetchProviders: vi.fn(async () => []),
    });

    const submitAllData = useStepperStore.getState().submitAllData;

    await submitAllData(
      {
        id: 'pix',
        coin: 'BRL',
        paymentMethod: 'pix',
        originalProviderId: 'pix-provider-id',
      } as never,
      {
        id: 'bank',
        coin: 'ARS',
        paymentMethod: 'bank',
        originalProviderId: 'bank-provider-id',
      } as never,
    );

    expect(fetchSpy).toHaveBeenCalledTimes(1);

    const request = fetchSpy.mock.calls[0];
    expect(request?.[0]).toContain('/transactions');

    const formData = request?.[1]?.body as FormData;
    const dto = JSON.parse(formData.get('createTransactionDto') as string);

    expect(dto.senderAccount.publicAccountId).toBe('pix-virtual-account-id');
    expect(dto.senderAccount.publicAccountType).toBe('virtual-bank');
    expect(dto.financialAccounts.referenceId).not.toBe('00000000-0000-0000-0000-000000000000');
  });

  it('envia la plataforma del provider receptor y marca crypto para rutas hacia tether', async () => {
    const fetchSpy = vi.spyOn(global, 'fetch').mockResolvedValue({
      ok: true,
      json: vi.fn(async () => ({ id: 'tx-crypto-1' })),
    } as never);

    useStepperStore.setState((state) => ({
      ...state,
      formData: {
        ...state.formData,
        stepTwo: {
          ...state.formData.stepTwo,
          usdt_direction: 'TQvF7eW6PZb3z7gXhHjY9d5q3MfJ8X9qWm',
          red_selection: {
            value: 'tron',
            label: 'TRON',
            image: null,
          },
        },
      },
    }));

    useProvidersStore.setState({
      providers: [
        {
          paymentProviderId: 'pix-provider-id',
          code: 'pix',
          name: 'Pix',
          isActive: true,
          paymentPlatform: {
            paymentPlatformId: 'virtual-platform-id',
            code: 'virtual-bank',
            title: 'Virtual Bank',
          },
          bankAccounts: [],
          cryptoAccounts: [],
          virtualBankAccounts: [
            {
              virtualBankAccountId: 'pix-virtual-account-id',
            },
          ],
          supportedCurrencies: [],
        } as never,
        {
          paymentProviderId: 'tether-provider-id',
          code: 'tether',
          name: 'Tether',
          isActive: true,
          paymentPlatform: {
            paymentPlatformId: 'crypto-platform-id',
            code: 'crypto',
            title: 'Crypto',
          },
          bankAccounts: [],
          cryptoAccounts: [
            {
              cryptoAccountId: 'tether-crypto-account-id',
            },
          ],
          virtualBankAccounts: [],
          supportedCurrencies: [],
        } as never,
      ],
      isLoadingProviders: false,
      hasFetchedProviders: true,
      providersError: null,
      fetchProviders: vi.fn(async () => []),
    });

    const submitAllData = useStepperStore.getState().submitAllData;

    await submitAllData(
      {
        id: 'pix',
        coin: 'BRL',
        paymentMethod: 'pix',
        originalProviderId: 'pix-provider-id',
      } as never,
      {
        id: 'tether',
        coin: 'USD',
        paymentMethod: 'tether',
        originalProviderId: 'tether-provider-id',
      } as never,
    );

    expect(fetchSpy).toHaveBeenCalledTimes(1);

    const request = fetchSpy.mock.calls[0];
    const formData = request?.[1]?.body as FormData;
    const dto = JSON.parse(formData.get('createTransactionDto') as string);

    expect(dto.financialAccounts.paymentPlatformId).toBe('crypto-platform-id');
    expect(dto.financialAccounts.referenceType).toBe('crypto');
    expect(dto.financialAccounts.paymentMethod.method).toBe('receiver-crypto');
    expect(dto.financialAccounts.referenceId).not.toBe('00000000-0000-0000-0000-000000000000');
  });

  it('resuelve el provider receptor bank aunque el sistema venga sin originalProviderId', async () => {
    const fetchSpy = vi.spyOn(global, 'fetch').mockResolvedValue({
      ok: true,
      json: vi.fn(async () => ({ id: 'tx-bank-1' })),
    } as never);

    useProvidersStore.setState({
      providers: [
        {
          paymentProviderId: 'paypal-provider-id',
          code: 'paypal',
          name: 'PayPal',
          isActive: true,
          paymentPlatform: {
            paymentPlatformId: 'virtual-platform-id',
            code: 'virtual-bank',
            title: 'Virtual Bank',
          },
          bankAccounts: [],
          cryptoAccounts: [],
          virtualBankAccounts: [
            {
              virtualBankAccountId: 'paypal-virtual-account-id',
            },
          ],
          supportedCurrencies: [{ code: 'USD' }],
        } as never,
        {
          paymentProviderId: 'ars-provider-id',
          code: 'transfer-pesos-argentinos',
          name: 'Transferencia Pesos Argentinos',
          isActive: true,
          paymentPlatform: {
            paymentPlatformId: 'bank-platform-id',
            code: 'bank',
            title: 'Bank',
          },
          bankAccounts: [
            {
              bankAccountId: 'bank-account-id',
            },
          ],
          cryptoAccounts: [],
          virtualBankAccounts: [],
          supportedCurrencies: [{ code: 'ARS' }],
        } as never,
      ],
      isLoadingProviders: false,
      hasFetchedProviders: true,
      providersError: null,
      fetchProviders: vi.fn(async () => []),
    });

    const submitAllData = useStepperStore.getState().submitAllData;

    await submitAllData(
      {
        id: 'paypal',
        coin: 'USD',
        paymentMethod: 'paypal',
      } as never,
      {
        id: 'bank',
        coin: 'ARS',
        paymentMethod: 'ars',
      } as never,
    );

    const request = fetchSpy.mock.calls[0];
    const formData = request?.[1]?.body as FormData;
    const dto = JSON.parse(formData.get('createTransactionDto') as string);

    expect(dto.financialAccounts.paymentPlatformId).toBe('bank-platform-id');
  });
});
