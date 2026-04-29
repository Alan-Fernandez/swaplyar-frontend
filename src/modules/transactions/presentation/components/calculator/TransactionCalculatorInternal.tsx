'use client';

// Hooks
import { useState, useEffect, useMemo, useRef } from 'react';
import { useSystemStore } from '@/src/modules/transactions/application/stores/useSystemStore';
import { usePathname, useRouter } from 'next/navigation';
import { useAmountCalculator } from '@/src/modules/transactions/application/hooks/useAmountCalculator';
import { useSystemSelection } from '@/src/modules/shared/application/hooks/useSystemSelection';
import useControlRouteRequestStore from '@/src/modules/transactions/application/stores/controlRouteRequestStore';

import { CouponInstance, useRewardsStore } from '@/src/modules/transactions/application/stores/useRewardsStore';
import useWalletStore from '@/src/modules/wallet/application/stores/useWalletStore';

// Utils
// Data de las monedas y sistemas
import { systems } from '@/src/modules/transactions/domain/constants/dataCoins';

// Components
import SystemInfo from '@/src/modules/transactions/presentation/components/calculator/SystemInfo';
import InvertSystems from '@/src/modules/transactions/presentation/components/calculator/InvertSystems';
import TransactionSection from '@/src/modules/transactions/presentation/components/calculator/TransactionSection';

import Coupons from '../../features/discounts/Coupons';
import BtnProccessPayment from './BtnProcessPayment';
import MinAmountMessage from './MinAmountMessage';
import WalletSelect from './WalletSelect';
import { calculateReceiveAmountWithCoupon } from '@/src/modules/transactions/application/utils/calculateReceiveAmountWithCoupon';
import {
  AdminDiscount,
  AdminDiscountsResponse,
  UserStarsAndAmount,
} from '@/src/modules/transactions/domain/discounts/adminDiscounts';
import { useSession } from 'next-auth/react';
import { useStepperStore } from '@/src/modules/transactions/application/stores/stateStepperStore';
import { normalizeType } from '@/src/modules/user/application/utils/normalizeType';
import { mapProvidersToSystems } from '@/src/modules/transactions/application/utils/mapProvidersToSystems';
import { useProvidersStore } from '@/src/modules/transactions/application/stores/useProvidersStore';

//agregamos combined como instancia de cupon
export const allowedCouponInstances: CouponInstance[] = [
  'THREE',
  'FIVE',
  /* 'THREE_FIVE', */ 'TEN',
  'MANUAL',
  'COMBINED',
];

