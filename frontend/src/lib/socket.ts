"use client";
import { io, Socket } from 'socket.io-client';
import { useEffect, useRef, useState, useCallback } from 'react';

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:5000';

// Lazy singleton — only connects when first requested
let socket: Socket | null = null;

const getSocket = (): Socket => {
  if (!socket) {
    socket = io(SOCKET_URL, {
      transports: ['websocket'],       // Skip polling for speed
      autoConnect: true,
      reconnection: true,
      reconnectionAttempts: 3,
      reconnectionDelay: 1000,         // Fail fast (was 2000ms)
      timeout: 3000,                   // Shorter timeout (was 5000ms)
    });
  }
  return socket;
};

// Hook — only call this in dashboard/pages that need real-time
export const useSocket = () => {
  const [isConnected, setIsConnected] = useState(false);
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    const s = getSocket();
    socketRef.current = s;

    const onConnect = () => setIsConnected(true);
    const onDisconnect = () => setIsConnected(false);

    s.on('connect', onConnect);
    s.on('disconnect', onDisconnect);
    setIsConnected(s.connected);

    return () => {
      s.off('connect', onConnect);
      s.off('disconnect', onDisconnect);
    };
  }, []);

  const joinRoom = useCallback((roomId: string) => {
    socketRef.current?.emit('join_room', roomId);
  }, []);

  const leaveRoom = useCallback((roomId: string) => {
    socketRef.current?.emit('leave_room', roomId);
  }, []);

  return { socket: socketRef.current, isConnected, joinRoom, leaveRoom };
};

// Listen for a specific event — only call in components that need it
export const useSocketEvent = <T,>(event: string, callback: (data: T) => void) => {
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    const s = getSocket();
    socketRef.current = s;
    s.on(event, callback);
    return () => { s.off(event, callback); };
  }, [event, callback]);
};
