import { io, Socket } from 'socket.io-client';

let sharedSocket: Socket | null = null;
let sharedSocketUrl: string | null = null;
let socketConsumers = 0;

export const acquireRealtimeSocket = (url: string): Socket => {
  if (sharedSocket && sharedSocketUrl !== url) {
    sharedSocket.disconnect();
    sharedSocket = null;
    sharedSocketUrl = null;
    socketConsumers = 0;
  }

  if (!sharedSocket) {
    sharedSocket = io(url, {
      transports: ['websocket'],
    });
    sharedSocketUrl = url;
  }

  socketConsumers += 1;
  return sharedSocket;
};

export const releaseRealtimeSocket = (): void => {
  if (socketConsumers > 0) {
    socketConsumers -= 1;
  }

  if (socketConsumers === 0 && sharedSocket) {
    sharedSocket.disconnect();
    sharedSocket = null;
    sharedSocketUrl = null;
  }
};

export const getRealtimeSocketConsumerCount = (): number => socketConsumers;

export const resetRealtimeSocketForTests = (): void => {
  socketConsumers = 0;

  if (sharedSocket) {
    sharedSocket.disconnect();
  }

  sharedSocket = null;
  sharedSocketUrl = null;
};
