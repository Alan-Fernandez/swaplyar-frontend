import { Check } from 'lucide-react';

interface StatusBadgeProps {
  status: string | string[];
}

/**
 * Badge de estado con check blanco en fondo negro
 * Puede renderizar uno o múltiples estados con animación de timeline
 */
export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const statuses = Array.isArray(status) ? status : [status];

  return (
    <div className="flex flex-col gap-0">
      {statuses.map((statusText, index) => (
        <div
          key={index}
          className="animate-fade-in flex h-8 items-center gap-4"
          style={{ animationDelay: `${index * 0.5}s` }}
        >
          {/* Contenedor del icono y línea */}
          <div className="relative flex flex-col items-center">
            {/* Check blanco con fondo negro */}
            <div className="z-10 flex size-5 flex-shrink-0 items-center justify-center rounded-full bg-black dark:bg-darkText">
              <Check className="size-3 text-white dark:text-custom-grayD-800" strokeWidth={3} />
            </div>

            {/* Línea conectora (solo si no es el último elemento) */}
            {index < statuses.length - 1 && (
              <div
                className="absolute top-[20px] h-[16px] w-[2px] bg-custom-grayD-800 dark:bg-darkText"
                style={{
                  animation: 'lineGrowDown 0.5s ease-out forwards',
                  animationDelay: `${index * 0.5}s`,
                }}
              />
            )}
          </div>

          {/* Texto del estado */}
          <span className="font-textFont text-base dark:text-darkText">{statusText}</span>
        </div>
      ))}
    </div>
  );
};
