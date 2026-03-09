import { FaWhatsapp } from 'react-icons/fa';
import { useProfileStore } from '@/src/modules/user/application/stores/useProfileStore';

type WhatsAppCardProps = {
  setShow: (show: boolean) => void;
};

const WhatsAppCard = ({ setShow }: WhatsAppCardProps) => {
  const phone = useProfileStore((state) => state.phone);

  return (
    <>
      <section className="font-textFont">
        <div className="flex items-center justify-between text-custom-grayD-900 dark:text-marfil">
          <h2 className="text-2xl font-medium font-titleFont">WhatsApp</h2>
          <FaWhatsapp className="h-[27px] w-[27px]" />
        </div>
        <div className="mt-3 flex items-center justify-between rounded-xl bg-white/50 p-4 dark:bg-black/20">
          <p className={`text-custom-grayD-800 dark:text-custom-whiteD ${phone ? 'font-normal' : 'font-semibold'} `}>
            {phone ? phone : '-'}
          </p>
          <div className="flex gap-3">
            <p className="max-w-80 text-sm italic">
              Se notificara mediante WhatsApp o correo electrónico si requerimos alguna información adicional
            </p>
            <button
              className="text-[16px] font-regular text-azul-m-500 transition-all hover:text-azul-m-600 hover:underline dark:text-azul-m-500 dark:hover:text-azul-m-400"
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
