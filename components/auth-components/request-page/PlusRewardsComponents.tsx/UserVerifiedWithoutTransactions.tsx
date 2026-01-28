import Image from 'next/image';
import { solicitudImage } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';

interface IProps {
  userHave3Discount: undefined | boolean;
}

export default function UserVerifiedWithoutTransactions({ userHave3Discount }: IProps) {
  return (
    <div className="flex flex-col items-center gap-4 xs:flex-row xs:gap-0">
      {userHave3Discount ? (
        <p className="max-w-[150px] content-center font-textFont text-base font-light md-phone:max-w-[400px] lg:max-w-[170px]">
          La recompensa de
          <span className="font-semibold text-custom-blue-800 dark:text-custom-whiteD"> Bienvenida Express </span>
          de
          <span className="text-[21px] font-bold text-custom-blue-800 dark:text-custom-whiteD"> $3 USD </span>y la
          recompensa de
          <span className="font-semibold text-custom-blue-800 dark:text-custom-whiteD"> Verificación Premium </span>
          de
          <span className="text-[21px] font-bold text-custom-blue-800 dark:text-custom-whiteD"> $5 USD </span>
          se aplica automáticamente en tu solicitud.
        </p>
      ) : (
        <p className="max-w-[150px] content-center font-textFont text-base font-light md-phone:max-w-[400px] lg:max-w-[170px]">
          La recompensa de
          <span className="font-semibold text-custom-blue-800 dark:text-custom-whiteD"> Verificación Premium </span>
          de
          <span className="text-[21px] font-bold text-custom-blue-800 dark:text-custom-whiteD"> $5 USD </span>
          se aplica automáticamente en tu solicitud.
        </p>
      )}

      <div className="max-h-[145px] overflow-hidden">
        <Image src={solicitudImage} alt="Rewards Character" width={197} height={145} className="object-fill" />
      </div>
    </div>
  );
}
