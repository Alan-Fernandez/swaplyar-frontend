import { TotalRequest } from './conversionsApi';
import { useSystemStore } from '@/src/modules/transactions/application/stores/useSystemStore';
import { System } from '@/src/modules/shared/domain/types/data';

export type SystemBackendId = string;

export const systemToBackend: Record<string, { currency: string; platform: string }> = {
  bank: { currency: 'ARS', platform: 'Banco ARS' },
  paypal: { currency: 'USD', platform: 'PayPal USD' },
  payoneer_usd: { currency: 'USD', platform: 'Payoneer USD' },
  payoneer_eur: { currency: 'EUR', platform: 'Payoneer EUR' },
  wise_usd: { currency: 'USD', platform: 'wise USD' },
  wise_eur: { currency: 'EUR', platform: 'wise EUR' },
  tether: { currency: 'USD', platform: 'tether USD' },
  pix: { currency: 'BRL', platform: 'pix BRL' },
};

function resolveCurrency(system?: Pick<System, 'id' | 'coin'> | null): 'USD' | 'EUR' | 'ARS' | 'BRL' {
  if (!system) {
    return 'USD';
  }

  const staticMapping = systemToBackend[system.id];
  if (staticMapping) {
    return staticMapping.currency as 'USD' | 'EUR' | 'ARS' | 'BRL';
  }

  if (system.coin === 'USDT') {
    return 'USD';
  }

  return (system.coin as 'USD' | 'EUR' | 'ARS' | 'BRL') || 'USD';
}

function resolvePlatformId(system?: Pick<System, 'id' | 'originalProviderId'> | null): string {
  if (system?.originalProviderId) {
    return system.originalProviderId;
  }

  const staticMapping = system?.id ? systemToBackend[system.id] : undefined;
  return staticMapping?.platform || system?.id || '';
}

export function mapSystemsToTotalPayload(fromId: SystemBackendId, toId: SystemBackendId, amount: number): TotalRequest {
  const { selectedSendingSystem, selectedReceivingSystem } = useSystemStore.getState();

  const fromSystem =
    selectedSendingSystem?.id === fromId
      ? selectedSendingSystem
      : selectedReceivingSystem?.id === fromId
        ? selectedReceivingSystem
        : ({ id: fromId, coin: systemToBackend[fromId]?.currency } as Pick<System, 'id' | 'coin'>);

  const toSystem =
    selectedReceivingSystem?.id === toId
      ? selectedReceivingSystem
      : selectedSendingSystem?.id === toId
        ? selectedSendingSystem
        : ({ id: toId, coin: systemToBackend[toId]?.currency } as Pick<System, 'id' | 'coin'>);

  const fromCurrency = resolveCurrency(fromSystem);
  const toCurrency = resolveCurrency(toSystem);
  const fromPlatform = resolvePlatformId(fromSystem);
  const toPlatform = resolvePlatformId(toSystem);

  return {
    amount,
    from: fromCurrency,
    to: toCurrency,
    fromPlatformId: fromPlatform,
    toPlatformId: toPlatform,
  } as TotalRequest;
}
