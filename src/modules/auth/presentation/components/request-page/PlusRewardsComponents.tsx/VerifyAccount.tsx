import { Button } from '@/src/modules/shared/presentation/components/ui/Button';
import Link from 'next/link';

export default function VerifyAccount() {
  return (
    <div className="flex w-full flex-col items-center gap-[11px]">
      <p className="text-center font-textFont text-base font-light">
        <span className="text-lg font-semibold">Aún no has verificado tu cuenta.</span>
        <br />
        Verifícala ahora y obtén
        <span className="text-lg font-semibold text-custom-blue-800 dark:text-custom-whiteD"> $5 USD </span>
        adicionales en tu solicitud.
      </p>
      {/*modificar button por el shortbutton    */}
      {/*modificar button por el shortbutton    */}
      <Link href="/es/auth/plus-rewards" className="w-full flex justify-center">
        <Button variant="action" className="w-full max-w-[280px] rounded-full text-base sm:max-w-[340px] md:text-lg">
          Verificar ahora
        </Button>
      </Link>
    </div>
  );
}
