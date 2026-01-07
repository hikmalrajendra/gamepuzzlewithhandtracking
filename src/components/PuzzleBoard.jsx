import React from 'react';
import PuzzlePiece from './PuzzlePiece';
import PuzzlePlaceholder from './PuzzlePlaceholder';

const PuzzleBoard = ({ puzzlePieces, handPosition, onDrag }) => {
  // Find next piece to move (first unsnapped piece in order)
  const nextPieceToMove = puzzlePieces.find(p => !p.snapped);
  const activePieceId = nextPieceToMove?.id;

  return (
    <div className="relative w-full h-full">
      {/* Render placeholders first (behind puzzle pieces) */}
      {puzzlePieces.map(piece => (
        !piece.snapped && <PuzzlePlaceholder key={`placeholder-${piece.id}`} piece={piece} isNext={piece.id === activePieceId} />
      ))}
      
      {/* Render puzzle pieces */}
      {puzzlePieces.map(piece => (
        <PuzzlePiece
          key={piece.id}
          piece={piece}
          onDrag={onDrag}
          handPosition={handPosition}
          isActive={piece.id === activePieceId}
        />
      ))}
      
      {/* Progress indicator */}
      {handPosition && (
        <div className="fixed top-20 right-6 bg-black bg-opacity-80 text-white p-4 rounded-lg z-50 font-mono text-xs">
          <div className="space-y-1">
            <div className="text-green-400 font-bold text-sm mb-2">Next Piece: #{activePieceId || 'Done!'}</div>
            <div>X: <span className="text-cyan-400">{Math.round(handPosition.x)}</span></div>
            <div>Y: <span className="text-cyan-400">{Math.round(handPosition.y)}</span></div>
            <div>Gesture: <span className={handPosition.gesture === 'closed' ? 'text-green-400' : 'text-yellow-400'}>
              {handPosition.gesture}
            </span></div>
            <div className={`font-bold text-lg ${handPosition.gesture === 'closed' ? 'text-green-400' : 'text-gray-400'}`}>
              {handPosition.gesture === 'closed' ? ' GRAB' : ' OPEN'}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PuzzleBoard;