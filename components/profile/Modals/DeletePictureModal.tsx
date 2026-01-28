import LoadingGif from '@/src/modules/shared/presentation/feedback/LoadingGif/LoadingGif';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import clsx from 'clsx';
import { MdOutlineClose } from 'react-icons/md';
interface DeletePictureModalProps {
  setShow: (show: boolean) => void;
  removeImage: () => void;
  loading: boolean;
}
export const DeletePictureModal = ({ setShow, removeImage, loading }: DeletePictureModalProps) => {
  const { isDark } = useDarkTheme();
  return (
    <section className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
      <div className="relative flex w-full max-w-md flex-col rounded-xl bg-white p-5 text-black shadow-lg dark:bg-zinc-800 dark:text-white sm:max-w-lg md:max-w-xl lg:max-w-xl">
        <button type="button" onClick={() => setShow(false)} className="absolute right-3 top-3 text-2xl">
          <MdOutlineClose />
        </button>
        <div>
          <h2 className="mb-4 w-full text-start text-lg font-semibold sm:text-xl">Borrar foto de perfil</h2>
          <span className="text-center">¿Seguro que quieres eliminar la foto de perfil?</span>
          <div className="mt-6 flex flex-row-reverse justify-between gap-4">
            {loading ? (
              <div className="flex h-[48px] w-[174px] justify-center">
                <LoadingGif color={isDark ? '#ebe7e0' : '#012c8a'} size="40px" />
              </div>
            ) : (
              <button
                type="submit"
                onClick={() => removeImage()}
                className={clsx(
                  loading
                    ? 'border-disabledButtonsLigth bg-disabledButtonsLigth dark:border-disabledButtonsDark dark:bg-disabledButtonsDark dark:text-darkText'
                    : isDark
                      ? 'buttonSecondDark dark:text-lightText'
                      : 'buttonSecond',
                  'relative h-[35px] w-[140px] items-center justify-center rounded-3xl border border-buttonsLigth bg-buttonsLigth px-[14px] py-[6px] font-titleFont text-[16px] font-semibold text-darkText transition-opacity hover:opacity-90 disabled:opacity-50 dark:border-darkText dark:bg-disabledButtonsDark dark:text-darkText lg:h-[48px] lg:w-[174px] lg:py-[12px]',
                )}
              >
                Eliminar
              </button>
            )}
            <button
              type="submit"
              disabled={loading}
              onClick={() => setShow(false)}
              className={clsx(
                loading
                  ? 'border-disabledButtonsLigth dark:border-disabledButtonsDark dark:text-darkText'
                  : isDark
                    ? 'buttonSecondDark dark:text-lightText'
                    : 'buttonSecond',
                'relative h-[35px] w-[140px] items-center justify-center rounded-3xl border border-buttonsLigth px-[14px] py-[6px] font-titleFont text-[16px] font-semibold transition-opacity hover:opacity-90 disabled:opacity-50 dark:border-darkText dark:bg-disabledButtonsDark dark:text-darkText lg:h-[48px] lg:w-[174px] lg:py-[12px]',
              )}
            >
              Cancelar
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
