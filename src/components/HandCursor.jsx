import React, { useEffect, useRef } from 'react';

const HandCursor = ({ handPosition }) => {
  const cursorRef = useRef(null);
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });
  const animationFrame = useRef(null);

  useEffect(() => {
    if (handPosition) {
      targetPos.current = {
        x: handPosition.x,
        y: handPosition.y
      };
    }
  }, [handPosition]);

  useEffect(() => {
    if (!handPosition) return;

    const smoothFollow = () => {
      // Lerp (Linear Interpolation) for smooth movement
      const smoothness = 0.25; // Lower = smoother but more lag, Higher = snappier
      
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * smoothness;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * smoothness;

      if (cursorRef.current) {
        cursorRef.current.style.left = `${currentPos.current.x}px`;
        cursorRef.current.style.top = `${currentPos.current.y}px`;
      }

      animationFrame.current = requestAnimationFrame(smoothFollow);
    };

    // Initialize current position
    if (currentPos.current.x === 0 && currentPos.current.y === 0) {
      currentPos.current = {
        x: handPosition.x,
        y: handPosition.y
      };
    }

    animationFrame.current = requestAnimationFrame(smoothFollow);

    return () => {
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
    };
  }, [handPosition]);

  if (!handPosition) return null;

  const isGrabbing = handPosition.gesture === 'closed';

  return (
    <>
      {/* Main cursor */}
      <div
        ref={cursorRef}
        className={`fixed pointer-events-none z-50 transition-all duration-100 ${
          isGrabbing ? 'scale-90' : 'scale-100'
        }`}
        style={{
          transform: 'translate(-50%, -50%)',
          willChange: 'transform, left, top'
        }}
      >
        {/* Outer ring */}
        <div 
          className={`w-12 h-12 rounded-full border-4 ${
            isGrabbing ? 'border-green-400' : 'border-pink-500'
          }`}
          style={{
            boxShadow: isGrabbing 
              ? '0 0 30px rgba(34, 197, 94, 0.8), inset 0 0 20px rgba(34, 197, 94, 0.3)' 
              : '0 0 30px rgba(236, 72, 153, 0.8), inset 0 0 20px rgba(236, 72, 153, 0.3)',
            animation: isGrabbing ? 'pulse 0.6s cubic-bezier(0.4, 0, 0.6, 1) infinite' : 'none'
          }}
        >
          {/* Inner dot */}
          <div 
            className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full ${
              isGrabbing ? 'bg-green-400' : 'bg-pink-500'
            }`}
            style={{
              boxShadow: isGrabbing 
                ? '0 0 15px rgba(34, 197, 94, 1)' 
                : '0 0 15px rgba(236, 72, 153, 1)'
            }}
          />
        </div>

        {/* Gesture label */}
        <div className={`absolute -bottom-8 left-1/2 transform -translate-x-1/2 ${
          isGrabbing ? 'bg-green-500' : 'bg-pink-500'
        } text-white px-2 py-1 rounded text-xs font-bold whitespace-nowrap shadow-lg`}>
          {isGrabbing ? ' GRAB' : ' OPEN'}
        </div>

        {/* Crosshair */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className={`absolute w-8 h-0.5 left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 ${
            isGrabbing ? 'bg-green-400' : 'bg-pink-500'
          } opacity-50`} />
          <div className={`absolute w-0.5 h-8 left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 ${
            isGrabbing ? 'bg-green-400' : 'bg-pink-500'
          } opacity-50`} />
        </div>
      </div>

      {/* Trail effect */}
      {isGrabbing && (
        <div
          className="fixed pointer-events-none z-40"
          style={{
            left: `${currentPos.current.x}px`,
            top: `${currentPos.current.y}px`,
            transform: 'translate(-50%, -50%)',
            willChange: 'transform'
          }}
        >
          <div className="w-20 h-20 rounded-full bg-green-400 opacity-20 animate-ping" 
               style={{ animationDuration: '1s' }} />
        </div>
      )}
    </>
  );
};

export default HandCursor;