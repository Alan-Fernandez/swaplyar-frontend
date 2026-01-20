'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useDarkTheme } from '@/context/theme-Provider/themeProvider';
import { useProfileStore } from '@/context/store/useProfileStore';
import { avatarUser1 } from '@/data/assets/imgDatabaseCloudinary';
import ProfilePictureModal from './Modals/ProfilePictureModal';

export const ProfileHeader = () => {
  const { isDark } = useDarkTheme();
  const { data: session } = useSession();
  const { userProfile, fetchProfile } = useProfileStore();
  const [showPictureModal, setShowPictureModal] = useState(false);

  useEffect(() => {
    if (session?.accessToken) {
      fetchProfile(session.accessToken);
    }
  }, [session?.accessToken, fetchProfile]);

  const getYearOfRegister = (dateString: string) => {
    const date = new Date(dateString);
    return date.getFullYear();
  };

  const displayName = `${userProfile?.firstName || ''} ${userProfile?.lastName || ''}`.trim();
  const profilePictureUrl = userProfile?.profilePictureUrl || session?.user.profile?.profilePictureUrl || avatarUser1;

  return (
    <>
      <header
        // Responsive: mt-16 en móvil, mt-20 en desktop. Padding vertical ajustado.
        className={`flex w-full items-center justify-center mt-16 md:mt-20 transition-colors duration-300 ${
          isDark ? 'bg-[#4B4B4B] text-custom-whiteD' : 'bg-nav-blue text-white'
        }`}
      >
        {/* Contenedor Interior: Padding lateral responsivo (px-4 movil -> px-8 desktop) */}
        <div className="flex w-full max-w-[1040px] items-center justify-between px-4 py-6 md:px-8 md:py-4">
          
          {/* Título: Tamaño de fuente escalable */}
          <h1 className="text-2xl font-bold md:text-3.5xl">Perfil</h1>
          
          <div className="flex flex-row items-center md:items-end justify-end gap-3 md:gap-0">
            
            {/* Info del Usuario */}
            <div className="flex flex-col items-end mr-2 md:mr-0 md:px-10">
              {/* Nombre: texto más pequeño en móvil para evitar saltos de línea indeseados */}
              <p className="text-end text-base xs:text-lg md:text-xl font-semibold capitalize leading-tight">
                {displayName}
              </p>
              <p className="text-xs md:text-sm underline opacity-90 mt-1">
                Registrado en {getYearOfRegister(userProfile?.createdAt || new Date().toISOString())}
              </p>
            </div>
            
            {/* Avatar Container */}
            <div
              // Responsive Size: 64px (size-16) -> 80px (size-20) -> 120px (md:size-[120px])
              className="relative z-50 size-16 xs:size-20 md:size-[120px] cursor-pointer shrink-0"
              onClick={() => setShowPictureModal(true)}
            >
              <Image
                src={profilePictureUrl}
                alt="Foto de perfil"
                fill
                // Performance: Ayuda al navegador a cargar la imagen del tamaño adecuado
                sizes="(max-width: 768px) 80px, (max-width: 1200px) 120px, 120px"
                className="rounded-full object-cover hover:opacity-80 transition-opacity duration-200"
                priority // Priorizamos la carga ya que está "Above the fold"
              />
              
              {/* Overlay de "Cambiar" */}
              <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40 opacity-0 transition hover:opacity-100">
                <span className="text-xs md:text-sm text-white font-medium">Cambiar</span>
              </div>
            </div>

          </div>
        </div>
      </header>

      {showPictureModal && (
        <ProfilePictureModal 
          imgProfile={profilePictureUrl} 
          setShow={setShowPictureModal} 
        />
      )}
    </>
  );
};