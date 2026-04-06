import { describe, expect, it } from 'vitest';
import { mapProvidersToSystems } from './mapProvidersToSystems';
import { BackendPaymentProvider } from '../../domain/types/paymentProviders.type';

describe('mapProvidersToSystems', () => {
  it('filtra combinaciones no soportadas por el calculador público', () => {
    const providers = [
      {
        id: '1',
        paymentProviderId: '1',
        name: 'Binance',
        code: 'binance',
        logoUrl: '',
        logoDarkUrl: '',
        isActive: true,
        supportedCurrencies: [
          { currencyId: 'btc', code: 'BTC', name: 'Bitcoin', symbol: 'BTC' },
          { currencyId: 'usdt', code: 'USDT', name: 'Tether', symbol: 'USDT' },
        ],
      },
      {
        id: '2',
        paymentProviderId: '2',
        name: 'Payoneer',
        code: 'payoneer',
        logoUrl: '',
        logoDarkUrl: '',
        isActive: true,
        supportedCurrencies: [
          { currencyId: 'ars', code: 'ARS', name: 'Pesos argentinos', symbol: '$' },
          { currencyId: 'brl', code: 'BRL', name: 'Real brasileño', symbol: 'R$' },
          { currencyId: 'usd', code: 'USD', name: 'Dólares', symbol: '$' },
          { currencyId: 'eur', code: 'EUR', name: 'Euros', symbol: '€' },
        ],
      },
    ] satisfies BackendPaymentProvider[];

    const systems = mapProvidersToSystems(providers);

    expect(systems.map((system) => system.id)).toEqual(['payoneer_usd', 'payoneer_eur']);
  });

  it('usa fallbacks visuales e ids legacy cuando el backend no envía logos', () => {
    const providers = [
      {
        id: '3',
        paymentProviderId: '3',
        name: 'Paypal',
        code: 'paypal',
        logoUrl: '',
        logoDarkUrl: '',
        isActive: true,
        supportedCurrencies: [
          { currencyId: 'usd', code: 'USD', name: 'Dólares', symbol: '$' },
          { currencyId: 'eur', code: 'EUR', name: 'Euros', symbol: '€' },
        ],
      },
      {
        id: '4',
        paymentProviderId: '4',
        name: 'Pix',
        code: 'pix',
        logoUrl: '',
        logoDarkUrl: '',
        isActive: true,
        supportedCurrencies: [{ currencyId: 'brl', code: 'BRL', name: 'Real brasileño', symbol: 'R$' }],
      },
    ] satisfies BackendPaymentProvider[];

    const systems = mapProvidersToSystems(providers);
    const paypal = systems.find((system) => system.id === 'paypal');
    const pix = systems.find((system) => system.id === 'pix');

    expect(paypal).toMatchObject({
      id: 'paypal',
      logo: expect.any(String),
      logoDark: expect.any(String),
      coin: 'USD',
    });
    expect(paypal?.logo).not.toBe('');
    expect(pix?.logo).not.toBe('');
  });

  it('normaliza tether USDT al sistema legacy tether con coin USD', () => {
    const providers = [
      {
        id: '5',
        paymentProviderId: '5',
        name: 'Tether',
        code: 'tether',
        logoUrl: '',
        logoDarkUrl: '',
        isActive: true,
        supportedCurrencies: [{ currencyId: 'usdt', code: 'USDT', name: 'Dólar Tether', symbol: '$' }],
      },
    ] satisfies BackendPaymentProvider[];

    const systems = mapProvidersToSystems(providers);

    expect(systems).toHaveLength(1);
    expect(systems[0]).toMatchObject({
      id: 'tether',
      coin: 'USD',
    });
  });
});
