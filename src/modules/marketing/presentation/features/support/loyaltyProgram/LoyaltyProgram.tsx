'use client';
import FlyerTrabajo from '@/src/modules/marketing/presentation/features/recommendations/FlyerTrabajo/FlyerTrabajo';
import RewardCard from '@/src/modules/transactions/presentation/components/reward-card/RewardCard';
import useStore from '@/src/modules/auth/application/store/authViewStore';
import AnimatedBlurredCircles from '@/src/modules/shared/presentation/components/ui/animations/AnimatedBlurredCircles';
import LinkWithHover from '@/src/modules/shared/presentation/components/ui/LinkWithHover/LinkWithHover';
import {
  Rewards1,
  Rewards1Dark,
  Rewards2,
  Rewards2Dark,
  Rewards3,
  Rewards3Dark,
  FlyerGif,
} from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { Button } from '@/src/modules/shared/presentation/components/ui/Button';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

function LoyaltyProgram() {
  const { setView } = useStore();
  const { isDark } = useDarkTheme();
  const router = useRouter();

  const handleChange = () => {
    setView('register');
    router.push('/es/registro');
  };

  return (
    <>
      <AnimatedBlurredCircles tope={'top-[20px] z-[-1]'} />
      <section className="mx-auto my-[40px] w-full max-w-[1204px] overflow-hidden px-4 md:my-[80px] md:px-8 navbar-desktop:my-[120px] navbar-desktop:px-4">
        <h1
          style={{ fontFamily: 'var(--font-open-sans)' }}
          className="mx-auto mb-3 max-w-[504px] text-center font-titleFont text-3xl font-normal text-atracita dark:text-marfil md:mb-5 md:text-[38px] lg2:mb-10"
        >
          SwaplyAr Plus Rewards™ premia tu fidelidad
        </h1>

        <div className="mb-3 flex flex-col items-center gap-3 text-center md:mb-5 md:gap-5 lg:gap-10 lg2:mb-10">
          <section className="mx-auto max-w-[796px] text-center font-textFont font-light text-atracita dark:text-marfil">
            <strong className="text-xl font-semibold">Cada transacción es una oportunidad de obtener más. </strong>
            Únete a SwaplyAr Plus Rewards y disfruta de beneficios exclusivos cada vez que realices un intercambio.
          </section>

          <Button
            variant="action"
            asChild
            className="h-[48px] w-[280px] px-[14px] py-3"
            onClick={() => setView('register')}
          >
            <Link href="/es/registro">¡Únete ya!</Link>
          </Button>

          <p className="mx-auto max-w-[796px] text-start font-textFont font-light text-atracita dark:text-marfil">
            <strong className="font-semibold">¿Aún no formas parte?</strong>{' '}
            <Link
              href="/es/registro"
              className="font-semibold text-azul-m-500 hover:text-azul-m-600 hover:underline dark:text-azul-m-400 dark:hover:text-azul-m-300"
            >
              Crea tu perfil
            </Link>{' '}
            en SwaplyAr o{' '}
            <Link
              href="/es/iniciar-sesion"
              className="font-semibold text-azul-m-500 hover:text-azul-m-600 hover:underline dark:text-azul-m-400 dark:hover:text-azul-m-300"
            >
              Inicia Sesión
            </Link>{' '}
            en tu cuenta y da el primer paso hacia una experiencia que te recompensa en cada movimiento. ¡Inscríbete hoy
            y comienza a disfrutar las ventajas!
          </p>
        </div>

        <section className="relative flex flex-col items-center gap-4 md:gap-5 lg2:flex-row lg2:gap-10">
          <div className="w-auto lg2:h-[432px]">
            <RewardCard
              imageSrc={isDark ? Rewards1Dark : Rewards1}
              imageAlt="Tarjeta de regalo de bienvenida SwaplyAr Plus Rewards"
              title="Regalo de Bienvenida"
              description="Únete a SwaplyAr Plus Rewards™ y recibe $10 adicionales en tu segunda transacción de más de $200, realizada con cualquier billetera virtual."
              linkText=""
              linkHref=""
              className="md:flex md:flex-row"
              customImageWidth={313}
            />
          </div>
          <div className="w-auto lg2:h-[432px]">
            <RewardCard
              imageSrc={isDark ? Rewards2Dark : Rewards2}
              imageAlt="Icono de recompensas continuas por transacciones"
              title="Los premios nunca terminan"
              description="Recompensas Continuas: Gana $5 adicionales después de completar 5 transacciones por un monto igual o superior a $400 cada una."
              linkText=""
              linkHref=""
              className="md:flex md:flex-row-reverse"
              customImageWidth={318}
            />
          </div>
          <div className="w-auto lg2:h-[432px]">
            <RewardCard
              imageSrc={isDark ? Rewards3Dark : Rewards3}
              imageAlt="Beneficios exclusivos y promociones únicas"
              title="Exclusivo SwaplyAr"
              description="¡Mantente siempre atento a nuestras promociones: ¡ofertas exclusivas y acceso a beneficios únicos te esperan!"
              linkText=""
              linkHref=""
              className="md:flex md:flex-row"
              customImageWidth={303}
            />
          </div>
        </section>
      </section>
      <FlyerTrabajo
        imageSrc={FlyerGif}
        href="/es/registro"
        description="Registrate gratis para empezar a obtener beneficios exclusivos"
        nameButton="Me quiero registrar"
      />
    </>
  );
}

export default LoyaltyProgram;
