/**
 * Advanced WebSocket Hook for Heart Puzzle AI
 * Handles real-time communication with Python backend
 */

import { useState, useEffect, useRef, useCallback } from 'react';

export const useWebSocket = (url = 'ws://localhost:8765') => {
  const [handPosition, setHandPosition] = useState(null);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState(null);
  const [latency, setLatency] = useState(0);
  
  const ws = useRef(null);
  const reconnectTimeoutRef = useRef(null);
  const pingIntervalRef = useRef(null);
  const lastPingTime = useRef(Date.now());

  const connect = useCallback(() => {
    try {
      ws.current = new WebSocket(url);
      
      ws.current.onopen = () => {
        console.log('✅ Connected to AI server');
        setConnected(true);
        setError(null);
        
        // Start ping interval for latency measurement
        pingIntervalRef.current = setInterval(() => {
          if (ws.current?.readyState === WebSocket.OPEN) {
            lastPingTime.current = Date.now();
            ws.current.send(JSON.stringify({ type: 'ping' }));
          }
        }, 1000);
      };

      ws.current.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data);
          
          if (message.type === 'hand_position') {
            setHandPosition({
              x: message.data.x,
              y: message.data.y,
              gesture: message.data.gesture,
              confidence: message.data.confidence,
              timestamp: Date.now()
            });
          } else if (message.type === 'pong') {
            const currentLatency = Date.now() - lastPingTime.current;
            setLatency(currentLatency);
          }
        } catch (err) {
          console.error('Error parsing message:', err);
        }
      };

      ws.current.onerror = (err) => {
        console.error('❌ WebSocket error:', err);
        setError('Connection error');
      };

      ws.current.onclose = () => {
        console.log('🔌 Disconnected from AI server');
        setConnected(false);
        
        // Clear intervals
        if (pingIntervalRef.current) {
          clearInterval(pingIntervalRef.current);
        }
        
        // Attempt reconnection after 3 seconds
        reconnectTimeoutRef.current = setTimeout(() => {
          console.log('🔄 Attempting to reconnect...');
          connect();
        }, 3000);
      };
    } catch (err) {
      console.error('Failed to connect:', err);
      setError('Failed to connect to server');
    }
  }, [url]);

  useEffect(() => {
    connect();

    return () => {
      // Cleanup
      if (ws.current) {
        ws.current.close();
      }
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (pingIntervalRef.current) {
        clearInterval(pingIntervalRef.current);
      }
    };
  }, [connect]);

  const sendMessage = useCallback((message) => {
    if (ws.current?.readyState === WebSocket.OPEN) {
      ws.current.send(JSON.stringify(message));
    }
  }, []);

  return {
    handPosition,
    connected,
    error,
    latency,
    sendMessage
  };
};

export default useWebSocket;