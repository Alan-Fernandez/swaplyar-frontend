import RequestInfoBlock from '@/src/modules/marketing/presentation/components/RequestInfoBlock/RequestInfoBlock';
import Image from 'next/image';
import {
  PaypalToArs,
  PaypalToPyEUR,
  PaypalToPyUSD,
  PaypalToWsEUR,
  PaypalToWsUSD,
} from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import { useEffect, useState } from 'react';

export default function PaypalUSD() {
  const [payerBank, setPayerBank] = useState<string>('');

  useEffect(() => {
    const data = localStorage.getItem('selectedReceivingSystem');
    if (data) {
      const bank = JSON.parse(data);
      setPayerBank(bank.name);
    }
  }, []);
  return (
    <>
      <RequestInfoBlock
        title="Complete el formulario para procesar su transferencia bancaria."
        content={
          <>
            <p className="mb-4 text-center text-lg md:text-left">
              <ul className="space-y-2">
                <li>
                  Ingrese sus datos personales en el formulario: Nombre, Apellido, Número de WhatsApp, CBU o Alias,
                  CUIL, Correo Electrónico y Comprobante.
                </li>
                <li>
                  <span className="bg-yellow-400 px-1 text-black">
                    Luego de realizar la transferencia o el pago, por favor suba el comprobante de la misma (captura de
                    pantalla) para completar su solicitud.
                  </span>
                </li>
                <li>
                  Una vez recibido, procesaremos su transferencia. No nos hacemos responsable si envias a otro correo
                  que no sea el proporcionado por SwaplyAr
                </li>
              </ul>
            </p>
            {payerBank === 'Banco' && (
              <Image
                src={PaypalToArs}
                alt="Formulario-de-Solicitud"
                width={500}
                height={350}
                className="hidden w-full lg:block"
              />
            )}
            {payerBank === 'Payoneer EUR' && (
              <Image
                src={PaypalToPyEUR}
                alt="Formulario-de-Solicitud"
                width={500}
                height={350}
                className="hidden w-full lg:block"
              />
            )}
            {payerBank === 'Payoneer USD' && (
              <Image
                src={PaypalToPyUSD}
                alt="Formulario-de-Solicitud"
                width={500}
                height={350}
                className="hidden w-full lg:block"
              />
            )}
            {payerBank === 'Wise EUR' && (
              <Image
                src={PaypalToWsEUR}
                alt="Formulario-de-Solicitud"
                width={500}
                height={350}
                className="hidden w-full lg:block"
              />
            )}
            {payerBank === 'Wise USD' && (
              <Image
                src={PaypalToWsUSD}
                alt="Formulario-de-Solicitud"
                width={500}
                height={350}
                className="hidden w-full lg:block"
              />
            )}
          </>
        }
      />
    </>
  );
}
