'use client';
import SelectCountry from '@/src/modules/transactions/presentation/features/search-request/form/inputs/SelectCountry';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useProfileStore } from '@/src/modules/user/application/stores/useProfileStore';
import { CountryOption } from '@/src/modules/transactions/domain/types/request/request';
import { useSession } from 'next-auth/react';
import { validatePhoneNumber } from '@/src/modules/shared/infrastructure/utils/validatePhoneNumber';
import { Dialog, DialogContent } from '@mui/material';
import CustomInput from '@/src/modules/shared/presentation/components/ui/Input/CustomInput';
import { defaultCountryOptions } from '@/src/modules/shared/infrastructure/constants/defaultCountryOptions';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import clsx from 'clsx';
import { ChevronLeft } from 'lucide-react';
import Swal from 'sweetalert2';
import ButtonBack from '@/src/modules/shared/presentation/components/ui/ButtonBack';
import { Button } from '@/src/modules/shared/presentation/components/ui/Button';

interface WhatsappVerificationProps {
  show: boolean;
  setShow: (arg: boolean) => void;
  onVerificationSuccess: () => void;
}

interface FormData {
  phone: string;
  calling_code: CountryOption | undefined;
}

const WhatsappModal = ({ show, setShow, onVerificationSuccess }: WhatsappVerificationProps) => {
  const { isDark } = useDarkTheme();
  const { data: session, update } = useSession();
  const { phone, setPhone } = useProfileStore();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isValid },
    setValue,
    watch,
    trigger,
  } = useForm<FormData>({ mode: 'onChange' });

  useEffect(() => {
    setValue('phone', phone);
  }, [setValue, phone]);

  const [loading, setLoading] = useState(false);

  const handleClose = () => setShow(false);

  const onSubmit = async (data: FormData) => {
    setLoading(true);

    try {
      const phoneWithPrefix = `${data.calling_code?.callingCode || ''}${' ' + data.phone}`;

      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/whatsapp/send-code`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: phoneWithPrefix }),
      });

      const responseData = await res.json();

      if (responseData.success) {
        Swal.fire('Código enviado', 'Revisa tu WhatsApp', 'success');
        setPhone(phoneWithPrefix);
        onVerificationSuccess();
      } else {
        Swal.fire('Error', responseData.message, 'error');
      }
    } catch (err) {
      console.error('❌ Error:', err);
      Swal.fire('Error', 'Ocurrió un error al enviar el código', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={show}
      maxWidth={false}
      onClose={() => setShow(false)}
      PaperProps={{
        sx: {
          borderRadius: '16px',
          backgroundColor: isDark ? '#323232' : '#fffffb',
          color: isDark ? '#fff' : '#000',
          maxWidth: 660,
          minWidth: 358,
        },
      }}
    >
      <DialogContent className="!p-0">
        <div className="relative flex h-full flex-col items-center gap-8 p-3 text-center xs-phone:p-6">
          <div className="absolute left-4 top-4">
            <ButtonBack onClick={() => setShow(false)} isDark={isDark} className="!m-0" />
          </div>

          <FontAwesomeIcon
            icon={faWhatsapp}
            className={clsx('mt-8 text-9xl', isDark ? 'text-green-400' : 'text-green-500')}
          />
          <h2 className="w-full text-center font-textFont text-2xl font-semibold text-custom-blue dark:text-custom-whiteD xs-phone:text-4xl">
            WhatsApp
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="relative flex w-full flex-col gap-6">
            <Controller
              name="calling_code"
              control={control}
              defaultValue={defaultCountryOptions.find((option) => option.callingCode === '+54')}
              rules={{ validate: () => true }}
              render={({ field, fieldState }) => (
                <CustomInput
                  label="Teléfono"
                  type="tel"
                  name="phone"
                  register={register}
                  value={watch('phone')}
                  defaultValue=""
                  validation={{
                    validate: (value: string) => {
                      if (!value) return 'El número de teléfono es obligatorio';
                      const result = validatePhoneNumber(value, field.value);
                      return result === true ? true : result;
                    },
                  }}
                  error={errors.phone?.message}
                  autoComplete="tel"
                >
                  <SelectCountry
                    selectedCodeCountry={field.value}
                    setSelectedCodeCountry={(option) => {
                      field.onChange(option);
                      trigger('phone');
                    }}
                    errors={fieldState.error ? { [field.name]: fieldState.error } : {}}
                    textColor={['lightText', 'lightText']}
                    classNames="pl-4 w-full"
                  />
                </CustomInput>
              )}
            />

            <span className="text-start">
              Mantén actualizado tu número de WhatsApp para no perderte nuestras novedades y promociones.
            </span>

            <div className="flex justify-center pt-5">
              <Button
                loading={loading}
                type="submit"
                variant="action"
                className="w-full max-w-[200px]"
                disabled={!isValid || loading}
              >
                {loading ? 'Procesando...' : 'Enviar Código'}
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default WhatsappModal;
