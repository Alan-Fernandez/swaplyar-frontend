import Image from 'next/image';
import { userWinReward } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';

export default function UserWinPlusReward() {
  return (
    <div className="flex w-full flex-col items-center">
      <Image src={userWinReward} alt="Has ganado 10 dolares" height={386} width={386} />

      <div>
        <p className="text-[21px] font-bold text-custom-blue-800 dark:text-custom-whiteD">
          Has Ganado $10 USD
          <span className="text-base font-light text-lightText dark:text-custom-whiteD"> de </span>
          Plus Rewards
        </p>
        <p className="text-sm font-light text-lightText dark:text-custom-whiteD">
          tu regalo se activará automáticamente.
        </p>
        <p className="text-sm font-bold text-lightText dark:text-custom-whiteD">¡Sigue avanzando!</p>
      </div>
    </div>
  );
}
