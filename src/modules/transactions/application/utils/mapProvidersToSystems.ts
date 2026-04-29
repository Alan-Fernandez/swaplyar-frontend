import { System } from '@/src/modules/shared/domain/types/data';
import { systems as fallbackSystems } from '@/src/modules/transactions/domain/constants/dataCoins';
import { BackendPaymentProvider } from '@/src/modules/transactions/domain/types/paymentProviders.type';

const LEGACY_SYSTEM_BY_KEY: Record<string, string> = {
  'transfer-pesos-argentinos:ARS': 'bank',
  'bank:ARS': 'bank',
  'pix:BRL': 'pix',
  'paypal:USD': 'paypal',
  'payoneer:USD': 'payoneer_usd',
  'payoneer:EUR': 'payoneer_eur',
  'receiver-crypto:USDT': 'tether',
  'receiver-crypto:USD': 'tether',
  'receiver_crypto:USDT': 'tether',
  'receiver_crypto:USD': 'tether',
  'tether:USDT': 'tether',
  'tether:USD': 'tether',
};

function inferCurrencyCode(code?: string | null, name?: string | null): string | null {
  if (code) {
    return code.toUpperCase();
  }

  const normalizedName = name?.toLowerCase() ?? '';
  if (normalizedName.includes('peso')) return 'ARS';
  if (normalizedName.includes('dólar') || normalizedName.includes('dolar')) return 'USD';
  if (normalizedName.includes('euro')) return 'EUR';
  if (normalizedName.includes('real')) return 'BRL';

  return null;
}

function resolveLegacySystem(providerCode: string, currencyCode: string): System | undefined {
  const legacyId = LEGACY_SYSTEM_BY_KEY[`${providerCode}:${currencyCode}`];
  return legacyId ? fallbackSystems.find((system) => system.id === legacyId) : undefined;
}

function buildCoinSign(currencyCode: string, symbol?: string | null): string {
  if (symbol?.trim()) {
    return symbol;
  }

  return currencyCode;
}

export function mapProvidersToSystems(
  providers: BackendPaymentProvider[] | null | undefined,
  baseSystems: System[] = fallbackSystems,
): System[] {
  if (!providers || providers.length === 0) {
    return baseSystems;
  }

  const mappedSystems = new Map<string, System>();

  for (const provider of providers) {
    if (!provider?.supportedCurrencies?.length || !provider.code) {
      continue;
    }

    const providerCode = provider.code.toLowerCase();
    const platformCode = provider.paymentPlatform?.code?.toLowerCase();

    for (const currency of provider.supportedCurrencies) {
      const currencyCode = inferCurrencyCode(currency.code, currency.name);
      if (!currencyCode) {
        continue;
      }

      const legacySystem =
        resolveLegacySystem(providerCode, currencyCode) || resolveLegacySystem(platformCode ?? '', currencyCode);
      if (!legacySystem) {
        continue;
      }

      const systemId = legacySystem.id;
      const fallbackSystem = baseSystems.find((system) => system.id === systemId) ?? legacySystem;

      if (mappedSystems.has(systemId)) {
        continue;
      }

      mappedSystems.set(systemId, {
        id: systemId,
        name: fallbackSystem.name || provider.name,
        logo: provider.logoUrl || fallbackSystem?.logo || '',
        logoDark: provider.logoDarkUrl || provider.logoUrl || fallbackSystem?.logoDark || '',
        isDisabled: false,
        coin: fallbackSystem.coin,
        paymentMethod: fallbackSystem?.paymentMethod || providerCode,
        coinSign: buildCoinSign(fallbackSystem.coin, currency.symbol),
        originalProviderId: provider.paymentProviderId || provider.id,
        originalPaymentPlatformId: provider.paymentPlatform?.paymentPlatformId,
      });
    }
  }

  return Array.from(mappedSystems.values());
}
