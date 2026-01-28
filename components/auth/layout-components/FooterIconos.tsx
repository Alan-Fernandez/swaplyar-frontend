'use client';
import { useState } from 'react';
import FooterIcono from './FooterIcono';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { iconos } from '@/src/modules/shared/presentation/components/navigation/iconosNavFooterData';
import { usePathname } from 'next/navigation';

export default function IconosFooter() {
  const { isDark } = useDarkTheme();
  const [activoIndex, setActivoIndex] = useState<number | null>(null);
  const pathname = usePathname();

  return (
    <div className="z-40 flex h-16 flex-row justify-center gap-0 self-end md-phone:hidden">
      {iconos.map((el, index) => (
        <FooterIcono
          key={index}
          iconoPath={isDark ? el.iconoDarkPath : el.iconoPath}
          texto={el.texto}
          activo={(activoIndex === index && pathname === el.linkPath) || pathname === el.linkPath}
          onClick={() => setActivoIndex(index)}
          linkPath={el.linkPath}
        />
      ))}
    </div>
  );
}
