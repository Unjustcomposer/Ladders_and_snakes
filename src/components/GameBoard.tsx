import { Player } from '../types';

interface GameBoardProps {
  players: Player[];
  currentPlayerIndex?: number;
}

// Snakes go UP (reversed!)
const SNAKES = [
  { start: 4, end: 14 },
  { start: 9, end: 31 },
  { start: 17, end: 7 },
  { start: 20, end: 38 },
  { start: 28, end: 84 },
  { start: 40, end: 59 },
  { start: 51, end: 67 },
  { start: 54, end: 34 },
  { start: 62, end: 19 },
  { start: 64, end: 60 },
  { start: 63, end: 81 },
  { start: 71, end: 91 },
  { start: 87, end: 24 },
  { start: 93, end: 73 },
  { start: 95, end: 75 },
  { start: 99, end: 78 },
];

// Ladders go DOWN (reversed!)
const LADDERS = [
  { start: 1, end: 38 },
  { start: 4, end: 14 },
  { start: 8, end: 30 },
  { start: 21, end: 42 },
  { start: 28, end: 76 },
  { start: 50, end: 67 },
  { start: 71, end: 92 },
  { start: 80, end: 99 },
];

export default function GameBoard({ players }: GameBoardProps) {
  const getPlayersAtPosition = (position: number) => {
    return players.filter((player) => player.position === position);
  };

  const isSnakeStart = (position: number) => {
    return SNAKES.some((snake) => snake.start === position);
  };

  const isLadderStart = (position: number) => {
    return LADDERS.some((ladder) => ladder.start === position);
  };

  const renderCell = (position: number) => {
    const playersHere = getPlayersAtPosition(position);
    const isSnake = isSnakeStart(position);
    const isLadder = isLadderStart(position);

    return (
      <div
        key={position}
        className={`relative aspect-square border-2 flex flex-col items-center justify-center text-xs sm:text-sm font-semibold transition-all ${
          position === 100
            ? 'bg-gradient-to-br from-yellow-300 to-yellow-500 border-yellow-600'
            : isSnake
            ? 'bg-gradient-to-br from-green-100 to-green-200 border-green-400'
            : isLadder
            ? 'bg-gradient-to-br from-red-100 to-red-200 border-red-400'
            : position % 2 === 0
            ? 'bg-gray-50 border-gray-300'
            : 'bg-white border-gray-300'
        }`}
      >
        <span className={`${position === 100 ? 'text-yellow-900' : 'text-gray-600'} mb-1`}>
          {position}
        </span>
        
        {isSnake && <span className="text-lg">🐍⬆️</span>}
        {isLadder && <span className="text-lg">🪜⬇️</span>}
        
        {playersHere.length > 0 && (
          <div className="absolute bottom-1 flex gap-0.5 flex-wrap justify-center max-w-full px-1">
            {playersHere.map((player) => (
              <div
                key={player.id}
                className="w-3 h-3 sm:w-4 sm:h-4 rounded-full border-2 border-white shadow-lg"
                style={{ backgroundColor: player.color }}
                title={player.name}
              />
            ))}
          </div>
        )}
      </div>
    );
  };

  // Create board in snake pattern (bottom-left to top-right, alternating direction)
  const createBoard = () => {
    const board = [];
    for (let row = 9; row >= 0; row--) {
      const cells = [];
      for (let col = 0; col < 10; col++) {
        const position = row % 2 === 1 
          ? row * 10 + col + 1 
          : row * 10 + (10 - col);
        
        if (position <= 100) {
          cells.push(renderCell(position));
        }
      }
      board.push(
        <div key={row} className="grid grid-cols-10 gap-0">
          {cells}
        </div>
      );
    }
    return board;
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
        Game Board
      </h2>
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-2 sm:p-4 rounded-xl">
        {createBoard()}
      </div>
      
      <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
        <div className="bg-green-50 border-2 border-green-300 rounded-lg p-3">
          <div className="flex items-center justify-center gap-2">
            <span className="text-2xl">🐍</span>
            <span className="font-semibold text-green-800">Snakes = Climb UP!</span>
          </div>
        </div>
        <div className="bg-red-50 border-2 border-red-300 rounded-lg p-3">
          <div className="flex items-center justify-center gap-2">
            <span className="text-2xl">🪜</span>
            <span className="font-semibold text-red-800">Ladders = Slide DOWN!</span>
          </div>
        </div>
      </div>
    </div>
  );
}
