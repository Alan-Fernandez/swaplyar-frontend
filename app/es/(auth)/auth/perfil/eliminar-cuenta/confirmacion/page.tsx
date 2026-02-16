'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ButtonBack from '@/src/modules/shared/presentation/components/ui/ButtonBack';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { Button } from '@/src/modules/shared/presentation/components/ui/Button';
import { Trophy, FileText, Loader2 } from 'lucide-react';

export default function ConfirmacionEliminarCuentaPage() {
  const router = useRouter();
  const { isDark } = useDarkTheme();
  const [isLoading, setIsLoading] = useState(false);

  const closureStats = [
    {
      count: 16,
      label: "Solicitudes realizadas",
      icon: <FileText className="h-6 w-6 text-custom-blue-800 dark:text-custom-blue-400" />
    },
    {
      count: 46,
      label: "Recompensas obtenidas en SwaplyAr",
      icon: <Trophy className="h-6 w-6 text-yellow-500" />
    },
    {
      count: 0,
      label: "Órdenes o solicitudes en curso",
      status: "clean"
    }
  ];

  const activeOrdersStat = closureStats.find(s => s.label === "Órdenes o solicitudes en curso");
  const hasActiveOrders = (activeOrdersStat?.count ?? 0) > 0;

  const handleContinue = () => {
    if (hasActiveOrders) return;
    setIsLoading(true);
    router.push('/es/auth/perfil/eliminar-cuenta/cuenta-cerrada');
  };

  return (
    <div className="mx-4 mt-6 flex w-full max-w-[1000px] animate-fade-in flex-col md:mx-0 md:mt-[47px]">

      {/* 1. Header: Botón Atrás + Título */}
      <div className="relative mb-8 flex items-center justify-start">
        <div className="absolute -left-2 top-0 md:-left-4">
          <ButtonBack
            onClick={() => router.back()}
            isDark={isDark}
            className="!m-0"
          />
        </div>
        <h1 className="pl-12 text-left font-titleFont text-[28px] font-normal leading-tight text-atracita dark:text-white md:pl-16 md:text-[38px]">
          Tu cuenta está lista para el cierre
        </h1>
      </div>

      {/* 2. Contenedor de Estadísticas (Liquid Glass) */}
      <section
        aria-labelledby="activity-summary-title"
        className="liquid-glass mb-10 overflow-hidden rounded-[32px] border border-white/20 bg-white/10 p-6 shadow-xl backdrop-blur-xl dark:bg-black/20 md:p-10"
      >
        <h2 id="activity-summary-title" className="sr-only">Resumen de actividad de tu cuenta</h2>

        <dl className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12">
          {closureStats.map((stat, index) => (
            <div
              key={index}
              className="group flex flex-col items-center justify-center text-center transition-transform hover:scale-105"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white/10 backdrop-blur-md dark:bg-white/5">
                {stat.icon || (stat.count === 0 ?
                  <div className="h-3 w-3 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" /> :
                  <div className="h-3 w-3 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]" />)}
              </div>

              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-titleFont text-[40px] font-black leading-none text-atracita dark:text-white md:text-[48px]">
                <span className="sr-only">Cantidad:</span>
                {stat.count}
              </dd>

              <dd className="mt-3 font-textFont text-[14px] font-regular leading-tight text-custom-grayD-800 dark:text-custom-whiteD md:text-base">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>

        {/* 3. Párrafo descriptivo y validación */}
        <div className="mt-12 border-t border-white/10 pt-8">
          {hasActiveOrders ? (
            <div role="alert" className="mx-auto max-w-[800px] rounded-2xl bg-red-500/10 p-6 text-center border border-red-500/20">
              <p className="font-textFont text-base font-semibold leading-relaxed text-red-600 dark:text-red-400 md:text-lg">
                No puedes cerrar tu cuenta mientras tengas órdenes o solicitudes en curso.
              </p>
              <p className="mt-2 font-textFont text-sm font-light text-custom-grayD-800/80 dark:text-custom-whiteD/80 md:text-base">
                Por favor, espera a que tus actividades pendientes finalicen antes de proceder con la eliminación.
              </p>
            </div>
          ) : (
            <p className="mx-auto max-w-[800px] text-center font-textFont text-base font-light leading-relaxed text-atracita/80 dark:text-white/80 md:text-lg">
              Tu historial de actividades está verificado para el cierre.
              Para completar el proceso de forma segura, es necesario realizar una validación de identidad final.
            </p>
          )}
        </div>
      </section>

      {/* 4. Botón Continuar */}
      <div className="flex justify-center md:justify-start">
        <Button
          variant="action"
          size="responsive"
          loading={isLoading}
          disabled={hasActiveOrders || isLoading}
          onClick={handleContinue}
          aria-label="Continuar a la autenticación de seguridad"
          className="w-full rounded-full md:max-w-[300px]"
        >
          {isLoading ? "Validando..." : "Continuar"}
        </Button>
      </div>
    </div>
  );
}