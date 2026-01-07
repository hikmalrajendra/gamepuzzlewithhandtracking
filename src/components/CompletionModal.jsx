import React, { useEffect, useState } from 'react';
import { Heart, X, RefreshCw } from 'lucide-react';

const CompletionModal = ({ isOpen, onClose, onRestart, completedImage, pieces }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => setShow(true), 100);
    } else {
      setShow(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className={`absolute inset-0 bg-black transition-opacity duration-500 ${
          show ? 'opacity-80' : 'opacity-0'
        }`}
        onClick={onClose}
      />
      
      {/* Modal */}
      <div 
        className={`relative bg-gradient-to-br from-gray-900 to-black border-4 border-pink-500 rounded-3xl shadow-2xl 
  max-w-xl w-full max-h-[90vh] overflow-y-auto
  transform transition-all duration-500 ${
    show ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
  }`}
        style={{
          boxShadow: '0 0 60px rgba(236, 72, 153, 0.6), inset 0 0 30px rgba(236, 72, 153, 0.1)'
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute -top-4 -right-4 bg-pink-500 hover:bg-pink-600 text-white rounded-full p-3 transition-all duration-300 hover:scale-110 shadow-lg z-10"
          style={{
            boxShadow: '0 0 20px rgba(236, 72, 153, 0.8)'
          }}
        >
          <X size={24} />
        </button>

        {/* Confetti effect */}
        <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: '-10px',
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            >
              <Heart 
                size={12 + Math.random() * 8} 
                className="text-pink-500" 
                fill="currentColor"
              />
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="relative p-8">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-pink-500 rounded-full mb-4 animate-bounce">
              <Heart size={40} className="text-white" fill="currentColor" />
            </div>
            <h2 className="text-4xl font-bold text-white mb-2 animate-pulse">
                Puzzle Selesai GOKKKK! 
            </h2>
            <p className="text-gray-300 text-lg">
              Sangar awakmu cakkkkk
            </p>
          </div>

          {/* Completed Image */}
          <div className="relative mb-6 group">
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300 animate-pulse" />
            <div className="relative bg-black rounded-2xl p-4 border-2 border-pink-500 overflow-hidden">
              {/* Render completed puzzle as a grid */}
              <div 
                className="relative mx-auto"
                style={{
                  width: `${pieces[0]?.totalWidth || 360}px`,
                  height: `${pieces[0]?.totalHeight || 360}px`,
                }}
              >
                {pieces.map(piece => (
                  <div
                    key={piece.id}
                    className="absolute"
                    style={{
                      left: `${piece.sourceX}px`,
                      top: `${piece.sourceY}px`,
                      width: `${piece.width}px`,
                      height: `${piece.height}px`,
                    }}
                  >
                    <div
                      className="w-full h-full"
                      style={{
                        backgroundImage: `url(${piece.imageSrc})`,
                        backgroundSize: `${piece.totalWidth}px ${piece.totalHeight}px`,
                        backgroundPosition: `-${piece.sourceX}px -${piece.sourceY}px`,
                        backgroundRepeat: 'no-repeat',
                        clipPath: piece.clipPath,
                        borderRadius: '4px',
                      }}
                    />
                  </div>
                ))}
              </div>
              
              {/* Sparkle overlay */}
              <div className="absolute inset-0 pointer-events-none">
                {[...Array(10)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-2 h-2 bg-white rounded-full animate-sparkle"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 2}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-gray-800 bg-opacity-50 rounded-xl p-4 text-center border border-pink-500 border-opacity-30">
              <div className="text-3xl font-bold text-pink-500">{pieces.length}</div>
              <div className="text-xs text-gray-400 mt-1">Pieces</div>
            </div>
            <div className="bg-gray-800 bg-opacity-50 rounded-xl p-4 text-center border border-pink-500 border-opacity-30">
              <div className="text-3xl font-bold text-green-500">100%</div>
              <div className="text-xs text-gray-400 mt-1">Complete</div>
            </div>
            <div className="bg-gray-800 bg-opacity-50 rounded-xl p-4 text-center border border-pink-500 border-opacity-30">
              <div className="text-3xl font-bold text-purple-500">✓</div>
              <div className="text-xs text-gray-400 mt-1">Success</div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-4">
            <button
              onClick={onRestart}
              className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 shadow-lg"
              style={{
                boxShadow: '0 0 20px rgba(236, 72, 153, 0.5)'
              }}
            >
              <RefreshCw size={20} />
              Play Again
            </button>
            <button
              onClick={onClose}
              className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 hover:scale-105 shadow-lg"
            >
              Close
            </button>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes confetti {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
        
        @keyframes sparkle {
          0%, 100% {
            opacity: 0;
            transform: scale(0);
          }
          50% {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .animate-confetti {
          animation: confetti linear infinite;
        }
        
        .animate-sparkle {
          animation: sparkle 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default CompletionModal;