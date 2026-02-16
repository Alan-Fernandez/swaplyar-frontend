import { useState, useEffect, useRef } from 'react';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import useChronometerState from '@/src/modules/auth/application/store/chronometerStore';
import { CronometroProps } from '@/src/modules/transactions/domain/types/request/request';
import Image from 'next/image';
import { Reloj } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';

const Cronometro: React.FC<CronometroProps> = ({ setBlockAll }) => {
  const [segundos, setSegundos] = useState<number>(29 * 60);
  const intervaloRef = useRef<NodeJS.Timeout | null>(null);
  const { isStopped, stop, setisStopped, setStop } = useChronometerState();

  // Reset state on mount to ensure timer starts
  useEffect(() => {
    setStop(false);
    setisStopped(false);
    setBlockAll(false);
  }, []);

  useEffect(() => {
    if (stop) {
      if (intervaloRef.current) {
        clearInterval(intervaloRef.current);
      }
      return;
    }
    intervaloRef.current = setInterval(() => {
      setSegundos((prev) => {
        if (prev > 0) {
          return prev - 1;
        } else {
          clearInterval(intervaloRef.current!);
          setStop(true);
          setBlockAll(true);
          setisStopped(true);
          return 0;
        }
      });
    }, 1000);

    return () => {
      if (intervaloRef.current) {
        clearInterval(intervaloRef.current);
      }
    };
  }, [setBlockAll, setisStopped, setStop, stop]); // El array vacío significa que solo se ejecuta una vez cuando el componente se monta

  // Formato de tiempo: mm:ss (minutos:segundos)
  const formatTiempo = (segundos: number) => {
    const minutos = Math.floor(segundos / 60);
    const segundosRestantes = segundos % 60;
    return `${String(minutos).padStart(2, '0')}:${String(segundosRestantes).padStart(2, '0')}`;
  };

  const porcentajeProgreso = (segundos: number) => {
    return (segundos / (29 * 60)) * 100;
  };

  const { isDark } = useDarkTheme();

  const obtenerColorBarra = (segundos: number) => {
    // 29 minutes total
    // Red: < 5 minutes
    // Yellow: < 10 minutes
    // Green: >= 10 minutes

    if (segundos <= 5 * 60) {
      return '#ef4444'; // red-500
    } else if (segundos <= 10 * 60) {
      return '#eab308'; // yellow-500
    } else {
      return '#22c55e'; // green-500
    }
  };

  return (
    <div className="mx-auto w-full max-w-[1000px]">
      <div
        style={{
          fontSize: '18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          gap: '5px',
          color: isDark ? '#ebe7e0' : '#252526',
        }}
        className="font-textFont"
        aria-live="polite"
        aria-atomic="true"
        aria-label={`Tiempo restante para completar la transacción: ${formatTiempo(segundos)}`}
      >
        Tiempo Restante <Image src={Reloj} alt="Reloj" width={18} height={18} className="ml-1" />
        <span className="w-[52px] text-center" aria-hidden="true">{formatTiempo(segundos)}</span>
      </div>

      {!isStopped && (
        <div
          style={{
            width: '100%',
            height: '4px',
            backgroundColor: 'transparent',
            marginTop: '7px',
            position: 'relative',
            overflow: 'hidden', // Prevent overflow
            borderRadius: '1px',
          }}
        >
          <div
            style={{
              width: `${porcentajeProgreso(segundos)}%`,
              height: '100%',
              backgroundColor: obtenerColorBarra(segundos),
              borderRadius: '1px',
              transition: 'width 1s ease-out',
            }}
          ></div>
        </div>
      )}
    </div>
  );
};

export default Cronometro;
