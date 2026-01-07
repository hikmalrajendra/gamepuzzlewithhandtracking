import React from 'react';

const Instructions = ({ isComplete, totalPieces, snappedPieces }) => {
  const progress = (snappedPieces / totalPieces) * 100;
  
  return (
    <div className="absolute bottom-6 left-0 right-0 z-10">
      <div className="max-w-md mx-auto bg-gray-900 bg-opacity-80 backdrop-blur-sm rounded-2xl p-6 text-center">
        <p className="text-white text-lg mb-2">
          {isComplete ? ' Puzzle Selesai!' : ' Gerakno Tanganmu Nggo Mindah Puzzle e'}
        </p>
        <p className="text-gray-400 text-sm mb-3">
          {isComplete 
            ? 'Awakmu sangar wes ngebarne puzzle e!' 
            : 'Gereten Puzzle e gae tanganmu gok'}
        </p>
        
        {/* Progress bar */}
        {!isComplete && (
          <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-pink-500 to-pink-600 h-full transition-all duration-500 ease-out flex items-center justify-center"
              style={{ width: `${progress}%` }}
            >
              {progress > 15 && (
                <span className="text-white text-xs font-bold">
                  {snappedPieces}/{totalPieces}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Instructions;