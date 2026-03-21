'use client';

// hooks
import { useState, useEffect, useMemo } from 'react';
import { useSystemStore } from '@/src/modules/transactions/application/stores/useSystemStore';
import { usePathname, useRouter } from 'next/navigation';
import { useAmountCalculator } from '@/src/modules/transactions/application/hooks/useAmountCalculator';
import { useSystemSelection } from '@/src/modules/shared/application/hooks/useSystemSelection';
import useControlRouteRequestStore from '@/src/modules/transactions/application/stores/controlRouteRequestStore';
// store
import { getExchangeRateStore } from '@/src/modules/transactions/application/stores/exchangeRateStore';
import { useStepperStore } from '@/src/modules/transactions/application/stores/stateStepperStore';
import { useProvidersStore } from '@/src/modules/transactions/application/stores/useProvidersStore';

// utils
import SystemInfo from './SystemInfo';
import { systems } from '@/src/modules/transactions/domain/constants/dataCoins';
import { calculateSendAmountFromReceive } from '@/src/modules/transactions/application/utils/calculateSendAmountFromReceive';
// components y otros
import InvertSystems from './InvertSystems';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import TransactionSection from '@/src/modules/transactions/presentation/components/calculator/TransactionSection';
import clsx from 'clsx';
import { Button } from '@/src/modules/shared/presentation/components/ui/Button';

