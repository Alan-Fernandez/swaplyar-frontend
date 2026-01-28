import { IconTrophy } from '@/src/modules/shared/presentation/components/icons/IconTrophy/IconTrophy';

interface Props {
  label?: string;
  amount: number;
  onRedeem?: () => void;
}

export default function CouponCard({ label, amount, onRedeem }: Props) {
  const getRewardMessage = () => {
    if (amount === 3) return 'Recompensa de Bienvenida Express';
    if (amount === 5) return 'Recompensa de Verificación Premium';
    if (amount === 8) return 'Recompensa de Bienvenida + Verificación';
    return `Recompensa de ${amount}USD`;
  };

  return (
    <div className="flex min-w-[122px] flex-col items-center gap-1 sm:w-full">
      <p className="overflow-hidden text-ellipsis text-center text-[10px] text-lightText dark:text-darkText sm:whitespace-nowrap sm:text-xs">
        {getRewardMessage()}
      </p>
      <div
        className="inline-flex max-h-[35px] w-full items-center justify-center gap-2 rounded-2xl border border-[#FCC21B] bg-[#FFFFF8] px-3 py-1.5 dark:bg-custom-grayD-800 sm:max-h-[40px]"
        onClick={onRedeem}
      >
        <IconTrophy className="h-6 w-6 transition-transform duration-100 hover:scale-110 sm:h-7 sm:w-7" />
        <p className="whitespace-nowrap text-base font-normal text-lightText dark:text-darkText sm:text-lg">
          {label || `+${amount}USD`}
        </p>
      </div>
    </div>
  );
}
