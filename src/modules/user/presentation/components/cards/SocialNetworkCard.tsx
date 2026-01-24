import { FaInstagram } from 'react-icons/fa';
import { useProfileStore } from '@/src/modules/user/application/stores/useProfileStore';

type Props = {
  onEdit: () => void;
};

const SocialNetworkCard = ({ onEdit }: Props) => {
  const socialNetworks = useProfileStore((state) => state.socialAccounts);

  return (
    <section>
      <div className="flex items-center justify-between text-custom-grayD-800 dark:text-custom-whiteD">
        <h2 className="text-[24px] font-normal">Red Social</h2>
        <FaInstagram className="h-[27px] w-[27px]" />
      </div>
      <div className="flex w-full items-center justify-between p-3">
        {socialNetworks.length > 0 ? (
          <>
            <div className="flex w-full flex-col gap-2">
              {socialNetworks.map((network, index) => (
                <div
                  key={`social-${index}`}
                  className="flex w-full flex-col justify-between text-custom-grayD-800 dark:text-custom-whiteD"
                >
                  <p>{network.type.charAt(0).toUpperCase() + network.type.slice(1)}</p>
                  <div className="flex items-center gap-2.5">
                    <p>{network.username}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="max-w-80 text-sm italic">
              Mantén tu red social registrada para enviarte promociones y beneficios exclusivos a nuestro clientes
              mediante MD privado{' '}
            </p>
          </>
        ) : (
          <div className="items-between flex w-full">
            <span>-</span>
            <span className="me-3 w-full text-end text-sm italic">
              Aun no tienes redes sociales vinculadas a tu cuenta
            </span>
          </div>
        )}
        <div className="flex justify-end">
          <button
            className="ms-2 font-light transition-all hover:font-semibold hover:text-[#2A68FE] hover:underline dark:text-[#C8C8C8] dark:hover:text-[#E1E1E1]"
            onClick={onEdit}
          >
            {socialNetworks.length > 0 ? 'Editar' : 'Agregar'}
          </button>
        </div>
      </div>
    </section>
  );
};

export default SocialNetworkCard;
