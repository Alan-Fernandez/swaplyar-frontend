// app/components/FlyerTrabajo.tsx
'use client';
import Link from 'next/link';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { motion } from 'motion/react';
import clsx from 'clsx';
import { useSize } from '@/src/modules/shared/application/hooks/useSize';
import ShortButton from '@/src/modules/shared/presentation/components/ui/NewButtons/ShortButton';

interface FlyerTrabajoProps {
  title?: string;
  description?: string;
  nameButton?: string;
  imageSrc: string;
  href: string;
}

export default function FlyerTrabajo({ title, description, nameButton, imageSrc, href }: FlyerTrabajoProps) {
  const backgroundImage = `url(${imageSrc})`;
  const { isDark } = useDarkTheme();
  const { size } = useSize();

  return (
    <div
      className={`relative h-[140px] w-full max-w-[100vw] overflow-hidden bg-cover bg-center bg-repeat md:h-[220px] lg:h-[270px]`}
      style={{ backgroundImage }}
    >
      <div className={clsx('flex h-full w-full items-center justify-center', title ? 'bg-black bg-opacity-30' : '')}>
        <div className="flex max-w-full flex-col items-center gap-4 overflow-hidden px-4 py-4 text-center font-textFont text-[21px] font-extrabold text-darkText">
          {title && <h2>{title}</h2>}
          {description && (
            <>
              <div className="mask-gradient-popup flex w-full max-w-full overflow-hidden lg:hidden">
                <motion.p
                  initial={{ x: '100%' }}
                  animate={{ x: '-100%' }}
                  transition={{ duration: 25, repeat: Infinity, repeatType: 'loop', ease: 'linear' }}
                  className="min-w-max whitespace-nowrap"
                >
                  {description}
                </motion.p>
              </div>
              <p className="hidden w-full max-w-full px-4 lg:block">{description}</p>
            </>
          )}
          {nameButton && (
            <ShortButton href={href} text={nameButton} transparent className="!h-[42px] !w-[220px] text-sm" />
          )}
        </div>
      </div>
    </div>
  );
}
