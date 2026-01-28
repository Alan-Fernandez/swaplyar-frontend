'use client';

import { ProfileHeader } from '@/src/modules/user/presentation/components/ProfileHeader'; // Ajusta la ruta si es necesario
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { usePathname } from 'next/navigation';

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  const { isDark } = useDarkTheme();
  const pathname = usePathname();

  const isDeleteAccountFlow = pathname?.includes('/eliminar-cuenta');

  return (
    <div
      className={`w-full min-h-screen font-textFont text-white transition-all duration-300
        
        ${isDeleteAccountFlow 
            ? 'bg-transparent'
            : (isDark ? 'bg-dark-bg' : 'bg-white')
        }
      `}
    >
      {!isDeleteAccountFlow && <ProfileHeader />}

      <main
        className={`mx-4 flex flex-col items-center gap-7 md:mx-8
          ${isDeleteAccountFlow 
            ? 'pt-10'
            : 'mt-5'
          }
        `}
      >
        {children}
      </main>
    </div>
  );
}