export default function TransactionCalculator() {
  const [isProcessing, setIsProcessing] = useState(false);
  const { selectedSendingSystem, selectedReceivingSystem } = useSystemStore();
  const { startUpdatingRates, stopUpdatingRates } = getExchangeRateStore();

  useEffect(() => {
    if (selectedSendingSystem && selectedReceivingSystem) {
      startUpdatingRates();
    }

    return () => {
      stopUpdatingRates();
    };
  }, [selectedSendingSystem, selectedReceivingSystem, startUpdatingRates, stopUpdatingRates]);

  const { activeSelect } = useSystemStore();
  const { resetToDefault, updateFormData } = useStepperStore();
  const router = useRouter();
  const { isDark } = useDarkTheme();
  const { handleSystemSelection, handleInvertSystemsClick, toggleSelect } = useSystemSelection();
  const { sendAmount, receiveAmount, handleSendAmountChange, handleReceiveAmountChange, rateForOne, error } =
    useAmountCalculator();
  const colorError = isDark ? 'text-[#f78a82]' : 'text-[#f44336]';
  const pathname = usePathname();
  const { pass, setPassTrue } = useControlRouteRequestStore((state) => state);

  const sendAmountNum = sendAmount ? parseFloat(sendAmount) : 0;
  const receiveAmountNum = receiveAmount ? parseFloat(receiveAmount) : 0;

  const { rates } = getExchangeRateStore.getState();
  const usdToArsRate = rates?.currentValueUSDBlueSale ?? 0;
  const eurToUsdRate = rates?.currentValueEURToUSD ?? 0;
  const usdToBrlRate = rates?.currentValueUSDToBRL ?? 0;
  const arsToBrlRate = usdToArsRate > 0 ? (1 / usdToArsRate) * usdToBrlRate : 0;

  const { providers, fetchProviders, getMinAmountForProvider } = useProvidersStore();

  useEffect(() => {
    fetchProviders();
  }, [fetchProviders]);

  const dynamicSystems = useMemo(() => {
    if (!providers || providers.length === 0) return systems;

    const mappedSystems: any[] = [];
    providers.forEach((provider) => {
      if (!provider || !provider.supportedCurrencies || provider.supportedCurrencies.length === 0) return;

      provider.supportedCurrencies.forEach((currency) => {
        let safeCode = currency.code;
        if (!safeCode) {
          if (currency.name?.toLowerCase().includes('peso')) safeCode = 'ARS';
          else if (currency.name?.toLowerCase().includes('dólar') || currency.name?.toLowerCase().includes('dolar'))
            safeCode = 'USD';
          else if (currency.name?.toLowerCase().includes('euro')) safeCode = 'EUR';
          else if (currency.name?.toLowerCase().includes('real')) safeCode = 'BRL';
          else return;
        }

        let systemId = provider.code?.toLowerCase() || '';
        if (systemId === 'payoneer' || systemId === 'paypal') {
          systemId = `${systemId}_${safeCode.toLowerCase()}`;
        }

        if (provider.code === 'transfer-pesos-argentinos' || provider.code === 'bank') {
          systemId = 'bank';
        }
        const isMultiCurrency = provider.supportedCurrencies.length > 1;
        mappedSystems.push({
          id: systemId,
          name: isMultiCurrency ? `${provider.name} ${safeCode.toUpperCase()}` : provider.name,
          coin: safeCode.toUpperCase(),
          image: provider.logoUrl,
          imageDark: provider.logoDarkUrl || provider.logoUrl,
          originalProviderId: provider.paymentProviderId,
        });
      });
    });
    return mappedSystems;
  }, [providers]);

  // 💉 EL PARCHE: Auto-completar UUIDs al cargar la página sin causar bucles
  useEffect(() => {
    // Si la API no ha devuelto los proveedores todavía, esperamos.
    if (!providers || providers.length === 0 || !dynamicSystems || dynamicSystems.length === 0) return;

    let updated = false;
    let newSending = selectedSendingSystem;
    let newReceiving = selectedReceivingSystem;

    // Buscamos si a las opciones actuales les falta el UUID
    if (selectedSendingSystem && !selectedSendingSystem.originalProviderId) {
      const fullSending = dynamicSystems.find((s) => s.id === selectedSendingSystem.id);
      if (fullSending && fullSending.originalProviderId) {
        newSending = fullSending;
        updated = true;
      }
    }

    if (selectedReceivingSystem && !selectedReceivingSystem.originalProviderId) {
      const fullReceiving = dynamicSystems.find((s) => s.id === selectedReceivingSystem.id);
      if (fullReceiving && fullReceiving.originalProviderId) {
        newReceiving = fullReceiving;
        updated = true;
      }
    }

    // Si encontramos los datos faltantes, actualizamos el estado global UNA VEZ
    if (updated) {
      // 👇 AQUÍ ESTÁN LAS DOS LÍNEAS VITALES 👇
      if (newSending !== selectedSendingSystem) handleSystemSelection(newSending!, true);
      if (newReceiving !== selectedReceivingSystem) handleSystemSelection(newReceiving!, false);

      // Despertamos la calculadora si ya había un monto escrito
      if (sendAmount) handleSendAmountChange(sendAmount);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [providers, dynamicSystems]);

  const isSendAmountValid = () => {
    if (!selectedSendingSystem?.id) return false;
    const minAmount = getMinAmountForProvider(selectedSendingSystem.id.split('_')[0]);

    if (selectedSendingSystem.id === 'bank') {
      return sendAmountNum >= rateForOne * 10 && receiveAmountNum >= minAmount;
    }
    return sendAmountNum >= minAmount;
  };

  const isReceiveAmountValid = () => {
    if (!selectedReceivingSystem?.id) return true;
    const minAmount = getMinAmountForProvider(selectedReceivingSystem.id.split('_')[0]);
    return receiveAmountNum >= minAmount;
  };

  const isTransactionValid = isSendAmountValid() && isReceiveAmountValid() && sendAmountNum > 0;

  useEffect(() => {
    if (!pass && pathname === '/es/inicio/formulario-de-solicitud') {
      router.push('/es/inicio');
    }
  }, [pass, pathname, router]);

  const handleReceiveAmountChangeWithCalculation = (value: string) => {
    handleReceiveAmountChange(value);

    if (!value || parseFloat(value) <= 0) {
      handleSendAmountChange('');
      return;
    }

    const sendCalculated = calculateSendAmountFromReceive({
      receiveValue: value,
      couponUsdAmount: 0,
      selectedSendingSystem,
      selectedReceivingSystem,
      rateForOne,
      rateForOneBank: rateForOne,
      usdToArsRate,
      eurToUsdRate,
      usdToBrlRate,
      arsToBrlRate,
    });

    handleSendAmountChange(sendCalculated.toFixed(2));
  };

  const handleDirection = () => {
    sessionStorage.setItem('accesoPermitido', 'true');
    try {
      document.cookie = 'requestPass=1; Max-Age=120; Path=/; SameSite=Lax';
    } catch {}
    setPassTrue();

    router.push('/es/inicio/formulario-de-solicitud');
  };

  const handleSubmit = () => {
    setIsProcessing(true);
    updateFormData(2, {
      send_amount: sendAmount,
      receive_amount: receiveAmount,
    });
    setTimeout(() => {
      handleDirection();
      setIsProcessing(false);
    }, 3000);
  };

  // 5️⃣ CÁLCULO DE MINIMOS PARA EL MENSAJE DE ERROR
  const sendMinAmount = selectedSendingSystem ? getMinAmountForProvider(selectedSendingSystem.id.split('_')[0]) : 10;
  const receiveMinAmount = selectedReceivingSystem
    ? getMinAmountForProvider(selectedReceivingSystem.id.split('_')[0])
    : 10;

  return (
    <div className={`not-design-system flex w-full flex-col items-center`}>
      <div className="mat-card calculator-container liquid-glass bg-marfil-50/60 flex h-full w-full flex-col items-center justify-center rounded-2xl border border-white/20 px-1 py-2.5 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/5 dark:text-white sm:h-[460px] md:px-5 md:py-8 lg-tablet:min-w-[590px]">
        <div className="relative flex w-full flex-col items-center text-[#012c8a] dark:text-darkText">
          <p className="mb-1 flex w-full items-center gap-[7px] font-textFont text-custom-grayD dark:text-darkText max-sm:pl-1 sm:mb-3">
            {selectedSendingSystem?.coin === 'ARS' ? (
              <>
                <span className="text-[20px] font-light sm:text-[32px]">{rateForOne.toFixed(2)}</span>
                <span className="text-[16px] font-semibold sm:text-[21px]"> {selectedSendingSystem?.coin}</span>
                <span className="text-[16px] font-normal sm:text-[21px]"> = </span>
                <span className="text-[20px] font-light sm:text-[32px]">1</span>
                <span className="text-[16px] font-semibold sm:text-[21px]"> {selectedReceivingSystem?.coin}</span>
              </>
            ) : (
              <>
                <span className="text-[20px] font-light sm:text-[32px]">1</span>
                <span className="text-[16px] font-semibold sm:text-[21px]"> {selectedSendingSystem?.coin}</span>
                <span className="text-[16px] font-normal sm:text-[21px]"> = </span>
                <span className="text-[20px] font-light sm:text-[32px]">{rateForOne.toFixed(2)}</span>
                <span className="text-[16px] font-semibold sm:text-[21px]"> {selectedReceivingSystem?.coin}</span>
              </>
            )}
          </p>

          {error && (
            <div className="mb-3 w-full rounded-lg border border-red-300 bg-red-50 p-3 dark:border-red-700 dark:bg-red-900/20">
              <p className="text-sm font-medium text-red-700 dark:text-red-400">⚠️ {error}</p>
            </div>
          )}

          <TransactionSection
            systems={dynamicSystems.filter((system) => system.id !== 'pix')} // ✅ USAMOS DYNAMICSYSTEMS AQUÍ
            selectedSystem={selectedSendingSystem}
            onSystemSelect={(system) => handleSystemSelection(system, true)}
            showOptions={activeSelect === 'send'}
            toggleSelect={() => toggleSelect('send')}
            value={sendAmount}
            onChange={handleSendAmountChange}
            isSending={true}
          />
          <div className="my-1 flex items-center gap-5 max-sm:w-full max-sm:justify-between sm:my-3">
            <SystemInfo pointBorder="border" linePosition="up">
              <p className="font-textFont text-xs font-light text-lightText dark:text-custom-grayD-500 xs:text-sm">
                Información del sistema de recepción
              </p>
            </SystemInfo>
            <div className="flex h-full flex-col items-center justify-center">
              <InvertSystems onInvert={handleInvertSystemsClick} selectedReceivingSystem={selectedReceivingSystem} />
            </div>
          </div>
        </div>
        <div className="relative flex w-full flex-col items-center text-[#012c8a] dark:text-darkText">
          <TransactionSection
            systems={dynamicSystems} // ✅ Y USAMOS DYNAMICSYSTEMS AQUÍ
            selectedSystem={selectedReceivingSystem}
            onSystemSelect={(system) => handleSystemSelection(system, false)}
            showOptions={activeSelect === 'receive'}
            toggleSelect={() => toggleSelect('receive')}
            value={receiveAmount}
            onChange={handleReceiveAmountChangeWithCalculation}
            isSending={false}
          />
          <div className="flex min-h-[25px] w-full items-end justify-center sm:min-h-[30px]">
            {sendAmount !== '' && receiveAmountNum > 0 && !isTransactionValid ? (
              <div className="block">
                {!isReceiveAmountValid() ? (
                  <p className={`p-1 text-xs sm:text-sm ${colorError}`}>
                    El monto minimo a recibir en {selectedReceivingSystem?.name} es de {receiveMinAmount}{' '}
                    {selectedReceivingSystem?.coin}
                  </p>
                ) : !isSendAmountValid() ? (
                  <p className={`p-1 text-xs sm:text-sm ${colorError}`}>
                    El monto minimo a enviar en {selectedSendingSystem?.name} es de {sendMinAmount}{' '}
                    {selectedSendingSystem?.coin}
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>
          <Button
            variant="default"
            onClick={handleSubmit}
            disabled={sendAmount === '' || isNaN(sendAmountNum) || isNaN(receiveAmountNum) || !isTransactionValid}
            className={`h-[45px] w-full rounded-full text-lg md:h-[48px] md:text-lg lg:text-xl ${
              isProcessing ? 'opacity-50' : ''
            }`}
            size="lg"
          >
            Procesar pago
          </Button>
        </div>
      </div>
    </div>
  );
}
