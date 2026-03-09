'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Card, CardContent } from '@/src/modules/shared/presentation/components/ui/Card';
import type { TransactionData } from '@/src/modules/transactions/application/stores/transaction';
import { isCompleted, formatDate, formatTime, getEstadoEspanol } from '../../../application/utils/helpers';
import ExpandedTransactionDetails from './ExpandedTransactionDetails';
import TransactionBadge from '../badges/TransactionBadge';

interface TransactionCardProps {
  transaction: TransactionData;
  index: number;
}

export function TransactionCard({ transaction, index }: TransactionCardProps) {
  const [expanded, setExpanded] = useState(false);
  const toggleExpand = () => setExpanded(!expanded);

  const completada = isCompleted(transaction.finalStatus);
  const fecha = formatDate(transaction.createdAt);
  const horario = formatTime(transaction.createdAt);

  // Obtener el nombre del destinatario según la información disponible
  // Prioridad: email > documento > cuenta
  const nombreDestinatario =
    transaction.receiverAccount.paymentMethod.email ||
    transaction.receiverAccount.paymentMethod.documento ||
    transaction.receiverAccount.paymentMethod.cuenta ||
    'Sin información';
  const nombreSolicitante = `${transaction.senderAccount.firstName} ${transaction.senderAccount.lastName}`;

  const montoEnviado = `${transaction.amount.amountSent} ${transaction.amount.currencySent}`;
  const montoRecibido = `${transaction.amount.amountReceived} ${transaction.amount.currencyReceived}`;

  const capitalizar = (texto: string) => texto.charAt(0).toUpperCase() + texto.slice(1);

  return (
    <Card
      className="relative w-full max-w-[1000px] cursor-pointer overflow-hidden rounded-xl border-0 bg-custom-whiteD-500 shadow-md transition-shadow dark:bg-custom-grayD-800"
      onClick={toggleExpand}
      role="row"
      aria-label={`Transacción de ${montoEnviado} a ${nombreDestinatario}, estado ${transaction.finalStatus}`}
    >
      <CardContent className="p-2.5" role="cell">
        <div className="relative font-textFont">
          <div className="flex justify-between">
            <div className="text-sm text-custom-grayD-700 dark:text-white font-textFont">{fecha}</div>
            <div className="flex justify-end">
              <button className="text-custom-blue transition-all dark:text-[#EBE7E0]">
                {expanded ? (
                  <ChevronUp className="size-5 hover:text-[#2a68fe] dark:hover:text-[#323232]" />
                ) : (
                  <ChevronDown className="size-5 hover:text-[#2a68fe] dark:hover:text-[#323232]" />
                )}
              </button>
            </div>
          </div>
          <div className="flex items-start justify-between">
            <div className="flex-1 text-start">
              <div className="flex flex-col sm:flex-row sm:gap-2">
                <h3 className="text-lightBlue h-6 font-textFont text-base font-normal leading-tight dark:text-white md:text-2xl">
                  N° de Solicitud #{transaction.id}
                </h3>
              </div>
            </div>

            <TransactionBadge status={transaction.finalStatus} />
          </div>

          <div className={`grid grid-cols-2 px-4 pb-3 pt-7 text-sm md:text-base font-textFont ${expanded ? 'hidden' : 'block'}`}>
            <div className="text-custom-grayD-800 dark:text-white">Estado de la Solicitud</div>
            <div className={`text-right text-custom-grayD-800 dark:text-white`}>
              {capitalizar(getEstadoEspanol(transaction.finalStatus))}
            </div>
            <div className="text-custom-grayD-800 dark:text-white">Destinatario</div>
            <div className="text-right text-custom-grayD-800 dark:text-white">{nombreDestinatario}</div>

            <div className="text-custom-grayD-800 dark:text-white">Monto Enviado</div>
            <div className="text-right text-custom-grayD-800 dark:text-white" aria-label={`Monto enviado: ${montoEnviado}`}>{montoEnviado}</div>
          </div>

          <div onClick={(e) => e.stopPropagation()}>
            {expanded && (
              <ExpandedTransactionDetails
                transaction={transaction}
                completada={completada}
                fecha={fecha}
                horario={horario}
                // nombreDestinatario={nombreDestinatario}
                nombreSolicitante={nombreSolicitante}
                montoEnviado={montoEnviado}
                montoRecibido={montoRecibido}
                colorClase={''}
              />
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
