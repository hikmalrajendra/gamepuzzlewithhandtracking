import React from 'react';

const PuzzlePlaceholder = ({ piece, isNext }) => {
  return (
    <div
      className={`absolute transition-all duration-300 ${isNext ? 'animate-pulse-slow' : ''}`}
      style={{
        left: `${piece.targetPos.x}px`,
        top: `${piece.targetPos.y}px`,
        width: `${piece.width}px`,
        height: `${piece.height}px`,
        pointerEvents: 'none',
        zIndex: 5
      }}
    >
      {/* Magnetic detection area (invisible) */}
      {isNext && (
        <div 
          className="absolute"
          style={{
            left: '-15px',
            top: '-15px',
            right: '-15px',
            bottom: '-15px',
            border: '2px dashed rgba(34, 197, 94, 0.3)',
            borderRadius: '8px'
          }}
        />
      )}

      {/* Main placeholder box */}
      <div 
        className={`w-full h-full border-4 border-dashed rounded-lg relative ${
          isNext 
            ? 'border-green-500 border-opacity-70 bg-green-900 bg-opacity-20' 
            : 'border-pink-500 border-opacity-40 bg-pink-900 bg-opacity-10'
        }`}
        style={{
          clipPath: piece.clipPath,
          backdropFilter: 'blur(2px)',
          boxShadow: isNext ? '0 0 40px rgba(34, 197, 94, 0.4)' : 'none'
        }}
      >
        {/* Number indicator */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className={`backdrop-blur-sm rounded-full w-16 h-16 flex items-center justify-center border-2 ${
            isNext 
              ? 'bg-green-500 bg-opacity-40 border-green-400 border-opacity-70' 
              : 'bg-pink-500 bg-opacity-30 border-pink-400 border-opacity-50'
          }`}>
            <span className={`text-3xl font-bold ${isNext ? 'text-white' : 'text-white opacity-70'}`}>
              {piece.order}
            </span>
          </div>
        </div>
        
        {/* Next piece indicator */}
        {isNext && (
          <>
            <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap animate-bounce shadow-lg z-10">
               Arahno Rene gok!
            </div>
            <div className="absolute inset-0 border-4 border-green-400 rounded" 
                 style={{ 
                   animation: 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                   boxShadow: '0 0 30px rgba(34, 197, 94, 0.5)'
                 }} />
          </>
        )}
        
        {/* Corner indicators */}
        <div className={`absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full border-2 ${
          isNext ? 'bg-green-500 border-green-300' : 'bg-pink-500 border-pink-300'
        }`}></div>
        <div className={`absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full border-2 ${
          isNext ? 'bg-green-500 border-green-300' : 'bg-pink-500 border-pink-300'
        }`}></div>
        <div className={`absolute -bottom-1.5 -left-1.5 w-5 h-5 rounded-full border-2 ${
          isNext ? 'bg-green-500 border-green-300' : 'bg-pink-500 border-pink-300'
        }`}></div>
        <div className={`absolute -bottom-1.5 -right-1.5 w-5 h-5 rounded-full border-2 ${
          isNext ? 'bg-green-500 border-green-300' : 'bg-pink-500 border-pink-300'
        }`}></div>
        
        {/* Grid position label */}
        <div className="absolute -bottom-8 left-0 right-0 text-center">
          <span className={`text-xs font-mono ${isNext ? 'text-green-400 font-bold' : 'text-pink-400 opacity-50'}`}>
            Row {piece.row + 1}, Col {piece.col + 1}
          </span>
        </div>
      </div>
      
      {/* Glow effect */}
      {isNext && (
        <div 
          className="absolute inset-0 bg-green-400 opacity-10 rounded-lg"
          style={{
            clipPath: piece.clipPath,
            animation: 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite'
          }}
        ></div>
      )}
    </div>
  );
};

export default PuzzlePlaceholder;