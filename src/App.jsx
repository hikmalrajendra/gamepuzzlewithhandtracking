import React, { useState, useEffect } from 'react';
import { useWebSocket } from './hooks/useWebSocket';
import { generatePuzzlePieces } from './utils/puzzleGenerator';

// Import Components
import BackgroundEffects from './components/BackgroundEffects';
import Header from './components/Header';
import Instructions from './components/Instruction';
import PuzzleBoard from './components/PuzzleBoard';
import CompletionEffect from './components/CompletionEffect';
import CompletionModal from './components/CompletionModal';
import HandCursor from './components/HandCursor';

const App = () => {
  const [puzzlePieces, setPuzzlePieces] = useState([]);
  const [selectedPiece, setSelectedPiece] = useState(null);
  const [isComplete, setIsComplete] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const { handPosition, connected } = useWebSocket();

  // Generate puzzle pieces on mount
  useEffect(() => {
    const pieces = generatePuzzlePieces();
    setPuzzlePieces(pieces);
  }, []);

  // Handle puzzle piece drag
  const handleDrag = (id, newPos, snapped = false) => {
    setPuzzlePieces(prev => {
      const updated = prev.map(piece => {
        if (piece.id === id) {
          if (snapped) {
            // LOCK to exact target position when snapped
            console.log(`LOCKING Piece ${id} to position:`, piece.targetPos);
            return { 
              ...piece, 
              currentPos: { ...piece.targetPos }, // Create new object reference
              snapped: true 
            };
          }
          // Only update position if NOT snapped
          if (!piece.snapped) {
            return { ...piece, currentPos: newPos };
          }
        }
        return piece;
      });
      
      // Check if all pieces are snapped
      const allSnapped = updated.every(p => p.snapped);
      const snappedCount = updated.filter(p => p.snapped).length;
      
      console.log(`📊 Progress: ${snappedCount}/${updated.length} pieces snapped`);
      
      if (allSnapped && !isComplete) {
        console.log('ALL PIECES LOCKED! Puzzle complete!');
        setIsComplete(true);
        setTimeout(() => setShowModal(true), 2000);
      }
      
      return updated;
    });
  };

  // Restart puzzle
  const handleRestart = () => {
    console.log('Restarting puzzle...');
    const pieces = generatePuzzlePieces();
    setPuzzlePieces(pieces);
    setIsComplete(false);
    setShowModal(false);
  };

  const snappedCount = puzzlePieces.filter(p => p.snapped).length;

  return (
    <div className="relative w-screen h-screen bg-black overflow-hidden">
      <BackgroundEffects />
      <Header connected={connected} />
      <Instructions 
        isComplete={isComplete} 
        totalPieces={puzzlePieces.length}
        snappedPieces={snappedCount}
      />
      
      <PuzzleBoard
        puzzlePieces={puzzlePieces}
        selectedPiece={selectedPiece}
        handPosition={handPosition}
        onDrag={handleDrag}
      />
      
      <CompletionEffect isComplete={isComplete} />
      <HandCursor handPosition={handPosition} />

      {/* Completion Modal */}
      <CompletionModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onRestart={handleRestart}
        pieces={puzzlePieces}
      />
    </div>
  );
};

export default App;