import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { useProfileStore } from '@/src/modules/user/application/stores/useProfileStore';
import { InfoRow } from './InfoRow';

type InfoCardProps = {
  setShow: (show: boolean) => void;
};

const InfoCard = ({ setShow }: InfoCardProps) => {
  const userProfile = useProfileStore((state) => state.userProfile);
  const alias = useProfileStore((state) => state.alias);

  return (
    <>
      <h2 className="mb-3 text-2xl font-normal text-custom-grayD-800 dark:text-custom-whiteD">Información Personal</h2>
      <div className="flex flex-col gap-y-3 p-3 font-normal sm:gap-y-1">
        <InfoRow label="Nombre Legal" value={`${userProfile?.firstName || ''} ${userProfile?.lastName || ''}`.trim()} />
        <InfoRow label="Nacionalidad" value={'-'} />
        <InfoRow label="N° de Documento" value={userProfile?.identification ?? '-'} />
        <InfoRow label="Fecha de Nacimiento" value={userProfile?.birthday ?? '-'} />
        {/* ambos editables se editan desde el mismo modal */}
        <InfoRow label="Apodo" value={alias || userProfile?.nickName || '-'} editable onEdit={() => setShow(true)} />
      </div>
    </>
  );
};

export default InfoCard;
