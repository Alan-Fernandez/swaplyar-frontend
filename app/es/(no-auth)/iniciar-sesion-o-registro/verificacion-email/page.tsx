import { VerifyCodePage } from '@/src/modules/auth/presentation/pages/VerifyCodePage';
import FlyerTrabajo from '@/src/modules/marketing/presentation/features/recommendations/FlyerTrabajo/FlyerTrabajo';
import { FlyerGif } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';

export default function EmailVerificationPage() {
  return (
    <>
      <VerifyCodePage />
      <FlyerTrabajo href="" imageSrc={FlyerGif} />
    </>
  );
}
