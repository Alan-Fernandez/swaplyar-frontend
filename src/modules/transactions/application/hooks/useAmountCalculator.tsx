import { useState, useEffect, useRef, useCallback } from 'react';
import { useSystemStore } from '@/src/modules/transactions/application/stores/useSystemStore';
import { postTotal } from '@/src/modules/transactions/domain/services/conversionsApi';
import { mapSystemsToTotalPayload, SystemBackendId } from '../../domain/services/systemBackendMapper';
import { useRealtimeRates } from '@/src/modules/shared/application/hooks/useRealtimeRates';

export const useAmountCalculator = () => {
  const { selectedSendingSystem, selectedReceivingSystem } = useSystemStore();
  const [sendAmount, setSendAmount] = useState('');
  const [receiveAmount, setReceiveAmount] = useState('');
  const [isSendActive, setIsSendActive] = useState(true);
  const [rateForOne, setRateForOne] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const normalize = useCallback((value?: string) => value?.trim().toLowerCase().replace(/\s+/g, ' ') ?? '', []);

  // hook para recibir tasas en tiempo real
  const { rateUpdate, conversionResult, sendCalculation, waitForConnection } = useRealtimeRates();
  //refs para comprar los rates y las comissions anteriores
  const activePairRef = useRef<{
    from?: string;
    to?: string;
    fromPlatform?: string;
    toPlatform?: string;
  } | null>(null);
  const lastRateRef = useRef<number | null>(null);
  const lastCommissionRef = useRef<number | null>(null);
  useEffect(() => {
    if (rateUpdate) {
      console.log('📡 Actualización recibida desde el WS:', rateUpdate);
    }
  }, [rateUpdate]);

  const calculate = useCallback(
    async (amount: number, inverse = false, isRateOnly = false) => {
      if (
        !selectedSendingSystem ||
        !selectedReceivingSystem ||
        isNaN(amount) ||
        !selectedSendingSystem.originalProviderId ||
        !selectedReceivingSystem.originalProviderId
      ) {
        console.warn('⏳ Esperando UUIDs reales de los proveedores...');
        return;
      }

      const payload = {
        amount,
        from: (inverse ? selectedReceivingSystem.coin : selectedSendingSystem.coin) as 'USD' | 'EUR' | 'ARS' | 'BRL',
        to: (inverse ? selectedSendingSystem.coin : selectedReceivingSystem.coin) as 'USD' | 'EUR' | 'ARS' | 'BRL',
        fromPlatformId: inverse ? selectedReceivingSystem.originalProviderId : selectedSendingSystem.originalProviderId,
        toPlatformId: inverse ? selectedSendingSystem.originalProviderId : selectedReceivingSystem.originalProviderId,
      };

      try {
        const res = await postTotal(payload);
        console.log('Respuesta total:', res);

        setError(null);

        setRateForOne(res.totalReceived / res.amount);
        if (isRateOnly) return res;

        if (inverse) setSendAmount(res.totalReceived.toFixed(2));
        else setReceiveAmount(res.totalReceived.toFixed(2));

        return res;
      } catch (error) {
        console.error('❌ Error al calcular conversión:', error);
        const errorMessage = error instanceof Error ? error.message : 'Error desconocido al calcular la conversión';
        setError(errorMessage);
        setRateForOne(0);
        if (inverse) setSendAmount('0');
        else setReceiveAmount('0');
      }
    },
    [selectedSendingSystem, selectedReceivingSystem, setError, setRateForOne, setSendAmount, setReceiveAmount],
  );
  useEffect(() => {
    if (!isSendActive) return;
    if (!selectedSendingSystem || !selectedReceivingSystem) return;
    if (!sendAmount || parseFloat(sendAmount) <= 0) {
      setReceiveAmount('0');
      return;
    }

    const timeout = setTimeout(() => {
      calculate(parseFloat(sendAmount));
    }, 2000);

    return () => clearTimeout(timeout);
  }, [sendAmount, selectedSendingSystem, selectedReceivingSystem, isSendActive, calculate]);

  useEffect(() => {
    if (isSendActive) return;
    if (!selectedSendingSystem || !selectedReceivingSystem) return;
    if (!receiveAmount || parseFloat(receiveAmount) <= 0) {
      setSendAmount('');
      return;
    }

    const timeout = setTimeout(() => {
      calculate(parseFloat(receiveAmount), true);
    }, 2000);

    return () => clearTimeout(timeout);
  }, [receiveAmount, selectedSendingSystem, selectedReceivingSystem, isSendActive, calculate]);

  useEffect(() => {
    if (!selectedSendingSystem?.originalProviderId || !selectedReceivingSystem?.originalProviderId) return;

    const timeout = setTimeout(async () => {
      const isFromARS = selectedSendingSystem.coin === 'ARS';

      const payload = {
        amount: 1,
        from: (isFromARS ? selectedReceivingSystem!.coin : selectedSendingSystem!.coin) as
          | 'USD'
          | 'EUR'
          | 'ARS'
          | 'BRL',
        to: (isFromARS ? selectedSendingSystem!.coin : selectedReceivingSystem!.coin) as 'USD' | 'EUR' | 'ARS' | 'BRL',
        fromPlatformId:
          (isFromARS ? selectedReceivingSystem!.originalProviderId : selectedSendingSystem!.originalProviderId) || '',
        toPlatformId:
          (isFromARS ? selectedSendingSystem!.originalProviderId : selectedReceivingSystem!.originalProviderId) || '',
      };

      console.log('⚙️ Preparando solicitud inicial de rateForOne...', payload);
      await waitForConnection();
      console.log('✅ WS conectado, enviando cálculo inicial...');
      sendCalculation(payload);
    }, 300);

    return () => clearTimeout(timeout);
  }, [
    selectedSendingSystem,
    selectedReceivingSystem,
    selectedSendingSystem?.originalProviderId,
    selectedReceivingSystem?.originalProviderId,
    sendCalculation,
    waitForConnection,
  ]);

  useEffect(() => {
    if (!selectedSendingSystem?.originalProviderId || !selectedReceivingSystem?.originalProviderId) {
      return;
    }
    const timeout = setTimeout(async () => {
      let fromSystem = selectedSendingSystem.id;
      let toSystem = selectedReceivingSystem.id;

      const isFromARS = selectedSendingSystem.coin === 'ARS';
      if (isFromARS) {
        fromSystem = selectedReceivingSystem.id;
        toSystem = selectedSendingSystem.id;
      }

      const payload = mapSystemsToTotalPayload(fromSystem as SystemBackendId, toSystem as SystemBackendId, 1);

      console.log('⚙️ Preparando solicitud inicial de rateForOne...', payload);
      await waitForConnection();
      console.log('✅ WS conectado, enviando cálculo inicial...');
      sendCalculation(payload);
    }, 300);

    return () => clearTimeout(timeout);
  }, [
    selectedSendingSystem,
    selectedReceivingSystem,
    selectedSendingSystem?.id,
    selectedReceivingSystem?.id,
    selectedSendingSystem?.coin,
    selectedSendingSystem?.originalProviderId,
    selectedReceivingSystem?.originalProviderId,
    sendCalculation,
    waitForConnection,
  ]);

  useEffect(() => {
    const activePair = activePairRef.current;

    if (!activePair || !activePair.from || !activePair.to || !activePair.fromPlatform || !activePair.toPlatform) {
      console.log('⏸️ No hay par activo definido aún, se ignora comparación.');
      return;
    }

    const { from, to, fromPlatform, toPlatform } = activePair;

    const newRate = rateUpdate?.rate ?? null;
    const newFrom = rateUpdate?.from;
    const newTo = rateUpdate?.to;

    const newCommissionRate = conversionResult?.commission?.commissionRate ?? null;
    const newFromPlatform = conversionResult?.commission?.fromPlatform;
    const newToPlatform = conversionResult?.commission?.toPlatform;

    const sameCurrencyPair =
      !!newFrom && !!newTo && normalize(newFrom) === normalize(from) && normalize(newTo) === normalize(to);

    const samePlatformPair =
      !!newFromPlatform &&
      !!newToPlatform &&
      normalize(newFromPlatform) === normalize(fromPlatform) &&
      normalize(newToPlatform) === normalize(toPlatform);

    console.log('🧩 Comparando update con par activo:', {
      newFrom,
      newTo,
      newFromPlatform,
      newToPlatform,
      currentFrom: from,
      currentTo: to,
      currentFromPlatform: fromPlatform,
      currentToPlatform: toPlatform,
    });
    if (!sameCurrencyPair || !samePlatformPair) {
      console.log('⚠️ rate/commission update ignorado: no corresponde al par actual.');
      return;
    }

    const rateChanged = newRate !== null && newRate !== lastRateRef.current;
    const commissionChanged = newCommissionRate !== null && newCommissionRate !== lastCommissionRef.current;

    if (rateChanged || commissionChanged) {
      console.log('🔁 Cambios detectados en rate/commission relevantes. Recalculando rateForOne...');

      lastRateRef.current = newRate ?? lastRateRef.current;
      lastCommissionRef.current = newCommissionRate ?? lastCommissionRef.current;

      const payload = {
        amount: 1,
        from: selectedSendingSystem!.coin,
        to: selectedReceivingSystem!.coin,
        fromPlatformId: selectedSendingSystem!.originalProviderId || '',
        toPlatformId: selectedReceivingSystem!.originalProviderId || '',
      };

      sendCalculation(payload);
    } else {
      console.log('✅ No hay cambios relevantes en rate ni commission.');
    }
  }, [rateUpdate, conversionResult, selectedReceivingSystem, selectedSendingSystem, normalize, sendCalculation]);

  const handleSendAmountChange = (v: string) => {
    if (!/^[0-9]*\.?[0-9]{0,2}$/.test(v)) return;
    setIsSendActive(true);
    setSendAmount(v);
  };

  const handleReceiveAmountChange = (v: string) => {
    if (!/^[0-9]*\.?[0-9]{0,2}$/.test(v)) return;
    setIsSendActive(false);
    setReceiveAmount(v);
  };

  return { sendAmount, receiveAmount, handleSendAmountChange, handleReceiveAmountChange, rateForOne, error };
};
