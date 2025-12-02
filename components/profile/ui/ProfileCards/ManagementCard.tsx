import { ArrowRight, UserMinusIcon } from 'lucide-react';

type ManagementCardProps = {
  setShow: (show: boolean) => void;
};

const ManagementCard = ({ setShow }: ManagementCardProps) => {
  return (
    <section>
      <div className="flex items-center justify-between text-custom-grayD-800 dark:text-custom-whiteD">
        <h2 className="text-[24px] font-normal">Gestión de la cuenta</h2>
        <UserMinusIcon className="h-[27px] w-[27px]" />
      </div>
      <div className="flex items-center justify-between gap-2 p-3">
        <p className="text-[16px] text-custom-grayD-800 dark:text-custom-whiteD">Cierre de la cuenta</p>
        <div className="flex gap-2">
          <p className="text-sm italic">Cerrar tu cuenta es una acción permanente que no se puede deshacer</p>
          <button
            className="ms-2 font-light transition-all hover:font-semibold hover:text-[#2A68FE] hover:underline dark:text-[#C8C8C8] dark:hover:text-[#E1E1E1]"
            onClick={() => setShow(true)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ManagementCard;
