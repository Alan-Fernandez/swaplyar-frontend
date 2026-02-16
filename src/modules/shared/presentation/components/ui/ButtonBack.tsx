'use client';

import { useRouter } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';

interface ButtonBackProps {
  route?: string;
  isDark?: boolean;
  absolute?: boolean;
  className?: string;
  onClick?: () => void;
}

const ButtonBack: React.FC<ButtonBackProps> = ({
  route,
  isDark = false,
  absolute = false,
  className = '',
  onClick,
}) => {
  const router = useRouter();

  const handleClick = () => {
    if (onClick) {
      onClick();
      return;
    }

    if (route) {
      router.push(route);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Volver"
      className={`
        btn-back group flex cursor-pointer items-center justify-center overflow-visible rounded-full border outline-none transition-all duration-300 ease-in-out
        ${absolute ? 'absolute left-[18.31px] top-[19.02px]' : 'mx-auto'}
        ${className}
        h-[38px] w-[38px] sm:h-[45px] sm:w-[45px] lg:h-[48px] lg:w-[48px]
        /* Liquid Glass Effect (Light) */
        backdrop-blur-md border-white/40 shadow-sm
        hover:border-white/60 hover:shadow-md
        /* Text Colors */
        text-azul-m dark:text-marfil
        /* Dark Mode Liquid Glass */
        dark:border-atracita/50 dark:shadow-md
        dark:hover:border-white/20
        active:scale-95 
      `}
    >
      <span className="flex h-full w-full transform items-center justify-center transition-transform duration-200 ease-in-out group-hover:-translate-x-0.5">
        <ChevronLeft
          className="size-[28px]"
          strokeWidth={2}
        />
      </span>
    </button>
  );
};

export default ButtonBack;