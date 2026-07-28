import { useState } from 'react';
import { Player } from '../types';

interface PlayerSetupProps {
  onStartGame: (players: Player[]) => void;
}

const PLAYER_COLORS = [
  '#EF4444', // red
  '#3B82F6', // blue
  '#10B981', // green
  '#F59E0B', // yellow
  '#8B5CF6', // purple
  '#EC4899', // pink
];

export default function PlayerSetup({ onStartGame }: PlayerSetupProps) {
  const [playerCount, setPlayerCount] = useState(2);
  const [playerNames, setPlayerNames] = useState<string[]>(['Player 1', 'Player 2']);

  const handlePlayerCountChange = (count: number) => {
    setPlayerCount(count);
    const newNames = Array.from({ length: count }, (_, i) => 
      playerNames[i] || `Player ${i + 1}`
    );
    setPlayerNames(newNames);
  };

  const handleNameChange = (index: number, name: string) => {
    const newNames = [...playerNames];
    newNames[index] = name;
    setPlayerNames(newNames);
  };

  const handleStartGame = () => {
    const players: Player[] = playerNames.map((name, index) => ({
      id: index,
      name: name || `Player ${index + 1}`,
      color: PLAYER_COLORS[index % PLAYER_COLORS.length],
      position: 0,
    }));
    onStartGame(players);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-2xl p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Game Setup
        </h2>

        <div className="mb-8">
          <label className="block text-lg font-semibold text-gray-700 mb-3">
            Number of Players
          </label>
          <div className="flex gap-3 flex-wrap">
            {[2, 3, 4, 5, 6].map((count) => (
              <button
                key={count}
                onClick={() => handlePlayerCountChange(count)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  playerCount === count
                    ? 'bg-indigo-600 text-white shadow-lg scale-105'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {count}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <label className="block text-lg font-semibold text-gray-700 mb-3">
            Player Names
          </label>
          <div className="space-y-3">
            {playerNames.map((name, index) => (
              <div key={index} className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full flex-shrink-0"
                  style={{ backgroundColor: PLAYER_COLORS[index % PLAYER_COLORS.length] }}
                />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => handleNameChange(index, e.target.value)}
                  className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-indigo-500 focus:outline-none text-lg"
                  placeholder={`Player ${index + 1}`}
                />
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={handleStartGame}
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-bold text-xl hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          Start Game 🎮
        </button>

        <div className="mt-6 p-4 bg-yellow-50 border-2 border-yellow-300 rounded-lg">
          <p className="text-sm text-gray-700">
            <span className="font-bold">🐍 Snakes climb UP!</span> - 
            <span className="font-bold ml-2">🪜 Ladders slide DOWN!</span>
          </p>
          <p className="text-xs text-gray-600 mt-1">
            First player to reach exactly 100 wins!
          </p>
        </div>
      </div>
    </div>
  );
}
