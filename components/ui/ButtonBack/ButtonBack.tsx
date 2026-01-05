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
      className={`btn-back ${isDark ? 'dark' : ''} flex cursor-pointer items-center justify-center overflow-visible rounded-full border-none bg-transparent outline-none transition-all duration-200 ease-in-out ${absolute ? 'absolute left-[18.31px] top-[19.02px]' : 'mx-auto'} ${className} h-[38px] w-[38px] sm:h-[45px] sm:w-[45px] lg:h-[48px] lg:w-[48px]`}
    >
      <span className="flex h-full w-full transform items-center justify-center transition-transform duration-200 ease-in-out">
        <ChevronLeft
          className="rounded-full"
          style={{ stroke: isDark ? '#EBE7E0' : '#012c8a' }}
          width={24}
          height={24}
          strokeWidth={2}
        />
      </span>
    </button>
  );
};

export default ButtonBack;
