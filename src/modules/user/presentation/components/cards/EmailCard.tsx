import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { MdOutlineEmail } from 'react-icons/md';
import { useProfileStore } from '@/src/modules/user/application/stores/useProfileStore';

type EmailCardProps = {
  setShow: (show: boolean) => void;
};

const EmailCard = ({ setShow }: EmailCardProps) => {
  const { isDark } = useDarkTheme();
  const userProfile = useProfileStore((state) => state.userProfile);

  return (
    <section>
      <div className="flex items-center justify-between text-custom-grayD-800 dark:text-custom-whiteD">
        <h2 className="text-[24px] font-normal">Correo Electrónico</h2>
        <MdOutlineEmail className="h-[27px] w-[27px]" />
      </div>
      <div className="flex items-center justify-between gap-2 p-3">
        <p className="text-[16px] text-custom-grayD-800 dark:text-custom-whiteD">{userProfile?.email}</p>
        <p className="max-w-80 text-sm italic sm:me-12">
          Todos los Email se enviaran al correo electrónico con el que te registraste
        </p>
      </div>
    </section>
  );
};

export default EmailCard;
