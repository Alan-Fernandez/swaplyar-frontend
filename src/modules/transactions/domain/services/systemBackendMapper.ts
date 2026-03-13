import { TotalRequest } from './conversionsApi';
import { useSystemStore } from '@/src/modules/transactions/application/stores/useSystemStore';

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

export function mapSystemsToTotalPayload(fromId: SystemBackendId, toId: SystemBackendId, amount: number): TotalRequest {

  const { selectedSendingSystem, selectedReceivingSystem } = useSystemStore.getState();

  const staticFrom = systemToBackend[fromId];
  const staticTo = systemToBackend[toId];
  const fromCurrency = selectedSendingSystem?.coin || staticFrom?.currency || 'USD';
  const toCurrency = selectedReceivingSystem?.coin || staticTo?.currency || 'ARS';

  const fromPlatform = selectedSendingSystem?.originalProviderId || staticFrom?.platform || fromId;
  const toPlatform = selectedReceivingSystem?.originalProviderId || staticTo?.platform || toId;

  return {
    amount,
    from: fromCurrency,
    to: toCurrency,
    fromPlatformId: fromPlatform,
    toPlatformId: toPlatform,
  } as TotalRequest;
}