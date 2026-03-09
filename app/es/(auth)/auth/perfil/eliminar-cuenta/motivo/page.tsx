'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ButtonCustom } from '@/src/modules/shared/presentation/components/ui/ButtonCustom';
import ButtonBack from '@/src/modules/shared/presentation/components/ui/ButtonBack';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { Check } from 'lucide-react';

const MotivoPage = () => {
  const router = useRouter();
  const [selectedReason, setSelectedReason] = useState<string>('');
  const [otherReason, setOtherReason] = useState('');
  const { isDark } = useDarkTheme();

  const isOtherSelected = selectedReason === 'other';
  const isOtherValid = otherReason.trim().length >= 10;

  const isButtonDisabled = !selectedReason || (isOtherSelected && !isOtherValid);

  const reasons = [
    { label: 'Ya tengo otra cuenta, así que quiero cerrar esta.', value: 'switching_service' },
    { label: 'No entiendo muy bien cómo operar en la plataforma.', value: 'bad_experience' },
    { label: 'Ya no quiero usar SwaplyAr.', value: 'no_longer_needed' },
    { label: 'Otros motivos.', value: 'other' },
  ];

  const handleNext = () => {
    if (isButtonDisabled) return;

    // selectedReason ya contiene el valor en inglés ('switching_service', 'other', etc.)
    sessionStorage.setItem('deleteAccountReason', selectedReason);

    // Solo mandamos comentarios si seleccionó "other"
    if (isOtherSelected && otherReason) {
      sessionStorage.setItem('deleteAccountComments', otherReason);
    } else {
      sessionStorage.removeItem('deleteAccountComments');
    }

    router.push('/es/auth/perfil/eliminar-cuenta/proximos-pasos');
  };

  const buttonStyle = isButtonDisabled
    ? `
      /* ESTADO DESHABILITADO */
      cursor-not-allowed opacity-50
      bg-disabledButtonsLigth text-white
      dark:bg-disabledButtonsDark dark:text-lightText
      `
    : `
      /* ESTADO ACTIVO (Seleccionado) */
      bg-custom-blue-800 text-white hover:bg-custom-blue-600
      dark:bg-custom-whiteD dark:text-lightText dark:hover:bg-white
      `;

  return (
    <div className="animate-fade-in relative z-10 mx-auto mt-6 w-full max-w-[358px] bg-transparent px-4 md:mx-0 md:mt-[47px] md:max-w-[1000px] md:pl-5">
      {/* Header */}
      <div className="relative mb-6 flex items-start justify-start md:mb-10 md:items-center">
        <ButtonBack
          onClick={() => router.back()}
          isDark={isDark}
          className="!absolute left-0 top-1 -ml-2 md:top-auto"
        />
        <h2 className="pl-10 text-left font-titleFont text-2xl font-medium leading-[1.2] text-lightText dark:text-custom-whiteD md:pl-16 md:text-[40px]">
          ¿Por qué cierras tu cuenta?
        </h2>
      </div>

      {/* Lista de razones */}
      <div className="flex flex-col gap-4 md:gap-6">
        {reasons.map((reason, index) => (
          <div key={index} className="flex flex-col">
            <label
              className={`flex cursor-pointer items-start gap-3 rounded-lg transition-all md:items-center md:gap-4`}
            >
              <div className="relative mt-1 flex h-6 w-6 shrink-0 items-center justify-center md:mt-0">
                <input
                  type="radio"
                  name="reason"
                  value={reason.value}
                  checked={selectedReason === reason.value}
                  onChange={(e) => {
                    setSelectedReason(e.target.value);
                    if (e.target.value !== 'other') setOtherReason('');
                  }}
                  className="peer absolute inset-0 z-20 h-full w-full cursor-pointer opacity-0"
                />

                <div className="absolute inset-0 z-10 rounded-full border-2 border-custom-blue-800 transition-all peer-checked:border-transparent peer-checked:bg-custom-blue-800 dark:border-custom-whiteD dark:peer-checked:border-transparent dark:peer-checked:bg-custom-whiteD"></div>

                <Check
                  className="pointer-events-none absolute z-30 h-3.5 w-3.5 text-white opacity-0 transition-opacity duration-200 peer-checked:opacity-100 dark:text-lightText"
                  strokeWidth={3}
                />
              </div>

              <span className="font-textFont text-lg font-light leading-tight text-custom-grayD-800 dark:text-custom-whiteD md:text-2xl">
                {reason.label}
              </span>
            </label>

            {/* TextArea para Otros Motivos */}
            {reason.value === 'other' && selectedReason === 'other' && (
              <div className="animate-fade-in ml-9 mt-3 w-full md:ml-10 md:mt-4">
                <textarea
                  value={otherReason}
                  onChange={(e) => setOtherReason(e.target.value)}
                  placeholder="Por favor, cuéntanos un poco más (mínimo 10 caracteres)..."
                  className="border-custom-gray-300 w-full max-w-[500px] resize-none rounded-lg border-2 bg-transparent p-3 font-textFont text-base font-light text-lightText outline-none transition-all placeholder:text-gray-400 focus:border-custom-blue-800 focus:ring-0 dark:text-custom-whiteD dark:placeholder:text-gray-500 md:text-lg"
                  rows={3}
                />
                <p
                  className={`mt-1 text-sm transition-colors ${
                    otherReason.length > 0 && !isOtherValid
                      ? 'text-errorColor dark:text-errorTextColorDark'
                      : 'text-gray-400'
                  }`}
                >
                  {otherReason.length}/10 caracteres mínimos
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Botón de Acción */}
      <div className="mt-8 flex w-full justify-center md:mt-10 md:justify-start">
        <ButtonCustom
          title="Cerrar la cuenta"
          onClick={handleNext}
          disabled={isButtonDisabled}
          className={`!h-[42px] w-full !rounded-[50px] transition-all duration-200 md:w-auto md:min-w-[224px] ${buttonStyle}`}
        />
      </div>
    </div>
  );
};

export default MotivoPage;
