'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import ButtonBack from '@/src/modules/shared/presentation/components/ui/ButtonBack'; 
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { Check } from 'lucide-react'; 
import { ButtonCustom } from '@/src/modules/shared/presentation/components/ui/ButtonCustom';

import { accountDeletionService } from '@/src/modules/user/services/accountDeletion.service';
import { useAccountDeletion } from '@/src/modules/user/hooks/useAccountDeletion';
import { UserSummaryDto } from '@/src/modules/user/interfaces/account-deletion.types';
import { VerificationCodeInput } from '@/src/modules/shared/presentation/components/ui/VerificationCodeInput/VerificationCodeInput';
import { VerifyDeleteCodeModal } from '@/src/modules/user/presentation/components/modals/VerifyDeleteCodeModal';

export default function ConfirmacionEliminarCuentaPage() {
  const router = useRouter();
  const { isDark } = useDarkTheme();
  const { data: session } = useSession();
  const token = session?.user?.accessToken;

  const [summary, setSummary] = useState<UserSummaryDto | null>(null);
  const [isLoadingSummary, setIsLoadingSummary] = useState(true);

  const { step, isLoading, error, handleRequestCode, handleConfirmCode } = useAccountDeletion();

  // 3. Efecto para cargar los datos del resumen al entrar a la página
  useEffect(() => {
    if (!token) return;
    const fetchSummary = async () => {
      try {
        const response = await accountDeletionService.getUserSummary(token);
        setSummary(response.data);
      } catch (err) {
        console.error("Error al obtener resumen de cuenta", err);
      } finally {
        setIsLoadingSummary(false);
      }
    };
    fetchSummary();
  }, [token]);

  // 4. Efecto para redirigir cuando el proceso terminó con éxito
  useEffect(() => {
    if (step === 'CLOSED') {
      router.push('/es/auth/perfil/eliminar-cuenta/cuenta-cerrada');
    }
  }, [step, router]);

  const handleContinue = async () => {
    const reason = sessionStorage.getItem('deleteAccountReason') || 'other';
    const comments = sessionStorage.getItem('deleteAccountComments') || undefined;

    await handleRequestCode(reason, comments);
  };

  const closureSummary = summary ? [
    { count: summary.totalCompletedTransactions, label: "Cantidad de solicitudes realizadas" },
    { count: summary.totalRewardsQuantity, label: "Cantidad de recompensa obtenidas en SwaplyAr" },
    { count: summary.activeTransactionsCount, label: "Órdenes o solicitudes en curso" }
  ] : [
    { count: 0, label: "Cargando solicitudes..." },
    { count: 0, label: "Cargando recompensas..." },
    { count: 0, label: "Cargando órdenes..." }
  ];

  return (
    <>
      <div className="w-full max-w-[358px] md:max-w-[1000px] animate-fade-in bg-transparent relative z-10 mt-6 md:mt-[47px] px-4 md:pl-5 mx-auto md:mx-0">
        
        {/* Header */}
        <div className="relative mb-6 md:mb-10 flex items-start md:items-center justify-start">
          <ButtonBack 
            onClick={() => router.back()} 
            isDark={isDark}
            className="!absolute left-0 top-1 md:top-auto -ml-2" 
          />
          <h1 className="text-left pl-10 md:pl-16 text-2xl md:text-[40px] font-medium leading-[1.2] font-titleFont text-lightText dark:text-custom-whiteD">
            Tu cuenta está lista para el cierre
          </h1>
        </div>

        {/* Tarjeta de Resumen con datos Reales */}
        <div className={`w-full mb-8 md:mb-10 rounded-[16px] bg-custom-whiteD-500 dark:bg-custom-grayD-800 
                        px-[10px] py-[24px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] flex flex-col gap-[10px] 
                        ${isLoadingSummary ? 'animate-pulse opacity-70' : ''}`}>
          
          {closureSummary.map((item, index) => (
            <div key={index} className="flex items-start gap-3 md:gap-4 px-2 md:px-4">
              <div className="mt-1 shrink-0">
                 <Check className="h-5 w-5 md:h-6 md:w-6 text-black dark:text-white" strokeWidth={1.5} />
              </div>
              <p className="font-textFont font-light text-lg md:text-[24px] leading-tight text-lightText dark:text-custom-whiteD">
                <span className="font-normal mr-2">{item.count}</span>
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* Mensaje de Bloqueo Dinámico (Si no puede borrar la cuenta) */}
        {!isLoadingSummary && summary && !summary.canDeleteAccount ? (
          <div className="mb-8 md:mb-10 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            <p className="font-semibold">No puedes eliminar tu cuenta en este momento.</p>
            <p>{summary.deletionBlockReason}</p>
          </div>
        ) : (
          <p className="mb-8 md:mb-10 max-w-[934px] font-textFont font-light text-lg md:text-[24px] leading-[1.3] md:leading-[1.2] text-lightText dark:text-custom-whiteD">
            Tu cuenta de actividades de SwaplyAr se cerró correctamente.
            Para completar el proceso de cierre de la cuenta, completa la autenticación de seguridad.
          </p>
        )}

        {/* Botón Continuar */}
        <div className="flex justify-center md:justify-start mb-8"> 
          <ButtonCustom
            title={isLoading ? "Enviando código..." : "Continuar"}
            onClick={handleContinue}
            disabled={isLoadingSummary || isLoading || summary?.canDeleteAccount === false}
            className={`
              w-full md:w-auto min-w-[224px] !rounded-full py-3 text-lg
              transition-colors duration-200
              ${(!summary?.canDeleteAccount || isLoading) ? 'opacity-50 cursor-not-allowed bg-gray-400 dark:bg-gray-600' : 'bg-custom-blue-800 hover:bg-custom-blue-600 dark:bg-custom-whiteD dark:hover:bg-white'}
              text-white dark:text-lightText
            `}
          />
        </div>
        
        {/* Mostrar el error del endpoint /request si lo hay */}
        {error && step === 'INITIAL' && (
           <p className="text-red-500 font-medium text-center md:text-left">{error}</p>
        )}
      </div>

      {/* 6. El Modal de Verificación OTP */}
      <VerifyDeleteCodeModal
        isOpen={step === 'OTP'} 
        isLoading={isLoading}
        onConfirm={handleConfirmCode} 
        onCancel={() => window.location.reload()} 
      />
    </>
  );
}