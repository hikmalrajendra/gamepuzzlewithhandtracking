import React from 'react';
import { Heart } from 'lucide-react';

const CompletionEffect = ({ isComplete }) => {
  if (!isComplete) return null;

  return (
    <>
      {/* Fullscreen celebration effect */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
        {/* Large hearts bursting */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-burst"
            style={{
              left: '50%',
              top: '50%',
              animationDelay: `${i * 0.1}s`,
              transform: `rotate(${i * 18}deg)`
            }}
          >
            <Heart 
              size={30 + Math.random() * 20} 
              className="text-pink-500" 
              fill="currentColor"
              style={{
                filter: 'drop-shadow(0 0 10px rgba(236, 72, 153, 0.8))'
              }}
            />
          </div>
        ))}
      </div>

      {/* Center celebration */}
      <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-50">
        <div className="animate-bounce">
          {/* <Heart 
            className="text-pink-500" 
            size={200} 
            fill="currentColor" 
            style={{ 
              filter: 'drop-shadow(0 0 50px rgba(236, 72, 153, 1))',
              animation: 'pulse 1s ease-in-out infinite'
            }} 
          /> */}
        </div>
      </div>

      <style jsx>{`
        @keyframes burst {
          0% {
            transform: translate(-50%, -50%) rotate(0deg) translateY(0) scale(0);
            opacity: 1;
          }
          100% {
            transform: translate(-50%, -50%) rotate(360deg) translateY(-300px) scale(1);
            opacity: 0;
          }
        }
        
        .animate-burst {
          animation: burst 2s ease-out forwards;
        }
      `}</style>
    </>
  );
};

export default CompletionEffect;