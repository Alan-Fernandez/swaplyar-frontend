import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  acquireRealtimeSocket,
  getRealtimeSocketConsumerCount,
  releaseRealtimeSocket,
  resetRealtimeSocketForTests,
} from './realtimeSocket';

const { ioMock } = vi.hoisted(() => ({
  ioMock: vi.fn(),
}));

vi.mock('socket.io-client', () => ({
  io: ioMock,
}));

describe('realtimeSocket', () => {
  beforeEach(() => {
    ioMock.mockReset();
    resetRealtimeSocketForTests();
  });

  it('reutiliza el mismo socket mientras haya consumidores activos', () => {
    const fakeSocket = {
      disconnect: vi.fn(),
    };
    ioMock.mockReturnValue(fakeSocket);

    const first = acquireRealtimeSocket('ws://localhost:8085');
    const second = acquireRealtimeSocket('ws://localhost:8085');

    expect(first).toBe(second);
    expect(ioMock).toHaveBeenCalledTimes(1);
    expect(getRealtimeSocketConsumerCount()).toBe(2);
  });

  it('desconecta el socket solo cuando se libera el ultimo consumidor', () => {
    const fakeSocket = {
      disconnect: vi.fn(),
    };
    ioMock.mockReturnValue(fakeSocket);

    acquireRealtimeSocket('ws://localhost:8085');
    acquireRealtimeSocket('ws://localhost:8085');

    releaseRealtimeSocket();
    expect(fakeSocket.disconnect).not.toHaveBeenCalled();
    expect(getRealtimeSocketConsumerCount()).toBe(1);

    releaseRealtimeSocket();
    expect(fakeSocket.disconnect).toHaveBeenCalledTimes(1);
    expect(getRealtimeSocketConsumerCount()).toBe(0);
  });
});