export default function InternalTransactionCalculator({
  discounts,
  stars,
  errors,
}: {
  discounts: AdminDiscountsResponse | null;
  stars: UserStarsAndAmount;
  errors: string[];
}) {
  const { activeSelect, selectedSendingSystem, selectedReceivingSystem } = useSystemStore();
  const { providers, fetchProviders, isLoadingProviders, hasFetchedProviders } = useProvidersStore();
  const { couponInstance, setData, setCouponInstanceByAmount, addDiscountId, resetDiscounts, isUsed } =
    useRewardsStore();
  const {
    wallets: userWallets,
    selectedWallet,
    setSelectedWallet,
    clearSelectedWallet,
    fetchAndSetWallets,
    isLoading,
  } = useWalletStore();
  const { resetToDefault } = useStepperStore();

  const { data: session } = useSession();
  const token = session?.accessToken;

  const { handleSystemSelection, handleInvertSystemsClick, toggleSelect } = useSystemSelection();

  const [isProcessing, setIsProcessing] = useState(false);
  const [customReceiveInput, setCustomReceiveInput] = useState('');
  const [isCustomInputActive, setIsCustomInputActive] = useState(false);
  const { sendAmount, receiveAmount, handleSendAmountChange, handleReceiveAmountChange, rateForOne, error } =
    useAmountCalculator();

  const couponUsdAmount = useRef(0);
  const shouldApplyCoupon = useRef(false);
  const couponInstanceForCalc = useRef<CouponInstance | null>(null);
  const receiveAmountWithCoupon = useRef(0);
  const receiveAmountInputValue = useRef('');

  const router = useRouter();
  const pathname = usePathname();
  const { pass, setPassTrue } = useControlRouteRequestStore((state) => state);

  const sendAmountNum = sendAmount ? parseFloat(sendAmount) : 0;
  const receiveAmountNum = receiveAmount ? parseFloat(receiveAmount) : 0;
  const usdToArsRate = useMemo(() => {
    if (!selectedSendingSystem || !selectedReceivingSystem || rateForOne <= 0) return 0;
    if (
      (selectedSendingSystem.coin === 'USD' || selectedSendingSystem.coin === 'USDT') &&
      selectedReceivingSystem.coin === 'ARS'
    ) {
      return rateForOne;
    }
    if (
      selectedSendingSystem.coin === 'ARS' &&
      (selectedReceivingSystem.coin === 'USD' || selectedReceivingSystem.coin === 'USDT')
    ) {
      return 1 / rateForOne;
    }
    return 0;
  }, [selectedReceivingSystem, selectedSendingSystem, rateForOne]);
  const eurToUsdRate = useMemo(() => {
    if (!selectedSendingSystem || !selectedReceivingSystem || rateForOne <= 0) return 0;
    if (selectedSendingSystem.coin === 'EUR' && selectedReceivingSystem.coin === 'USD') {
      return rateForOne;
    }
    if (selectedSendingSystem.coin === 'USD' && selectedReceivingSystem.coin === 'EUR') {
      return 1 / rateForOne;
    }
    return 0;
  }, [selectedReceivingSystem, selectedSendingSystem, rateForOne]);
  const usdToBrlRate = useMemo(() => {
    if (!selectedSendingSystem || !selectedReceivingSystem || rateForOne <= 0) return 0;
    if (
      (selectedSendingSystem.coin === 'USD' || selectedSendingSystem.coin === 'USDT') &&
      selectedReceivingSystem.coin === 'BRL'
    ) {
      return rateForOne;
    }
    if (
      selectedSendingSystem.coin === 'BRL' &&
      (selectedReceivingSystem.coin === 'USD' || selectedReceivingSystem.coin === 'USDT')
    ) {
      return 1 / rateForOne;
    }
    return 0;
  }, [selectedReceivingSystem, selectedSendingSystem, rateForOne]);

  // 🟦 Carga inicial de wallets
  useEffect(() => {
    if (token) {
      // console.log('token detectado, cargando billeteras:', token);
      fetchAndSetWallets(token);
    }
  }, [token, fetchAndSetWallets]);

  useEffect(() => {
    if (!hasFetchedProviders && !isLoadingProviders) {
      void fetchProviders();
    }
  }, [fetchProviders, hasFetchedProviders, isLoadingProviders]);

  const dynamicSystems = useMemo(() => {
    return mapProvidersToSystems(providers, systems);
  }, [providers]);

  useEffect(() => {
    if (!providers.length || !dynamicSystems.length) return;

    const fullSending = selectedSendingSystem?.originalProviderId
      ? selectedSendingSystem
      : dynamicSystems.find((system) => system.id === selectedSendingSystem?.id);
    const fullReceiving = selectedReceivingSystem?.originalProviderId
      ? selectedReceivingSystem
      : dynamicSystems.find((system) => system.id === selectedReceivingSystem?.id);

    if (fullSending && fullSending !== selectedSendingSystem) {
      handleSystemSelection(fullSending, true);
    }

    if (fullReceiving && fullReceiving !== selectedReceivingSystem) {
      handleSystemSelection(fullReceiving, false);
    }
  }, [dynamicSystems, handleSystemSelection, providers.length, selectedReceivingSystem, selectedSendingSystem]);
  /*useEffect(() => {
    resetDiscounts();
  }, [resetDiscounts]);*/

  // Calcula el couponUsdAmount y el couponInstance según los descuentos obtenidos por parametro
  //calculadora principal de cupones
  useEffect(() => {
    resetDiscounts();

    if (discounts && discounts.data && discounts.data.length > 0) {
      // console.log('🟢 Descuentos recibidos desde el backend:', discounts.data);
      discounts.data.forEach((discount: AdminDiscount) => {
        addDiscountId(discount.id);
      });
      // aca puede venir el error de  los dos cupones acumulados

      //  console.log("🎟️ Calculando total de descuentos...");
      const totalDiscountValue = discounts.data.reduce((total, discount) => {
        const val = discount.discountCode.value || 0;
        // console.log(`➡️ Sumando descuento: ${val}`);
        return total + val;
      }, 0);

      couponUsdAmount.current = totalDiscountValue;
      // console.log('🧾 Total de descuentos acumulados:', totalDiscountValue);

      setCouponInstanceByAmount(totalDiscountValue);

      // console.log('🏷️ cupón asignado:', totalDiscountValue, '→ instancia:', couponInstance);
    } else {
      // console.log('⚪ No se recibieron descuentos.');
    }
    // console.log('🌟 Datos de estrellas antes de setData:', stars.data)
    setData(stars.data.stars, sendAmountNum);
  }, [
    discounts,
    stars,
    addDiscountId,
    isUsed,
    resetDiscounts,
    sendAmountNum,
    setCouponInstanceByAmount,
    setData,
    couponInstance,
  ]);

  // 🧮 Calcular si se aplica el cupón

  shouldApplyCoupon.current = sendAmountNum > 0 && couponUsdAmount.current > 0;
  couponInstanceForCalc.current = allowedCouponInstances.includes(couponInstance as CouponInstance)
    ? (couponInstance as 'THREE' | 'FIVE' | 'TEN' | 'MANUAL' | 'COMBINED')
    : null;

  //   console.log('🧠 shouldApplyCoupon:', shouldApplyCoupon.current);
  // console.log('🎯 cupón para cálculo:', couponInstanceForCalc.current)

  receiveAmountWithCoupon.current = calculateReceiveAmountWithCoupon({
    couponInstance: couponInstanceForCalc.current,
    receiveAmountNum,
    sendAmountNum,
    selectedSendingSystem,
    selectedReceivingSystem,
    rateForOne,
    usdToArsRate,
    eurToUsdRate,
    usdToBrlRate,
  });
  // console.log('💵 Monto recibido con cupón aplicado:', receiveAmountWithCoupon.current);
  // console.log('💰 Monto enviado:', sendAmountNum, 'Monto recibido sin cupón:', receiveAmountNum);

  receiveAmountInputValue.current = shouldApplyCoupon ? formatAmount(receiveAmountWithCoupon.current) : receiveAmount;

  const handleSubmit = () => {
    setIsProcessing(true);
    resetToDefault();
    setTimeout(() => {
      try {
        sessionStorage.setItem('accesoPermitido', 'true');
        document.cookie = 'requestPass=1; Max-Age=120; Path=/; SameSite=Lax';
      } catch {}
      setPassTrue();
      router.push('/es/auth/solicitud/formulario-de-solicitud');
    }, 2000);
  };

  const isSendAmountValid = (sendAmountNum: number, sendingSystemId: string | undefined) => {
    if (sendingSystemId === 'payoneer_usd' || sendingSystemId === 'payoneer_eur') {
      return sendAmountNum >= 50;
    } else if (sendingSystemId === 'bank') {
      return sendAmountNum >= rateForOne * couponUsdAmount.current && receiveAmountNum >= 10;
    }
    return sendAmountNum >= 10;
  };

  const isReceiveAmountValid = (receiveAmountNum: number, receivingSystemId: string | undefined) => {
    if (receivingSystemId === 'payoneer_usd' || receivingSystemId === 'payoneer_eur') {
      return receiveAmountNum >= 50;
    }
    return true;
  };
  const filteredWallets = useMemo(() => {
    if (!selectedReceivingSystem) {
      return [];
    }

    const walletsToShow = userWallets.filter((wallet) => {
      const detail = wallet.details?.[0] || {};
      const provider = detail.virtualBankType || detail.type;
      const currency = wallet.currency;
      const normalizedWalletType = normalizeType(wallet.type, provider, currency);
      const isMatch = normalizedWalletType === selectedReceivingSystem.id;

      return isMatch;
    });

    return walletsToShow;
  }, [selectedReceivingSystem, userWallets]);

  useEffect(() => {
    clearSelectedWallet();
  }, [selectedReceivingSystem, clearSelectedWallet]);

  // En InternalTransactionCalculator.tsx
  const handleWalletChange = (walletId: string) => {
    if (walletId === 'none') {
      setSelectedWallet(null);
      return;
    }

    const wallet = filteredWallets.find((w) => w.id === walletId);
    setSelectedWallet(wallet || null);
  };

  if (isLoading && userWallets.length === 0) {
    return (
      <div className="flex w-full flex-col items-center">
        <div className="flex h-[500px] w-full items-center justify-center rounded-2xl bg-calculatorLight dark:bg-calculatorDark lg-tablet:min-w-[500px]">
          <p className="text-lightText dark:text-darkText">Cargando billeteras...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`not-design-system flex w-full flex-col items-center`}>
      <div className="mat-card calculator-container flex w-full flex-col items-center rounded-2xl bg-calculatorLight p-2.5 dark:bg-calculatorDark dark:text-white sm:min-h-[460px] sm:p-5 sm:shadow-md lg:max-w-[590px]">
        <div className="relative flex w-full flex-col items-center text-[#012c8a] dark:text-darkText">
          <p className="mb-1 flex w-full items-center gap-[7px] font-textFont text-custom-grayD dark:text-darkText sm:mb-3">
            {selectedSendingSystem?.coin === 'ARS' ? (
              <>
                <span className="text-[20px] font-light sm:text-[32px]">1</span>
                <span className="text-[16px] font-semibold sm:text-[21px]">{selectedSendingSystem?.coin}</span>
                <span className="text-[16px] font-normal sm:text-[21px]">=</span>
                <span className="text-[20px] font-light sm:text-[32px]">{rateForOne.toFixed(5)}</span>
                <span className="text-[16px] font-semibold sm:text-[21px]">{selectedReceivingSystem?.coin}</span>
              </>
            ) : (
              <>
                <span className="text-[20px] font-light sm:text-[32px]">1</span>
                <span className="text-[16px] font-semibold sm:text-[21px]">{selectedSendingSystem?.coin}</span>
                <span className="text-[16px] font-normal sm:text-[21px]">=</span>
                <span className="text-[20px] font-light sm:text-[32px]">{rateForOne.toFixed(2)}</span>
                <span className="text-[16px] font-semibold sm:text-[21px]">{selectedReceivingSystem?.coin}</span>
              </>
            )}
          </p>

          {error && (
            <div className="mb-3 w-full rounded-lg border border-red-300 bg-red-50 p-3 dark:border-red-700 dark:bg-red-900/20">
              <p className="text-sm font-medium text-red-700 dark:text-red-400">⚠️ {error}</p>
            </div>
          )}

          <TransactionSection
            systems={dynamicSystems.filter((system) => system.id !== 'pix')}
            selectedSystem={selectedSendingSystem}
            onSystemSelect={(system) => handleSystemSelection(system, true)}
            showOptions={activeSelect === 'send'}
            toggleSelect={() => toggleSelect('send')}
            value={sendAmount}
            onChange={(value) => {
              setIsCustomInputActive(false);
              setCustomReceiveInput('');
              handleSendAmountChange(value);
            }}
            isSending={true}
          />
          <div className="my-1 flex w-full items-center gap-1 sm:my-3 sm:gap-3">
            <Coupons balance={receiveAmountNum} receivingCoin={selectedReceivingSystem?.coin}>
              <div className="absolute left-0 top-1/2 -translate-y-1/2">
                <SystemInfo pointBorder="border" linePosition="up">
                  <p className="hidden font-textFont text-xs font-light xs:text-sm">
                    Información del sistema de recepción
                  </p>
                </SystemInfo>
              </div>
              <div className="flex h-full flex-col items-center justify-center">
                <InvertSystems onInvert={handleInvertSystemsClick} selectedReceivingSystem={selectedReceivingSystem} />
              </div>
            </Coupons>
          </div>
        </div>

        <div className="relative flex w-full flex-col items-center text-[#012c8a] dark:text-darkText">
          <TransactionSection
            systems={dynamicSystems}
            selectedSystem={selectedReceivingSystem}
            onSystemSelect={(system) => handleSystemSelection(system, false)}
            showOptions={activeSelect === 'receive'}
            toggleSelect={() => toggleSelect('receive')}
            value={isCustomInputActive ? customReceiveInput : receiveAmountInputValue.current}
            onChange={(value) => {
              setCustomReceiveInput(value);
              setIsCustomInputActive(true);
              handleReceiveAmountChange(value);
            }}
            isSending={false}
          />

          <MinAmountMessage
            isReceiveAmountValid={isReceiveAmountValid}
            isSendAmountValid={isSendAmountValid}
            receiveAmountNum={receiveAmountWithCoupon.current}
            selectedReceivingSystem={selectedReceivingSystem}
            selectedSendingSystem={selectedSendingSystem}
            sendAmount={sendAmount}
            sendAmountNum={sendAmountNum}
          />

          <WalletSelect
            filteredWallets={filteredWallets}
            selectedWalletId={selectedWallet?.id || null}
            onChange={handleWalletChange}
          />

          <BtnProccessPayment
            handleSubmit={handleSubmit}
            isProccessing={isProcessing}
            isReceiveAmountValid={isReceiveAmountValid}
            isSendAmountValid={isSendAmountValid}
            receiveAmountNum={receiveAmountWithCoupon.current}
            selectedReceivingSystem={selectedReceivingSystem}
            selectedSendingSystem={selectedSendingSystem}
            sendAmount={sendAmount}
            sendAmountNum={sendAmountNum}
            // isDisabled={isDisabled}
          />
        </div>
      </div>
    </div>
  );
}

function formatAmount(value: number): string {
  return Number.isInteger(value) ? value.toString() : value.toFixed(2);
}
