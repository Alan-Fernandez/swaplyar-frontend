'use client';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { useForm } from 'react-hook-form';
import { Dialog, DialogContent } from '@mui/material';
import { useState } from 'react';
import { VerificationCodeInput } from '@/src/modules/shared/presentation/components/ui/VerificationCodeInput/VerificationCodeInput';
import { ChevronLeft } from 'lucide-react';
import clsx from 'clsx';
import { useSession } from 'next-auth/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { showSwalAlert, showWhatsAppAlert } from '@/src/modules/shared/infrastructure/config/swalConfig';
import ButtonAuth from '@/src/modules/auth/presentation/components/ui/AuthButton';

interface VerificationCodeForm {
  verificationCode: string[];
}

interface VerifyCodeModalProps {
  show: boolean;
  setShow: (arg: boolean) => void;
  fullPhone: string;
  onVerificationSuccess: () => void;
}

export const VerifyCodeModal = ({ show, setShow, fullPhone, onVerificationSuccess }: VerifyCodeModalProps) => {
  const { isDark } = useDarkTheme();
  const { data: session } = useSession();
  const [isLocked, setIsLocked] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    watch,
    clearErrors,
  } = useForm<VerificationCodeForm>();

  const onSubmit = async (data: VerificationCodeForm) => {
    if (!session?.accessToken) {
      return;
    }
    setLoading(true);

    try {
      const verificationCode = data.verificationCode.join('');
      const response = await fetch('/api/whatsapp/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: fullPhone, code: verificationCode }),
      });

      const result = await response.json();
      if (result.success) {
        showWhatsAppAlert('WhatsApp', 'listo tu WhatsApp ya esta verificado', isDark, true);
        onVerificationSuccess();
        setShow(false);
      } else {
        showWhatsAppAlert(
          'Error',
          result.message || 'Código inválido. Verifica el código enviado por WhatsApp.',
          isDark,
        );
      }
    } catch (err) {
      console.error('❌ Error:', err);
      showWhatsAppAlert('Error', 'Ocurrió un error al verificar el código', isDark);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => setShow(false);

  return (
    <Dialog
      open={show}
      onClose={handleClose}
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
          <FontAwesomeIcon
            icon={faWhatsapp}
            className={clsx('text-9xl', isDark ? 'text-green-400' : 'text-green-500')}
          />
          <h2 className="w-full text-center font-textFont text-2xl font-semibold text-custom-blue dark:text-custom-whiteD xs-phone:text-4xl">
            WhatsApp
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
                  isDisabled={isLocked || loading}
                  isLoading={loading}
                  error={errors.verificationCode ? errors.verificationCode.message : undefined}
                  isDark={isDark}
                  clearErrors={() => clearErrors('verificationCode')}
                  className="h-[46px] gap-[6px] md:h-[56px] md:gap-[10px] lg:h-[58px] lg:gap-4"
                />

                {errors.verificationCode && (
                  <p className="relative my-4 w-full text-center text-sm text-red-500">
                    • {errors.verificationCode.message}
                  </p>
                )}
              </div>

              <span className="text-start">Ingresa el código que se envio por WhatsApp para verificarlo.</span>
            </div>

            <div className="flex justify-between gap-4 pt-5">
              <button
                type="button"
                onClick={() => setShow(false)}
                className="btn-back flex h-[38px] items-center rounded-full hover:bg-transparent dark:bg-none dark:text-darkText"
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

              <ButtonAuth
                loading={loading}
                type="submit"
                variant="primary"
                label="Verificar"
                isDark={isDark}
                className="px-4"
              />
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};
