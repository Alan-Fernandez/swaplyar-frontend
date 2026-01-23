import { FaWhatsapp } from 'react-icons/fa';
import { useProfileStore } from '@/src/modules/user/application/stores/useProfileStore';

type WhatsAppCardProps = {
  setShow: (show: boolean) => void;
};

const WhatsAppCard = ({ setShow }: WhatsAppCardProps) => {
  const phone = useProfileStore((state) => state.phone);

  return (
    <>
      <section>
        <div className="flex items-center justify-between text-custom-grayD-800 dark:text-custom-whiteD">
          <h2 className="text-[24px] font-normal">WhatsApp</h2>
          <FaWhatsapp className="h-[27px] w-[27px]" />
        </div>
        <div className="flex items-center justify-between p-3">
          <p className={`text-custom-grayD-800 dark:text-custom-whiteD ${phone ? 'font-normal' : 'font-semibold'} `}>
            {phone ? phone : '-'}
          </p>
          <div className="flex gap-3">
            <p className="max-w-80 text-sm italic">
              Se notificara mediante WhatsApp o correo electrónico si requerimos alguna información adicional
            </p>
            <button
              className="text-[16px] font-light transition-all hover:font-semibold hover:text-[#2A68FE] hover:underline dark:text-[#C8C8C8] dark:hover:text-[#E1E1E1]"
              onClick={() => setShow(true)}
            >
              Editar
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default WhatsAppCard;
