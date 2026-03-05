'use client';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { useForm } from 'react-hook-form';
import { Dialog, DialogContent } from '@mui/material';
import { useState } from 'react';
import { VerificationCodeInput } from '@/src/modules/shared/presentation/components/ui/VerificationCodeInput/VerificationCodeInput';
import { ChevronLeft, Mail } from 'lucide-react';
import clsx from 'clsx';
import { ButtonCustom } from '@/src/modules/shared/presentation/components/ui/ButtonCustom'; 

interface VerificationCodeForm {
  verificationCode: string[];
}

interface VerifyDeleteCodeModalProps {
  isOpen: boolean;
  isLoading: boolean;
  onConfirm: (code: string) => Promise<void>;
  onCancel: () => void;
}

export const VerifyDeleteCodeModal = ({ 
  isOpen, 
  isLoading, 
  onConfirm, 
  onCancel 
}: VerifyDeleteCodeModalProps) => {
  const { isDark } = useDarkTheme();
  const [localError, setLocalError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    watch,
    clearErrors,
  } = useForm<VerificationCodeForm>();

  const onSubmit = async (data: VerificationCodeForm) => {
    setLocalError(null);
    try {
      const verificationCode = data.verificationCode.join('');
      // 👇 Aquí llamamos a tu hook en lugar de hacer el fetch de WhatsApp
      await onConfirm(verificationCode);
    } catch (err: any) {
      console.error('❌ Error al confirmar:', err);
      setLocalError(err.message || 'Código inválido. Verifica tu correo.');
    }
  };

  return (
    <Dialog
      open={isOpen}
      onClose={!isLoading ? onCancel : undefined}
      PaperProps={{
        sx: {
          borderRadius: '16px',
          backgroundColor: isDark ? '#323232' : '#fffffb',
          color: isDark ? '#fff' : '#000',
          maxWidth: 556,
          minWidth: 358,
        },
      }}
    >
      <DialogContent className="!p-0">
        <div className="flex h-full flex-col items-center gap-8 p-3 text-center xs-phone:p-6">
          
          {/* 👇 Ícono de Correo (Mail) en lugar de WhatsApp */}
          <Mail
            className={clsx('h-[96px] w-[96px]', isDark ? 'text-custom-blue-600' : 'text-custom-blue-800')}
            strokeWidth={1.5}
          />
          
          <h2 className="w-full text-center font-textFont text-2xl font-semibold text-custom-blue dark:text-custom-whiteD xs-phone:text-4xl">
            Autenticación de seguridad
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="w-full">
            <div className="flex flex-col items-center">
              <div className="flex h-[46px] justify-between gap-2 xs:h-[57px] xs:gap-1 sm:h-[65.33px]">
                <VerificationCodeInput
                  register={register}
                  watch={watch}
                  setValue={setValue}
                  onComplete={async () => {
                    await handleSubmit(onSubmit)();
                  }}
                  isDisabled={isLoading}
                  isLoading={isLoading}
                  error={errors.verificationCode ? errors.verificationCode.message : localError || undefined}
                  isDark={isDark}
                  clearErrors={() => {
                    clearErrors('verificationCode');
                    setLocalError(null);
                  }}
                  className="h-[46px] gap-[6px] md:h-[56px] md:gap-[10px] lg:h-[58px] lg:gap-4"
                />
              </div>

              {(errors.verificationCode || localError) && (
                <p className="relative my-4 w-full text-center text-sm text-red-500">
                  • {errors.verificationCode?.message || localError}
                </p>
              )}

              <span className="text-center mt-6">
                Ingresa el código que se envió a tu correo electrónico para verificar el cierre.
              </span>
            </div>

            <div className="flex justify-between items-center gap-4 pt-8">
              <button
                type="button"
                onClick={onCancel}
                disabled={isLoading}
                className="btn-back flex h-[38px] items-center rounded-full hover:bg-transparent dark:bg-none dark:text-darkText disabled:opacity-50"
              >
                <div className="relative size-8 content-center overflow-hidden">
                  <ChevronLeft
                    color={isDark ? '#ebe7e0' : '#252526'}
                    width={32}
                    height={32}
                    strokeWidth={2}
                    className="inline-block"
                  />
                </div>
              </button>

              <ButtonCustom
                disabled={isLoading}
                onClick={handleSubmit(onSubmit)}
                title={isLoading ? "Verificando..." : "Verificar"}
                className={`
                  px-8 py-2.5 rounded-full font-medium transition-all duration-200
                  ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}
                  bg-custom-blue-800 text-white hover:bg-custom-blue-600
                  dark:bg-custom-whiteD dark:text-lightText dark:hover:bg-white
                `}
              />
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};