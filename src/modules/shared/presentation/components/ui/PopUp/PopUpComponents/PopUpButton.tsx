import clsx from 'clsx';
import Swal from 'sweetalert2';

interface PopUpButtonProps {
  text: string;
  onClick: () => void;
  isDark?: boolean;
  variant: 'default' | 'cancel' | 'whatsapp';
  className?: string;
}

/**
 * Botón específico para PopUps que no depende de ThemeProvider
 *
 * Soporta 3 variantes:
 * - default: Estilos normales de botón (azul/oscuro según isDark)
 * - cancel: Botón rojo para cancelaciones
 * - whatsapp: Botón verde para WhatsApp
 */
export const PopUpButton: React.FC<PopUpButtonProps> = ({ text, onClick, isDark = false, variant, className = '' }) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'cancel':
        return `bg-error text-white border border-transparent hover:bg-error hover:border-error hover:outline hover:outline-1 hover:outline-error hover:outline-offset-2 transition-all duration-200 shadow-none dark:bg-error dark:text-white dark:hover:bg-error dark:hover:border-error dark:hover:outline-error ${isDark ? 'buttonCancelDark' : 'buttonCancel'}`;
      case 'whatsapp':
        return `bg-[#25D366] border-[#25D366] !shadow-[#25D366] text-white hover:bg-[#20BD5A] dark:bg-[#25D366] dark:border-[#25D366] dark:text-white ${isDark ? 'buttonWhatsappDark' : 'buttonWhatsapp'}`;
      case 'default':
      default:
        return isDark
          ? 'buttonSecondDark border-darkText bg-darkText text-lightText dark:border-darkText dark:bg-darkText dark:text-lightText'
          : 'buttonSecond border-buttonsLigth bg-buttonsLigth text-white dark:border-darkText dark:bg-darkText dark:text-lightText';
    }
  };

  const baseClass = `
    relative flex items-center justify-center
    rounded-full border p-3 m-2 font-textFont font-semibold
    h-[38px] w-auto min-w-[196px] sm-phone:min-w-[246px] desktop:min-w-[296px] px-6
    sm:h-[45px] lg:h-[48px]
  `;

  const finalClass = clsx(baseClass, getVariantStyles(), className);

  return (
    <button
      onClick={() => {
        onClick();
        Swal.close();
      }}
      className={finalClass}
    >
      <span className="text-sm sm-phone:text-lg">{text}</span>
    </button>
  );
};
