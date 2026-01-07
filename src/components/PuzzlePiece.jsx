import React, { useState, useEffect, useRef } from 'react';

const PuzzlePiece = ({ piece, onDrag, handPosition, isActive }) => {
  const [position, setPosition] = useState(piece.currentPos);
  const [isDragging, setIsDragging] = useState(false);
  const [isGrabbed, setIsGrabbed] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isNearTarget, setIsNearTarget] = useState(false);
  const pieceRef = useRef(null);

  // Magnetic snap thresholds
  const SNAP_THRESHOLD = 100;
  const MAGNETIC_THRESHOLD = 150;
  const MAGNETIC_STRENGTH = 0.6;

  // CRITICAL: Always sync snapped pieces to target position
  useEffect(() => {
    if (piece.snapped) {
      // Force locked position for snapped pieces
      setPosition(piece.targetPos);
      setIsDragging(false);
      setIsGrabbed(false);
      setIsNearTarget(false);
    } else if (!isDragging) {
      setPosition(piece.currentPos);
    }
  }, [piece.snapped, piece.targetPos, piece.currentPos, isDragging]);

  // Prevent any interaction with snapped pieces
  useEffect(() => {
    if (piece.snapped) {
      setIsDragging(false);
      setIsGrabbed(false);
      setIsNearTarget(false);
    }
  }, [piece.snapped]);

  // Check if hand is hovering over this piece
  useEffect(() => {
    // STOP if piece is already snapped
    if (piece.snapped || !handPosition || !pieceRef.current || !isActive) return;

    const rect = pieceRef.current.getBoundingClientRect();
    const padding = 20;
    const isHovering = 
      handPosition.x >= rect.left - padding &&
      handPosition.x <= rect.right + padding &&
      handPosition.y >= rect.top - padding &&
      handPosition.y <= rect.bottom + padding;

    if (isHovering && handPosition.gesture === 'closed' && !isGrabbed) {
      setIsGrabbed(true);
      setIsDragging(true);
      setDragOffset({
        x: handPosition.x - position.x - piece.width / 2,
        y: handPosition.y - position.y - piece.height / 2
      });
    } else if (handPosition.gesture === 'open' && isGrabbed) {
      setIsGrabbed(false);
      setIsDragging(false);
      checkSnap();
    }
  }, [handPosition, isGrabbed, position, piece.snapped, isActive]);

  // Move piece when grabbed with hand
  useEffect(() => {
    // STOP if piece is already snapped
    if (piece.snapped) return;
    
    if (isGrabbed && handPosition && isDragging && isActive) {
      let newX = handPosition.x - dragOffset.x - piece.width / 2;
      let newY = handPosition.y - dragOffset.y - piece.height / 2;
      
      const targetCenterX = piece.targetPos.x + piece.width / 2;
      const targetCenterY = piece.targetPos.y + piece.height / 2;
      const currentCenterX = newX + piece.width / 2;
      const currentCenterY = newY + piece.height / 2;
      
      const dx = targetCenterX - currentCenterX;
      const dy = targetCenterY - currentCenterY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance < MAGNETIC_THRESHOLD) {
        const proximityFactor = 1 - (distance / MAGNETIC_THRESHOLD);
        const strength = MAGNETIC_STRENGTH + (proximityFactor * 0.3);
        
        newX += dx * strength;
        newY += dy * strength;
        setIsNearTarget(true);
        
        // Auto-snap when very close
        if (distance < 40) {
          newX = piece.targetPos.x;
          newY = piece.targetPos.y;
          setTimeout(() => {
            if (isGrabbed && !piece.snapped) {
              setIsGrabbed(false);
              setIsDragging(false);
              setIsNearTarget(false);
              onDrag(piece.id, piece.targetPos, true);
            }
          }, 50);
        }
      } else {
        setIsNearTarget(false);
      }
      
      const newPos = { x: newX, y: newY };
      setPosition(newPos);
      onDrag(piece.id, newPos, false);
    }
  }, [handPosition, isGrabbed, isDragging, dragOffset, piece, isActive, onDrag]);

  // Mouse drag handlers
  const handleMouseDown = (e) => {
    if (piece.snapped || !isActive) return;
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
    setIsGrabbed(true);
    const rect = pieceRef.current.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left - piece.width / 2,
      y: e.clientY - rect.top - piece.height / 2
    });
  };

  const handleMouseMove = (e) => {
    if (piece.snapped) return; // STOP if snapped
    
    if (isDragging && isGrabbed && !handPosition && isActive) {
      e.preventDefault();
      e.stopPropagation();
      
      let newX = e.clientX - dragOffset.x - piece.width / 2;
      let newY = e.clientY - dragOffset.y - piece.height / 2;
      
      const targetCenterX = piece.targetPos.x + piece.width / 2;
      const targetCenterY = piece.targetPos.y + piece.height / 2;
      const currentCenterX = newX + piece.width / 2;
      const currentCenterY = newY + piece.height / 2;
      
      const dx = targetCenterX - currentCenterX;
      const dy = targetCenterY - currentCenterY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance < MAGNETIC_THRESHOLD) {
        const proximityFactor = 1 - (distance / MAGNETIC_THRESHOLD);
        const strength = MAGNETIC_STRENGTH + (proximityFactor * 0.3);
        
        newX += dx * strength;
        newY += dy * strength;
        setIsNearTarget(true);
        
        if (distance < 40) {
          newX = piece.targetPos.x;
          newY = piece.targetPos.y;
        }
      } else {
        setIsNearTarget(false);
      }
      
      const newPos = { x: newX, y: newY };
      setPosition(newPos);
      onDrag(piece.id, newPos, false);
    }
  };

  const handleMouseUp = (e) => {
    if (piece.snapped || !isActive) return;
    e.preventDefault();
    e.stopPropagation();
    if (!handPosition) {
      setIsDragging(false);
      setIsGrabbed(false);
      checkSnap();
    }
  };

  const checkSnap = () => {
    if (piece.snapped) return;
    
    const targetCenterX = piece.targetPos.x + piece.width / 2;
    const targetCenterY = piece.targetPos.y + piece.height / 2;
    const currentCenterX = position.x + piece.width / 2;
    const currentCenterY = position.y + piece.height / 2;
    
    const dx = targetCenterX - currentCenterX;
    const dy = targetCenterY - currentCenterY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    if (distance < SNAP_THRESHOLD) {
      setPosition(piece.targetPos);
      setIsNearTarget(false);
      onDrag(piece.id, piece.targetPos, true);
    }
  };

  useEffect(() => {
    if (isDragging && !handPosition && isActive && !piece.snapped) {
      const handleGlobalMouseMove = (e) => handleMouseMove(e);
      const handleGlobalMouseUp = (e) => handleMouseUp(e);
      
      document.addEventListener('mousemove', handleGlobalMouseMove);
      document.addEventListener('mouseup', handleGlobalMouseUp);
      
      return () => {
        document.removeEventListener('mousemove', handleGlobalMouseMove);
        document.removeEventListener('mouseup', handleGlobalMouseUp);
      };
    }
  }, [isDragging, handPosition, dragOffset, isActive, piece.snapped]);

  const isSnapped = piece.snapped;

  return (
    <div
      ref={pieceRef}
      className={`absolute ${
        isDragging && !isSnapped ? 'transition-none' : 'transition-all duration-200'
      }`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: `${piece.width}px`,
        height: `${piece.height}px`,
        cursor: isSnapped ? 'default' : !isActive ? 'not-allowed' : isDragging ? 'grabbing' : 'grab',
        transform: isDragging && !isSnapped ? 'scale(1.08)' : isNearTarget && !isSnapped ? 'scale(1.04)' : 'scale(1)',
        pointerEvents: isSnapped ? 'none' : !isActive ? 'none' : 'auto',
        zIndex: isSnapped ? 5 : isDragging ? 100 : isActive ? 30 : 20,
        opacity: !isActive && !isSnapped ? 0.4 : 1,
        willChange: isDragging && !isSnapped ? 'transform, left, top' : 'auto'
      }}
      onMouseDown={handleMouseDown}
    >
      <div
        className={`w-full h-full relative overflow-hidden ${
          isSnapped ? 'animate-pulse-once' : ''
        }`}
        style={{
          clipPath: piece.clipPath,
          borderRadius: '6px',
        }}
      >
        {/* Background Image */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${piece.imageSrc})`,
            backgroundSize: `${piece.totalWidth}px ${piece.totalHeight}px`,
            backgroundPosition: `-${piece.sourceX}px -${piece.sourceY}px`,
            backgroundRepeat: 'no-repeat',
            filter: isSnapped 
              ? 'drop-shadow(0 0 25px rgba(236, 72, 153, 0.9)) brightness(1.15)' 
              : isNearTarget
              ? 'drop-shadow(0 0 20px rgba(236, 72, 153, 0.7)) brightness(1.08)'
              : isActive && isGrabbed
              ? 'drop-shadow(0 0 18px rgba(34, 197, 94, 0.8))'
              : isActive
              ? 'drop-shadow(0 0 12px rgba(34, 197, 94, 0.5))'
              : 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.5))',
          }}
        />

        {/* Border overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            border: isSnapped 
              ? 'none'
              : isNearTarget ? '5px solid rgba(236, 72, 153, 0.8)' 
              : isActive && isGrabbed ? '4px solid rgba(34, 197, 94, 0.7)' 
              : isActive ? '3px solid rgba(34, 197, 94, 0.5)'
              : 'none',
            borderRadius: '6px',
            boxShadow: isActive && !isSnapped ? '0 0 25px rgba(34, 197, 94, 0.4)' : 'none',
            transition: 'all 0.2s ease-out'
          }}
        />

        {/* Snap effect */}
        {isSnapped && (
          <>
            <div className="absolute inset-0 bg-green-500 opacity-20 rounded pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-5xl pointer-events-none font-bold drop-shadow-lg">
              ✓
            </div>
          </>
        )}
        
        {/* Near target indicator */}
        {isNearTarget && !isSnapped && (
          <>
            <div className="absolute inset-0 border-4 border-pink-400 rounded pointer-events-none" 
                 style={{ 
                   animation: 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                   boxShadow: '0 0 30px rgba(236, 72, 153, 0.6)'
                 }} />
            <div className="absolute inset-0 bg-pink-400 opacity-25 rounded pointer-events-none" />
            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap animate-bounce pointer-events-none z-50">
              Release to Snap! 
            </div>
          </>
        )}
        
        {/* Active piece indicator */}
        {isActive && !isSnapped && !isDragging && !isNearTarget && (
          <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap animate-bounce pointer-events-none shadow-lg z-50">
            ← Move This! #{piece.order}
          </div>
        )}
        
        {/* Grabbed indicator */}
        {isActive && isGrabbed && !isSnapped && !isNearTarget && (
          <div className="absolute inset-0 border-4 border-green-500 rounded pointer-events-none" 
               style={{ 
                 animation: 'pulse 0.8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                 boxShadow: '0 0 20px rgba(34, 197, 94, 0.6)'
               }} />
        )}
      </div>
    </div>
  );
};

export default PuzzlePiece;