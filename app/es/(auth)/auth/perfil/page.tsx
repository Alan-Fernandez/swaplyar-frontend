'use client';

import { useEffect, useState } from 'react';
import { useDarkTheme } from '@/context/theme-Provider/themeProvider';
import { useProfileStore } from '@/context/store/useProfileStore';

import SocialNetworkModal from '@/components/profile/Modals/RedesSocialesModal';
import WhatsappModal from '@/components/profile/Modals/WhatsappModal';
import InfoPersonalModal from '@/components/profile/Modals/InfoPersonalModal';
import { VerifyCodeModal } from '@/components/profile/Modals/VerifyCodeModal';
import CloseAccountModal from '@/components/profile/Modals/CloseAccountModal';

import InfoCard from '@/components/profile/ui/ProfileCards/InfoCard';
import EmailCard from '@/components/profile/ui/ProfileCards/EmailCard';
import WhatsAppCard from '@/components/profile/ui/ProfileCards/WhatsAppCard';
import SocialNetworkCard from '@/components/profile/ui/ProfileCards/SocialNetworkCard';
import ManagementCard from '@/components/profile/ui/ProfileCards/ManagementCard';

const ProfilePage = () => {
  const { isDark } = useDarkTheme();
  const { phone } = useProfileStore();

  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);
  const [showVerificationCodeModal, setShowVerificationCodeModal] = useState(false);
  const [showSocialNetworkModal, setShowSocialNetworkModal] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [showManagementModal, setShowManagementModal] = useState(false);

  useEffect(() => {
    const anyModalOpen = showWhatsAppModal || showProfileModal || showSocialNetworkModal || showVerificationCodeModal;
    document.body.style.overflow = anyModalOpen ? 'hidden' : 'auto';
  }, [showWhatsAppModal, showProfileModal, showSocialNetworkModal, showVerificationCodeModal]);

  const ProfileSectionCard = ({ children }: { children: React.ReactNode }) => {
    return (
      <div
        className={`z-30 w-full max-w-[796px] rounded-2xl p-3 shadow-infoCard sm:px-6 sm:py-2.5 md-tablet:w-full ${
          isDark ? 'bg-[#4B4B4B]' : 'bg-white text-black'
        }`}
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

  return (
    <>

      <ProfileSectionCard>
        <InfoCard setShow={setShowProfileModal} />
        {showProfileModal && (
           <InfoPersonalModal show={showProfileModal} setShow={setShowProfileModal} />
        )}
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
            onVerificationSuccess={handleWhatsAppSubmitSuccess}
          />
        )}
      </ProfileSectionCard>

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
      </ProfileSectionCard> 
      {showManagementModal && (
         <CloseAccountModal show={showManagementModal} setShow={setShowManagementModal} />
      )}
    </>
  );
};

export default ProfilePage;