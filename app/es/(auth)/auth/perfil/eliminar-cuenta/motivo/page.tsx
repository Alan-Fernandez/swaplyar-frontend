'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/src/modules/shared/presentation/components/ui/Button';
import ButtonBack from '@/src/modules/shared/presentation/components/ui/ButtonBack';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { Check, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import TextAreaContact from '@/src/modules/marketing/presentation/features/support/contact-form/TextAreaContact';

const MotivoPage = () => {
  const router = useRouter();
  const [selectedReason, setSelectedReason] = useState<string>('');
  const [otherReason, setOtherReason] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { isDark } = useDarkTheme();

  const isOtherSelected = selectedReason === 'Otros motivos.';
  const isOtherValid = otherReason.trim().length >= 10;
  const isConfusionSelected = selectedReason === 'No entiendo muy bien cómo operar en la plataforma.';

  const isButtonDisabled = !selectedReason || (isOtherSelected && !isOtherValid);

  const reasons = [
    'Ya tengo otra cuenta, así que quiero cerrar esta.',
    'No entiendo muy bien cómo operar en la plataforma.',
    'Ya no quiero usar SwaplyAr.',
    'Otros motivos.',
  ];

  const handleNext = () => {
    if (isButtonDisabled) return;
    setIsLoading(true);
    router.push('/es/auth/perfil/eliminar-cuenta/proximos-pasos');
  };

  return (
    <div className="mx-4 mt-6 flex w-full max-w-[1000px] animate-fade-in flex-col md:mx-0 md:mt-[47px]">

      {/* Container Liquid Glass */}
      <div className="relative z-10 w-full rounded-[32px] border border-white/20 bg-white/10 p-6 shadow-xl backdrop-blur-xl dark:bg-black/20 md:p-10">

        {/* Header */}
        <div className="relative mb-8 flex items-center justify-start">
          <div className="absolute -left-2 top-0 md:-left-4">
            <ButtonBack
              onClick={() => router.back()}
              isDark={isDark}
              className="!m-0"
            />
          </div>

          <h1 className="pl-12 text-left font-titleFont text-[28px] font-normal leading-tight text-atracita dark:text-white md:pl-16 md:text-[38px]">
            ¿Por qué cierras tu cuenta?
          </h1>
        </div>

        {/* Lista de razones */}
        <fieldset className="flex flex-col gap-4">
          <legend className="sr-only">Selecciona el motivo por el cual cierras tu cuenta</legend>
          {reasons.map((reason, index) => {
            const radioId = `reason-${index}`;
            return (
              <div key={index} className="flex flex-col">
                <label
                  htmlFor={radioId}
                  className={`flex cursor-pointer items-start gap-3 rounded-lg md:items-center md:gap-4`}
                >
                  <div className="relative mt-1 flex h-6 w-6 shrink-0 items-center justify-center md:mt-0">
                    <input
                      type="radio"
                      id={radioId}
                      name="reason"
                      value={reason}
                      checked={selectedReason === reason}
                      onChange={(e) => {
                        setSelectedReason(e.target.value);
                        if (e.target.value !== 'Otros motivos.') setOtherReason('');
                      }}
                      className="peer z-20 h-full w-full cursor-pointer opacity-0"
                    />

                    {/* Radio Circle Custom */}
                    <div className="absolute inset-0 z-10 rounded-full border-2 border-custom-blue-800 transition-all peer-checked:border-transparent peer-checked:bg-custom-blue-800 dark:border-marfil-100 dark:peer-checked:bg-marfil-100"></div>

                    <Check
                      className="z-30 absolute h-3.5 w-3.5 text-white opacity-0 transition-opacity duration-200 peer-checked:opacity-100 dark:text-custom-grayD-900"
                      strokeWidth={3}
                    />
                  </div>

                  <span className="font-textFont text-base font-light leading-tight text-custom-grayD-800 dark:text-custom-whiteD md:text-lg">
                    {reason}
                  </span>
                </label>

                {/* Retention Message for Confusion */}
                {reason === 'No entiendo muy bien cómo operar en la plataforma.' && selectedReason === reason && (
                  <div className="ml-9 mt-3 animate-fade-in md:ml-10">
                    <div className="flex items-start gap-3 rounded-xl bg-blue-50/10 p-4 text-sm text-custom-grayD-800 backdrop-blur-sm dark:bg-blue-900/20 dark:text-custom-whiteD">
                      <AlertCircle className="h-5 w-5 shrink-0 text-custom-blue-800 dark:text-custom-blue-400" />
                      <div className="flex flex-col gap-1">
                        <span className="font-semibold">¿Podemos ayudarte?</span>
                        <p>
                          Nuestro equipo de soporte está listo para guiarte. Escríbenos por{' '}
                          <a
                            href="https://wa.me/5491112345678"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-light text-custom-blue-800 transition-all hover:font-semibold hover:underline dark:text-custom-blue-400"
                          >
                            WhatsApp
                          </a>{' '}
                          antes de irte.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* TextArea para Otros Motivos */}
                {reason === 'Otros motivos.' && selectedReason === 'Otros motivos.' && (
                  <div className="ml-9 mt-3 w-full animate-fade-in md:ml-10">
                    <TextAreaContact
                      label="Cuéntanos un poco más"
                      name="otherReason"
                      value={otherReason}
                      onChange={(e) => setOtherReason(e.target.value)}
                      rows={3}
                      className="max-w-[500px]"
                      textareaClassName="text-atracita dark:text-custom-whiteD"
                      maxLength={150}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </fieldset>

        {/* Botón de Acción */}
        <div className="mt-8 flex w-full justify-center md:justify-start md:mt-12">
          <Button
            variant="action"
            onClick={handleNext}
            disabled={isButtonDisabled || isLoading}
            loading={isLoading}
            className="h-[48px] w-full rounded-full md:w-auto md:min-w-[200px]"
          >
            Siguiente
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MotivoPage;