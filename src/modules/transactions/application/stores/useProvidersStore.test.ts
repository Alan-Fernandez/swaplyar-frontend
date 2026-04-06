import { beforeEach, describe, expect, it, vi } from 'vitest';
import { BackendPaymentProvider } from '../../domain/types/paymentProviders.type';
import { getPaymentProviders } from '../../infrastructure/actions/paymentProviders.action';
import { useProvidersStore } from './useProvidersStore';

vi.mock('../../infrastructure/actions/paymentProviders.action', () => ({
  getPaymentProviders: vi.fn(),
}));

const buildProvider = (overrides: Partial<BackendPaymentProvider> = {}): BackendPaymentProvider => ({
  id: 'provider-1',
  paymentProviderId: 'provider-1',
  name: 'PayPal',
  code: 'paypal',
  logoUrl: null as unknown as string,
  logoDarkUrl: null as unknown as string,
  supportedCurrencies: [],
  isActive: true,
  ...overrides,
});

describe('useProvidersStore', () => {
  beforeEach(() => {
    vi.mocked(getPaymentProviders).mockReset();
    useProvidersStore.setState({
      providers: [],
      isLoadingProviders: false,
      hasFetchedProviders: false,
      providersError: null,
    });
  });

  it('guarda solo providers activos cuando la carga es exitosa', async () => {
    vi.mocked(getPaymentProviders).mockResolvedValue([
      buildProvider({ paymentProviderId: 'active-provider', isActive: true }),
      buildProvider({ paymentProviderId: 'inactive-provider', isActive: false }),
    ]);

    const loadedProviders = await useProvidersStore.getState().fetchProviders();
    const state = useProvidersStore.getState();

    expect(loadedProviders).toHaveLength(1);
    expect(state.providers).toHaveLength(1);
    expect(state.providers[0]?.paymentProviderId).toBe('active-provider');
    expect(state.hasFetchedProviders).toBe(true);
    expect(state.providersError).toBeNull();
    expect(state.isLoadingProviders).toBe(false);
  });

  it('expone el error y conserva los providers previos cuando la carga falla', async () => {
    const previousProvider = buildProvider({ paymentProviderId: 'cached-provider' });
    useProvidersStore.setState({
      providers: [previousProvider],
      isLoadingProviders: false,
      hasFetchedProviders: false,
      providersError: null,
    });

    vi.mocked(getPaymentProviders).mockRejectedValue(new Error('backend unavailable'));

    const loadedProviders = await useProvidersStore.getState().fetchProviders();
    const state = useProvidersStore.getState();

    expect(loadedProviders).toEqual([previousProvider]);
    expect(state.providers).toEqual([previousProvider]);
    expect(state.hasFetchedProviders).toBe(false);
    expect(state.providersError).toBe('backend unavailable');
    expect(state.isLoadingProviders).toBe(false);
  });

  it('no vuelve a pedir providers si ya fueron cargados', async () => {
    const cachedProvider = buildProvider({ paymentProviderId: 'cached-provider' });
    useProvidersStore.setState({
      providers: [cachedProvider],
      isLoadingProviders: false,
      hasFetchedProviders: true,
      providersError: null,
    });

    const loadedProviders = await useProvidersStore.getState().fetchProviders();

    expect(loadedProviders).toEqual([cachedProvider]);
    expect(getPaymentProviders).not.toHaveBeenCalled();
  });

  it('permite forzar una recarga si el cache estaba vacio', async () => {
    useProvidersStore.setState({
      providers: [],
      isLoadingProviders: false,
      hasFetchedProviders: true,
      providersError: null,
    });
    vi.mocked(getPaymentProviders).mockResolvedValue([
      buildProvider({ paymentProviderId: 'fresh-provider', isActive: true }),
    ]);

    const loadedProviders = await useProvidersStore.getState().fetchProviders({ force: true });
    const state = useProvidersStore.getState();

    expect(getPaymentProviders).toHaveBeenCalledTimes(1);
    expect(loadedProviders[0]?.paymentProviderId).toBe('fresh-provider');
    expect(state.providers[0]?.paymentProviderId).toBe('fresh-provider');
    expect(state.hasFetchedProviders).toBe(true);
  });
});
