'use client';
import { useEffect, useRef, useCallback } from 'react';
import { io, Socket } from 'socket.io-client';

const WS_URL = process.env.NEXT_PUBLIC_WS_URL ?? 'http://localhost:4000';

/**
 * Connects to the Eagle Eye Socket.io server and calls `onUpdate`
 * whenever a `result:update` event is received.
 */
export function useResultsSocket(onUpdate: (data?: any) => void) {
  const socketRef = useRef<Socket | null>(null);
  const onUpdateRef = useRef(onUpdate);
  onUpdateRef.current = onUpdate;

  useEffect(() => {
    const socket = io(WS_URL, {
      transports: ['websocket', 'polling'],
      reconnectionAttempts: 10,
      reconnectionDelay: 2000,
    });

    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('[EagleEye] WS connected:', socket.id);
    });

    socket.on('result:update', (data) => {
      onUpdateRef.current(data);
    });

    socket.on('disconnect', () => {
      console.log('[EagleEye] WS disconnected');
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return socketRef;
}
