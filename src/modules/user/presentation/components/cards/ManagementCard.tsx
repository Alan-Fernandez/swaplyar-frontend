import { ArrowRight, UserMinusIcon } from 'lucide-react';

type ManagementCardProps = {
  setShow: (show: boolean) => void;
};

const ManagementCard = ({ setShow }: ManagementCardProps) => {
  return (
    <section className="font-textFont">
      <div className="flex items-center justify-between text-custom-grayD-900 dark:text-marfil">
        <h2 className="text-2xl font-medium font-titleFont">Gestión de la cuenta</h2>
        <UserMinusIcon className="h-[27px] w-[27px]" />
      </div>
      <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-white/50 p-4 dark:bg-black/20">
        <p className="text-[16px] text-custom-grayD-800 dark:text-custom-whiteD">Cierre de la cuenta</p>
        <div className="flex gap-2">
          <p className="text-sm italic">Cerrar tu cuenta es una acción permanente que no se puede deshacer</p>
          <button
            className="ms-2 font-semibold text-azul-m-500 transition-all hover:text-azul-m-600 hover:scale-110 dark:text-azul-m-500 dark:hover:text-azul-m-400"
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
