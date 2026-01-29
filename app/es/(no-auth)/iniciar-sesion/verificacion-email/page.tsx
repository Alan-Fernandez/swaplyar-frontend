import { VerifyCodePage } from '@/src/modules/auth/presentation/pages/verify-code-page';
import FlyerTrabajo from '@/src/modules/marketing/presentation/features/recommendations/FlyerTrabajo/FlyerTrabajo';

export default function EmailVerificationPage() {
  return (
    <>
      <VerifyCodePage />
      <div className="mt-[120px]">
        <FlyerTrabajo
          href="/es/como-usar-swaplyar"
          imageSrc="https://res.cloudinary.com/dwrhturiy/image/upload/v1752679095/Frame_15_cup0cq.png"
        />
      </div>
    </>
  );
}
