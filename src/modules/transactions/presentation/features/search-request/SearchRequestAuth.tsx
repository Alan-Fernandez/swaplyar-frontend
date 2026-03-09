'use client';
import Image from 'next/image';
import React, { useState } from 'react';
import InputOnlyLine from '@/src/modules/shared/presentation/components/ui/InputOnlyLine/InputOnlyLine';
import { RequestSearch } from '@/src/modules/shared/domain/types/data';
import { SubmitHandler, useForm } from 'react-hook-form';

interface TransactionHistoryItem {
  status: string;
  timestamp: string;
}

interface SearchResponse {
  ok: boolean;
  status?: string;
  history?: TransactionHistoryItem[];
  message?: string;
  error?: any;
}
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import useStatusManager from '@/src/modules/shared/application/hooks/useStatusManager';
import { searchRequest } from '@/src/modules/transactions/infrastructure/actions/action.searchRecuest';
import ReactDOMServer from 'react-dom/server';
import LoadingGif from '@/src/modules/shared/presentation/feedback/LoadingGif/LoadingGif';
import ButtonBack from '@/src/modules/shared/presentation/components/ui/ButtonBack';
import { Button } from '@/src/modules/shared/presentation/components/ui/Button';
import { useSession } from 'next-auth/react';
import {
  searchRequestMovile,
  searchRequestWeb,
} from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
//importamos alert para mostrar los errores.
import Swal from 'sweetalert2';
import BottomBorderInput from '@/src/modules/shared/presentation/components/ui/Input/BottomBorderInput';
import {
  Cancelada,
  DineroEnCamino,
  Discrepancia,
  Enviada,
  Finalizada,
  Modificada,
  Reembolso,
  Revision,
} from './components/icons';
import { showStatusAlert } from './components/swalConfig';

