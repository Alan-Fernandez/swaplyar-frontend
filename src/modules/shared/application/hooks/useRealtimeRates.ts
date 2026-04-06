// hooks/useRealtimeRates.ts
import { useCallback, useEffect, useRef, useState } from 'react';
import { Socket } from 'socket.io-client';
import { acquireRealtimeSocket, releaseRealtimeSocket } from './realtimeSocket';

interface RateUpdate {
  from: string;
  to: string;
  rate: number;
}

interface ConversionRequest {
  from: string;
  to: string;
  amount: number;
  fromPlatformId: string;
  toPlatformId: string;
}

export const useRealtimeRates = () => {
  const [rateUpdate, setRateUpdate] = useState<RateUpdate | null>(null);
  const [conversionResult, setConversionResult] = useState<any>(null);
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    const wsUrl = process.env.NEXT_PUBLIC_WS_URL;
    if (!wsUrl) {
      console.warn('⚠️ NEXT_PUBLIC_WS_URL no está definido');
      return;
    }

    const socket = acquireRealtimeSocket(wsUrl);
    socketRef.current = socket;

    const handleConnect = () => {
      console.log('🟢 Conectado al WebSocket (Conversions):', socket.id);
    };

    const handleDisconnect = (reason: string) => {
      console.log(`🔴 Desconectado del WebSocket (Conversions): ${reason}`);
    };

    const handleConnectError = (err: Error) => {
      console.error('❌ Error de conexión:', err.message);
    };

    const handleRateUpdate = (data: RateUpdate) => {
      console.log('💱 Nueva tasa recibida (rate-update):', data);
      setRateUpdate(data);
    };

    const handleCalculationResult = (data: unknown) => {
      console.log('🧮 Resultado recibido del servidor:', data);
      setConversionResult(data);
    };

    const handleCalculationError = (err: unknown) => {
      console.error('❌ Error recibido:', err);
    };

    const handleCommissionUpdate = (data: unknown) => {
      console.log('🏦 Nueva comisión recibida (commission-update):', data);
    };

    socket.on('connect', handleConnect);
    socket.on('disconnect', handleDisconnect);
    socket.on('connect_error', handleConnectError);
    socket.on('rate-update', handleRateUpdate);
    socket.on('calculationResult', handleCalculationResult);
    socket.on('calculationError', handleCalculationError);
    socket.on('commission-update', handleCommissionUpdate);

    return () => {
      socket.off('connect', handleConnect);
      socket.off('disconnect', handleDisconnect);
      socket.off('connect_error', handleConnectError);
      socket.off('rate-update', handleRateUpdate);
      socket.off('calculationResult', handleCalculationResult);
      socket.off('calculationError', handleCalculationError);
      socket.off('commission-update', handleCommissionUpdate);

      if (socketRef.current === socket) {
        socketRef.current = null;
      }

      releaseRealtimeSocket();
    };
  }, []);

  // 👉 Función para emitir un cálculo manual
  const sendCalculation = useCallback((payload: ConversionRequest) => {
    if (socketRef.current?.connected) {
      console.log('🚀 Enviando cálculo al servidor...', payload);
      socketRef.current.emit('calculateTotal', payload);
    } else {
      console.warn('⚠️ No conectado al WebSocket todavía');
    }
  }, []);

  // 👉 Función para esperar hasta que el socket esté conectado
  const waitForConnection = useCallback(() => {
    return new Promise<void>((resolve) => {
      const socket = socketRef.current;
      if (!socket || socket.connected) {
        resolve();
      } else {
        socket?.once('connect', () => resolve());
      }
    });
  }, []);

  return { rateUpdate, sendCalculation, conversionResult, waitForConnection };
};
