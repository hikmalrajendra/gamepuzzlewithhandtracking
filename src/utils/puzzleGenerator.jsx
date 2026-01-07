
import hikmalGanteng from '../assets/maudy.jpg'; // <-- Ganti dengan nama file Anda

export const generatePuzzlePieces = () => {

  const img = hikmalGanteng;
  
  // OPSI 2: Atau tetap gunakan SVG heart (uncomment yang ini jika mau pakai SVG)
  // const img = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"%3E%3Cdefs%3E%3ClinearGradient id="grad" x1="0%25" y1="0%25" x2="100%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:rgb(236,72,153);stop-opacity:1" /%3E%3Cstop offset="100%25" style="stop-color:rgb(219,39,119);stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d="M200,50 C150,50 120,80 120,120 C120,140 130,155 145,165 L145,220 C145,260 170,290 200,300 C230,290 255,260 255,220 L255,165 C270,155 280,140 280,120 C280,80 250,50 200,50 Z" fill="url(%23grad)" /%3E%3C/svg%3E';
  
  const cols = 3;
  const rows = 3;
  const pieceWidth = 120;
  const pieceHeight = 120;
  
  const totalWidth = cols * pieceWidth;
  const totalHeight = rows * pieceHeight;
  
  const centerX = window.innerWidth / 2 - totalWidth / 2;
  const centerY = window.innerHeight / 2 - totalHeight / 2;
  
  const pieces = [];
  let id = 1;
  
  // Predefined starting positions (lebih tersebar dan tidak overlap)
  const startingPositions = [
    { x: 50, y: 50 },                                    // Top-left
    { x: window.innerWidth / 2 - pieceWidth / 2, y: 50 }, // Top-center
    { x: window.innerWidth - pieceWidth - 50, y: 50 },  // Top-right
    { x: 50, y: window.innerHeight / 2 - pieceHeight / 2 }, // Middle-left
    { x: window.innerWidth - pieceWidth - 50, y: window.innerHeight / 2 - pieceHeight / 2 }, // Middle-right
    { x: 50, y: window.innerHeight - pieceHeight - 50 }, // Bottom-left
    { x: window.innerWidth / 2 - pieceWidth / 2, y: window.innerHeight - pieceHeight - 50 }, // Bottom-center
    { x: window.innerWidth - pieceWidth - 50, y: window.innerHeight - pieceHeight - 50 }, // Bottom-right
    { x: window.innerWidth / 4, y: window.innerHeight / 4 }, // Extra position
  ];
  
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const index = row * cols + col;
      const startPos = startingPositions[index] || {
        x: Math.random() * (window.innerWidth - pieceWidth - 100) + 50,
        y: Math.random() * (window.innerHeight - pieceHeight - 100) + 50
      };
      
      pieces.push({
        id: id,
        width: pieceWidth,
        height: pieceHeight,
        sourceX: col * pieceWidth,
        sourceY: row * pieceHeight,
        targetPos: { 
          x: centerX + col * pieceWidth, 
          y: centerY + row * pieceHeight 
        },
        currentPos: startPos,
        clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
        imageSrc: img,
        totalWidth: totalWidth,
        totalHeight: totalHeight,
        snapped: false,
        row: row,
        col: col,
        order: id // Order untuk sequential hint
      });
      
      id++;
    }
  }
  
  return pieces;
};

/**
 * Generate custom puzzle pieces dengan grid system
 * @param {string} imageSrc - Source image URL
 * @param {number} rows - Number of rows
 * @param {number} cols - Number of columns
 */
export const generateCustomPuzzle = (imageSrc, rows = 3, cols = 3) => {
  const pieceWidth = 120;
  const pieceHeight = 120;
  
  const totalWidth = cols * pieceWidth;
  const totalHeight = rows * pieceHeight;
  
  const centerX = window.innerWidth / 2 - totalWidth / 2;
  const centerY = window.innerHeight / 2 - totalHeight / 2;
  
  const pieces = [];
  let id = 1;
  
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      pieces.push({
        id: id++,
        width: pieceWidth,
        height: pieceHeight,
        sourceX: col * pieceWidth,
        sourceY: row * pieceHeight,
        targetPos: { 
          x: centerX + col * pieceWidth, 
          y: centerY + row * pieceHeight 
        },
        currentPos: { 
          x: Math.random() * (window.innerWidth - 200) + 100, 
          y: Math.random() * (window.innerHeight - 200) + 100 
        },
        clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
        imageSrc: imageSrc,
        totalWidth: totalWidth,
        totalHeight: totalHeight,
        snapped: false,
        row: row,
        col: col,
        order: id
      });
    }
  }
  
  return pieces;
};