const SearchRequestAuth = () => {
  const { data: session } = useSession();
  const fullName = session?.user?.fullName || '';
  const [firstName, lastName] = fullName.split(' ');
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
  } = useForm<RequestSearch>({
    mode: 'onChange',
  });
  const [loading, setLoading] = useState(false);
  const { isDark } = useDarkTheme();
  const { statuses, addStatus } = useStatusManager();

  const predefinedStatuses: { [key: string]: string } = {
    1: 'Activo',
    2: 'Inactivo',
    3: 'Pendiente',
    4: 'Suspendido',
  };

  const [currentIndex, setCurrentIndex] = useState(1);

  const handleAddNextStatus = () => {
    const nextStatus = predefinedStatuses[currentIndex];
    if (nextStatus) {
      addStatus(nextStatus);
      setCurrentIndex((prev) => prev + 1);
    } else {
      console.log('No hay más estados para agregar.');
    }
  };

  const handleSearchRequest = (statusObject: Record<string, any>) => {
    const statusMessages = {
      pending: { text: 'Pago en Revisión', icon: ReactDOMServer.renderToString(<Revision />) },
      in_transit: { text: 'Solicitud Enviada', icon: ReactDOMServer.renderToString(<Enviada />) },
      review_payment: { text: 'Dinero en Camino', icon: ReactDOMServer.renderToString(<DineroEnCamino />) },
      completed: { text: 'Solicitud Finalizada con Éxito', icon: ReactDOMServer.renderToString(<Finalizada />) },
      discrepancy: { text: 'Discrepancia en la Solicitud', icon: ReactDOMServer.renderToString(<Discrepancia />) },
      canceled: { text: 'Solicitud Cancelada', icon: ReactDOMServer.renderToString(<Cancelada />) },
      modified: { text: 'Solicitud Modificada', icon: ReactDOMServer.renderToString(<Modificada />) },
      refunded: { text: 'Dinero Reembolsado con Éxito', icon: ReactDOMServer.renderToString(<Reembolso />) },
      rejected: { text: 'Solicitud Rechazada', icon: ReactDOMServer.renderToString(<Cancelada />) },
      approved: { text: 'Solicitud Aprobada', icon: ReactDOMServer.renderToString(<Enviada />) },
      refundInTransit: { text: 'Reembolso en Proceso', icon: ReactDOMServer.renderToString(<DineroEnCamino />) },
    };

    const uniqueStatuses = Array.from(new Set(Object.keys(statusObject)));
    const messages = uniqueStatuses
      .map((status) => {
        const statusInfo = statusMessages[status as keyof typeof statusMessages];

        if (!statusInfo) {
          console.warn(`Estado no reconocido: ${status}`);
          return null;
        }

        return {
          text: statusInfo.text,
          icon: statusInfo.icon,
        };
      })
      .filter((message): message is { text: string; icon: string } => message !== null);

    showStatusAlert(messages, isDark);
  };

  const onSubmit: SubmitHandler<RequestSearch> = async (data) => {
    setLoading(true);
    handleAddNextStatus();
    try {
      const response = (await searchRequest(data.transactionId, lastName)) as SearchResponse;

      if (!response.ok) {
        Swal.fire({
          title: 'Error',
          text: response.message || 'Hubo un problema al obtener el estado de la transacción. Intente nuevamente.',
          icon: 'error',
          confirmButtonText: 'OK',
          background: isDark ? '#1e1e1e' : '#fff',
          color: isDark ? '#ebe7e0' : '#012A8E',
          confirmButtonColor: isDark ? '#ebe7e0' : '#012A8E',
        });
        throw new Error(response.message || 'Hubo un problema al obtener el estado de la transacción');
      }

      // Crear un objeto de estado basado en la respuesta
      const statusObj = response.history?.reduce(
        (acc, item) => {
          acc[item.status] = item.timestamp;
          return acc;
        },
        {} as Record<string, string>,
      ) || { [response.status || 'pending']: new Date().toISOString() };

      handleSearchRequest(statusObj);

      reset({ transactionId: '', lastNameRequest: '' });
    } catch (error) {
      if (error instanceof Error) {
        console.error('Error!', error.message);
      } else {
        console.error('An unexpected error occurred', error);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto flex w-full max-w-screen-lg flex-col px-4 py-8 md:gap-4 md:px-8 lg2:px-4">
      <div className="flex flex-col items-center justify-center">
        <h1 className="flex h-auto w-full max-w-[505px] items-center justify-center text-center font-titleFont text-[38px] font-medium text-lightText dark:text-darkText lg2:text-[40px]">
          Consulta el estado de tu solicitud fácilmente
        </h1>

        <p className="mt-10 flex h-auto w-full max-w-[505px] items-center justify-center text-center font-textFont font-light text-custom-grayD-1000 dark:text-custom-grayD-100 lg2:max-w-[592px]">
          Ingresa el Número de Solicitud y el Apellido tal como figura en el correo electrónico enviado para verificar
          el estado actual de tu solicitud de manera rápida y precisa.
        </p>

        <p className="mt-10 flex h-auto w-full max-w-[515px] items-center justify-center text-left font-textFont text-[21px] font-light text-custom-grayD-1000 dark:text-custom-grayD-100 md:text-center lg2:max-w-full">
          Introduce los datos exactamente como aparecen en el correo electrónico enviado.
        </p>
      </div>
      <section className="relative mt-10 flex min-h-[500px] flex-col items-center justify-center">
        <Image
          className="drop-shadow-light dark:drop-shadow-darkmode absolute left-0 hidden w-[588px] lg2:block"
          src={searchRequestWeb}
          alt="SwaplyAr Search Request™"
          width={700}
          height={700}
        />
        <div className="flex w-full max-w-[506px] flex-col items-center border-b border-buttonsLigth dark:border-darkText lg2:hidden">
          <Image
            className="drop-shadow-light dark:drop-shadow-darkmode h-[200px] w-[200px]"
            src={searchRequestMovile}
            alt="SwaplyAr Search Request Mobile™"
            width={300}
            height={300}
          />
        </div>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-10 flex w-full max-w-[466px] flex-col items-center gap-4 lg2:self-end"
        >
          <BottomBorderInput
            label="Número de Solicitud"
            name="transactionId"
            register={register}
            validation={{ required: 'El Número de Solicitud es Obligatorio' }}
            error={errors.transactionId?.message}
          />
          <div className="mb-10 mt-6 flex w-full flex-col items-center justify-center gap-1 text-center lg:mb-0 lg:justify-end">
            <div className="flex w-full flex-row items-center justify-between gap-4 md:mt-4">
              <ButtonBack route="/es/auth/centro-de-ayuda" isDark={isDark} className="!mx-0" />
              <Button
                type="submit"
                variant="action"
                size="responsive"
                loading={loading}
                disabled={!isValid || loading}
                className="w-full rounded-full md:w-[320px] lg:max-w-[320px]"
              >
                Buscar Solicitud
              </Button>
            </div>
          </div>
        </form>
      </section>
    </section>
  );
};

export default SearchRequestAuth;
