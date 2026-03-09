'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { useProfileStore } from '@/src/modules/user/application/stores/useProfileStore';
import { avatarUser1 } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import ProfilePictureModal from './modals/ProfilePictureModal';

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
        className={`mt-16 flex w-full items-center justify-center transition-colors duration-300 md:mt-20 ${
          isDark ? 'bg-[#4B4B4B] text-custom-whiteD' : 'bg-nav-blue text-white'
        }`}
      >
        <div className="flex w-full max-w-[1040px] items-center justify-between px-4 py-6 md:px-8 md:py-4">
          <h1 className="text-2xl font-bold md:text-3.5xl">Perfil</h1>

          <div className="flex flex-row items-center justify-end gap-3 md:items-end md:gap-0">
            {/* Info del Usuario */}
            <div className="mr-2 flex flex-col items-end md:mr-0 md:px-10">
              <p className="text-end text-base font-semibold capitalize leading-tight xs:text-lg md:text-xl">
                {displayName}
              </p>
              <p className="mt-1 text-xs underline opacity-90 md:text-sm">
                Registrado en {getYearOfRegister(userProfile?.createdAt || new Date().toISOString())}
              </p>
            </div>

            {/* Avatar Container */}
            <div
              className="relative z-50 size-16 shrink-0 cursor-pointer xs:size-20 md:size-[120px]"
              onClick={() => setShowPictureModal(true)}
            >
              <Image
                src={profilePictureUrl}
                alt="Foto de perfil"
                fill
                sizes="(max-width: 768px) 80px, (max-width: 1200px) 120px, 120px"
                className="rounded-full object-cover transition-opacity duration-200 hover:opacity-80"
                priority
              />

              {/* Overlay de "Cambiar" */}
              <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40 opacity-0 transition hover:opacity-100">
                <span className="text-xs font-medium text-white md:text-sm">Cambiar</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {showPictureModal && <ProfilePictureModal imgProfile={profilePictureUrl} setShow={setShowPictureModal} />}
    </>
  );
};
