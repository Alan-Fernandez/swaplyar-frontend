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
    <div className="w-full max-w-[358px] md:max-w-[1000px] animate-fade-in bg-transparent relative z-10 mt-6 md:mt-[47px] px-4 md:pl-5 mx-auto md:mx-0">
      
      {/* Header */}
      <div className="relative mb-6 md:mb-10 flex items-start md:items-center justify-start">
        <ButtonBack 
          onClick={() => router.back()} 
          isDark={isDark}
          className="!absolute left-0 top-1 md:top-auto -ml-2" 
        />
        <h2 className="text-left pl-10 md:pl-16 text-2xl md:text-[40px] font-medium leading-[1.2] font-titleFont text-lightText dark:text-custom-whiteD">
          ¿Por qué cierras tu cuenta?
        </h2>
      </div>

      {/* Lista de razones */}
      <div className="flex flex-col gap-4 md:gap-6">
        {reasons.map((reason, index) => (
          <div key={index} className="flex flex-col">
            <label
              className={`flex cursor-pointer items-start md:items-center gap-3 md:gap-4 transition-all rounded-lg`}
            >
              <div className="relative flex items-center justify-center shrink-0 h-6 w-6 mt-1 md:mt-0">
                <input
                  type="radio"
                  name="reason"
                  value={reason.value}
                  checked={selectedReason === reason.value}
                  onChange={(e) => {
                    setSelectedReason(e.target.value);
                    if (e.target.value !== 'other') setOtherReason('');
                  }}
                  className="peer absolute inset-0 h-full w-full cursor-pointer opacity-0 z-20"
                />

                <div className="absolute inset-0 rounded-full border-2 border-custom-blue-800 transition-all z-10
                    peer-checked:bg-custom-blue-800 peer-checked:border-transparent
                    dark:border-custom-whiteD dark:peer-checked:bg-custom-whiteD dark:peer-checked:border-transparent"
                ></div>

                <Check
                  className="pointer-events-none absolute h-3.5 w-3.5 text-white dark:text-lightText opacity-0 transition-opacity duration-200 peer-checked:opacity-100 z-30"
                  strokeWidth={3}
                />
              </div>
              
              <span className="font-textFont leading-tight font-light text-lg md:text-2xl text-custom-grayD-800 dark:text-custom-whiteD">
                {reason.label}
              </span>
            </label>

            {/* TextArea para Otros Motivos */}
            {reason.value === 'other' && selectedReason === 'other' && (
              <div className="ml-9 md:ml-10 mt-3 md:mt-4 animate-fade-in w-full">
                <textarea
                  value={otherReason}
                  onChange={(e) => setOtherReason(e.target.value)}
                  placeholder="Por favor, cuéntanos un poco más (mínimo 10 caracteres)..."
                  className="w-full max-w-[500px] p-3 rounded-lg border-2 border-custom-gray-300 bg-transparent 
                           text-lightText dark:text-custom-whiteD font-textFont font-light text-base md:text-lg
                           focus:border-custom-blue-800 focus:ring-0 transition-all resize-none outline-none
                           placeholder:text-gray-400 dark:placeholder:text-gray-500"
                  rows={3}
                />
                <p className={`text-sm mt-1 transition-colors ${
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
      <div className="mt-8 md:mt-10 flex justify-center md:justify-start w-full">
        <ButtonCustom
          title="Cerrar la cuenta"
          onClick={handleNext}
          disabled={isButtonDisabled}
          className={`w-full md:w-auto md:min-w-[224px] !h-[42px] !rounded-[50px] transition-all duration-200 ${buttonStyle}`}
        />
      </div>
    </div>
  );
};

export default MotivoPage;