import React from 'react';
import { Heart, Hand } from 'lucide-react';

const Header = ({ connected }) => {
  return (
    <div className="absolute top-0 left-0 right-0 p-6 z-10">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-bold text-white">Game Puzzle ANJAYYYYYYYY</h1>
        </div>
        <div className="flex items-center gap-2 bg-gray-900 bg-opacity-80 px-4 py-2 rounded-full">
          <Hand className={`${connected ? 'text-green-400' : 'text-red-400'}`} size={20} />
          <span className="text-white text-sm">
            {connected ? 'AI Connected' : 'Connecting...'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Header;