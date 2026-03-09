'use client';

import React from 'react';
import Image from 'next/image';
import type { ModalProps } from '../modals/ModalVerify';
import { ButtonCustom } from '@/src/modules/shared/presentation/components/ui/ButtonCustom';
import AlertIcon from '@/src/modules/shared/presentation/components/icons/AlertIcon/AlertIcon';
import { plusRewardsCard } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';

const CardYellow: React.FC<ModalProps> = ({ showVerify, setShowVerify, verifiedStatus, memberCode }) => {
  const isPending = verifiedStatus.toUpperCase() === 'PENDIENTE';

  return (
    <div className="relative h-[200px] w-[340px] overflow-hidden rounded-[11px] font-textFont text-black">
      {/* Fondos decorativos */}
      <div
        className="absolute -top-[225px] -z-10 h-[700px] w-[540px] rotate-[80deg] rounded-[240px]"
        style={{ background: 'linear-gradient(19deg, #FFEA04 0%, #C3B036 60%, #DF0 100%)', opacity: '0.6' }}
      ></div>

      <div
        className="absolute right-[70px] top-[42px] -z-10 h-[700px] w-[540px] rotate-[48deg] rounded-[240px]"
        style={{ background: 'linear-gradient(19deg, #FFEA04 0%, #C3B036 60%, #D4DC28 100%)', opacity: '0.6' }}
      ></div>

      <div
        className="absolute right-[76px] top-[43px] -z-0 h-[700px] w-[540px] rotate-[60deg] rounded-[240px]"
        style={{ background: 'linear-gradient(19deg, #FFEA04 0%, #C3B036 60%, #D4DC28 100%)', opacity: '0.6' }}
      ></div>

      {/* Logo */}
      <div className="absolute left-[14px] top-[8px]">
        <Image
          src={plusRewardsCard}
          alt="Insignia de Nivel Plus Rewards: Verificación Pendiente"
          width={173}
          height={83}
          className="h-[83px] w-[173px] object-contain"
        />
      </div>

      {/* Código de miembro */}
      <div className="absolute right-[14px] top-[20px] text-right">
        <p className="text-[13px] font-light">Tu Código de Miembro:</p>
        <p className="text-[15px] font-semibold">{memberCode}</p>
      </div>

      {/* Mensaje alerta */}
      <div className="absolute left-1/2 top-[106px] flex h-[35px] w-[233px] -translate-x-1/2 items-center justify-center gap-[5px] text-center text-[#CE1818]">
        <AlertIcon />
        <div className="w-full">
          {isPending ? (
            <>
              <p className="text-[12px] font-semibold">EN PROCESO DE REVISIÓN</p>
              <p className="text-[10px]">Estamos revisando la información enviada</p>
            </>
          ) : (
            <>
              <p className="text-[12px] font-semibold">TU CUENTA NO ESTÁ VERIFICADA</p>
              <p className="text-[10px]">Necesitas cargar la documentación para la verificación</p>
            </>
          )}
        </div>
      </div>

      {/* Botón */}
      <div className="absolute left-1/2 top-[150px] -translate-x-1/2">
        <ButtonCustom
          setShowVerify={setShowVerify}
          verifiedStatus={verifiedStatus.toUpperCase()}
          className="flex h-[38px] w-[145px] items-center justify-center rounded-[50px] font-titleFont text-[14px] font-semibold text-white"
          title="Verificar ahora"
          onClick={() => setShowVerify(true)}
          disabled={isPending}
        />
      </div>
    </div>
  );
};

export default CardYellow;
