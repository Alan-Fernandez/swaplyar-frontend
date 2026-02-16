'use client';

import { useEffect, useState } from 'react';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { useProfileStore } from '@/src/modules/user/application/stores/useProfileStore';

import SocialNetworkModal from '@/src/modules/user/presentation/components/profile/Modals/RedesSocialesModal';
import WhatsappModal from '@/src/modules/user/presentation/components/modals/WhatsappModal';
import InfoPersonalModal from '@/src/modules/user/presentation/components/modals/InfoPersonalModal';
import { VerifyCodeModal } from '@/src/modules/user/presentation/components/modals/VerifyCodeModal';
import CloseAccountModal from '@/src/modules/user/presentation/components/modals/CloseAccountModal';

import InfoCard from '@/src/modules/user/presentation/components/cards/InfoCard';
import EmailCard from '@/src/modules/user/presentation/components/cards/EmailCard';
import WhatsAppCard from '@/src/modules/user/presentation/components/cards/WhatsAppCard';
import SocialNetworkCard from '@/src/modules/user/presentation/components/cards/SocialNetworkCard';
import ManagementCard from '@/src/modules/user/presentation/components/cards/ManagementCard';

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
        className={`z-30 w-full max-w-[1000px] rounded-2xl p-3 shadow-infoCard sm:px-6 sm:py-2.5 md-tablet:w-full liquid-glass ${isDark ? 'text-custom-whiteD' : 'text-black'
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