'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { avatarUser1 } from '@/data/assets/imgDatabaseCloudinary';
import SocialNetworkModal from './Modals/RedesSocialesModal';
import { useDarkTheme } from '@/context/theme-Provider/themeProvider';
import WhatsappModal from './Modals/WhatsappModal';
import { useSession } from 'next-auth/react';
import InfoPersonalModal from './Modals/InfoPersonalModal';
import InfoCard from './ui/ProfileCards/InfoCard';
import EmailCard from './ui/ProfileCards/EmailCard';
import WhatsAppCard from './ui/ProfileCards/WhatsAppCard';
import SocialNetworkCard from './ui/ProfileCards/SocialNetworkCard';
import ProfilePictureModal from './Modals/ProfilePictureModal';
import { useProfileStore } from '@/context/store/useProfileStore';
import { VerifyCodeModal } from './Modals/VerifyCodeModal';
import ManagementCard from './ui/ProfileCards/ManagementCard';
import CloseAccountModal from './Modals/CloseAccountModal';

const Profile = () => {
  const { isDark } = useDarkTheme();
  const { data: session } = useSession();
  const { userProfile, phone, loading, fetchProfile } = useProfileStore();

  // Fetch profile on mount or when session changes
  useEffect(() => {
    if (session?.accessToken) {
      fetchProfile(session.accessToken);
    }
  }, [session?.accessToken, fetchProfile]);

  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);
  const [showVerificationCodeModal, setShowVerificationCodeModal] = useState(false);
  const [showSocialNetworkModal, setShowSocialNetworkModal] = useState(false);
  const [showPictureModal, setShowPictureModal] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [showManagementModal, setShowManagementModal] = useState(false);

  useEffect(() => {
    const anyModalOpen = showWhatsAppModal || showProfileModal || showSocialNetworkModal || showVerificationCodeModal;
    document.body.style.overflow = anyModalOpen ? 'hidden' : 'auto';
  }, [showWhatsAppModal, showProfileModal, showSocialNetworkModal, showVerificationCodeModal]);

  const ProfileSectionCard = ({ children }: { children: React.ReactNode }) => {
    const { isDark } = useDarkTheme();
    return (
      <div
        className={`z-30 w-full max-w-[796px] rounded-2xl p-3 shadow-infoCard sm:px-6 sm:py-2.5 md-tablet:w-full ${isDark ? 'bg-[#4B4B4B]' : 'bg-white text-black'}`}
      >
        {children}
      </div>
    );
  };

  const handleWhatsAppSubmitSuccess = () => {
    setShowWhatsAppModal(false);
    setShowVerificationCodeModal(true);
  };

  const handleVerificationComplete = () => {
    setShowVerificationCodeModal(false);
  };

  const getYearOfRegister = (dateString: string) => {
    const date = new Date(dateString);
    return date.getFullYear();
  };

  const displayName = `${userProfile?.firstName || ''} ${userProfile?.lastName || ''}`.trim();

  const profilePictureUrl = userProfile?.profilePictureUrl || session?.user.profile?.profilePictureUrl || avatarUser1;

  return (
    <div className={`container-spacing ${!loading && 'min-h-screen'} !px-0 font-textFont text-white`}>
      <header
        className={`mb-10 flex max-h-[150px] w-full items-center justify-center ${isDark ? 'bg-[#4B4B4B]' : 'bg-nav-blue text-white'}`}
      >
        <div className="flex h-full w-full max-w-[1040px] justify-between px-8 py-4">
          <h1 className="text-2xl font-bold md:text-3.5xl">Perfil</h1>
          <div className="flex flex-row items-end justify-end">
            <div
              className={`flex flex-col items-end px-2 xs:px-10 ${isDark ? 'bg-[#4B4B4B]' : 'bg-nav-blue text-white'}`}
            >
              <p className="text-end text-sm font-semibold capitalize xs:text-xl">{displayName}</p>
              <p className="text-xs underline">
                Registrado en {getYearOfRegister(userProfile?.createdAt || new Date().toISOString())}
              </p>
            </div>
            <div
              className="relative z-50 size-20 cursor-pointer md:size-[120px]"
              onClick={() => setShowPictureModal(true)}
            >
              <Image
                src={profilePictureUrl}
                alt="Profile picture"
                fill
                className="rounded-full object-cover hover:opacity-80"
              />
              <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40 opacity-0 transition hover:opacity-100">
                <span className="text-sm text-white">Cambiar</span>
              </div>
            </div>

            {showPictureModal && <ProfilePictureModal imgProfile={profilePictureUrl} setShow={setShowPictureModal} />}
          </div>
        </div>
      </header>

      <div className="mx-4 mt-5 flex flex-col items-center gap-7 md:mx-8">
        <ProfileSectionCard>
          <InfoCard setShow={setShowProfileModal} />
          {showProfileModal && <InfoPersonalModal show={showProfileModal} setShow={setShowProfileModal} />}
        </ProfileSectionCard>

        <ProfileSectionCard>
          <EmailCard setShow={setShowEmailModal} />
        </ProfileSectionCard>

        <ProfileSectionCard>
          <WhatsAppCard setShow={setShowWhatsAppModal} />
          {showWhatsAppModal && (
            <WhatsappModal
              show={showWhatsAppModal}
              setShow={setShowWhatsAppModal}
              onVerificationSuccess={handleWhatsAppSubmitSuccess} // Nueva prop
            />
          )}
        </ProfileSectionCard>

        {/*verify code email */}
        {showVerificationCodeModal && (
          <VerifyCodeModal
            show={showVerificationCodeModal}
            setShow={setShowVerificationCodeModal}
            fullPhone={phone}
            onVerificationSuccess={handleVerificationComplete}
          />
        )}

        <ProfileSectionCard>
          <SocialNetworkCard onEdit={() => setShowSocialNetworkModal(true)} />
          {showSocialNetworkModal && (
            <SocialNetworkModal show={showSocialNetworkModal} setShow={setShowSocialNetworkModal} />
          )}
        </ProfileSectionCard>

        <ProfileSectionCard>
          <ManagementCard setShow={setShowManagementModal} />
          {showManagementModal && <CloseAccountModal show={showManagementModal} setShow={setShowManagementModal} />}
        </ProfileSectionCard>
      </div>
    </div>
  );
};

export default Profile;
