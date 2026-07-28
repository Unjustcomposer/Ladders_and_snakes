import { Player } from '../types';

interface GameControlsProps {
  players: Player[];
  currentPlayerIndex: number;
  diceValue: number | null;
  isRolling: boolean;
  winner: Player | null;
  lastMove: string;
  onRollDice: () => void;
  onRestart: () => void;
}

export default function GameControls({
  players,
  currentPlayerIndex,
  diceValue,
  isRolling,
  winner,
  lastMove,
  onRollDice,
  onRestart,
}: GameControlsProps) {
  const currentPlayer = players[currentPlayerIndex];

  const getDiceFace = (value: number | null) => {
    if (!value) return '🎲';
    const faces = ['', '⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
    return faces[value] || '🎲';
  };

  return (
    <div className="space-y-4">
      {/* Current Player */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-bold text-gray-700 mb-4">Current Turn</h3>
        {!winner && (
          <div className="flex items-center gap-3 mb-4">
            <div
              className="w-12 h-12 rounded-full border-4 border-white shadow-lg"
              style={{ backgroundColor: currentPlayer.color }}
            />
            <div>
              <p className="font-bold text-xl text-gray-800">{currentPlayer.name}</p>
              <p className="text-sm text-gray-600">Position: {currentPlayer.position}</p>
            </div>
          </div>
        )}

        {/* Dice */}
        <div className="flex flex-col items-center gap-4">
          <div
            className={`w-24 h-24 bg-gradient-to-br from-white to-gray-100 rounded-2xl shadow-2xl flex items-center justify-center text-6xl border-4 border-gray-300 transition-transform ${
              isRolling ? 'animate-bounce' : ''
            }`}
          >
            {getDiceFace(diceValue)}
          </div>

          {!winner && (
            <button
              onClick={onRollDice}
              disabled={isRolling}
              className={`w-full py-3 rounded-lg font-bold text-lg transition-all ${
                isRolling
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105'
              }`}
            >
              {isRolling ? 'Rolling...' : 'Roll Dice 🎲'}
            </button>
          )}
        </div>
      </div>

      {/* Last Move */}
      {lastMove && (
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg p-4 text-white">
          <h3 className="text-sm font-bold mb-2">Last Move</h3>
          <p className="text-sm leading-relaxed">{lastMove}</p>
        </div>
      )}

      {/* Winner */}
      {winner && (
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl shadow-2xl p-6 text-center animate-pulse">
          <h2 className="text-3xl font-bold text-white mb-2">🏆 Winner! 🏆</h2>
          <p className="text-2xl font-bold text-white mb-4">{winner.name}</p>
          <button
            onClick={onRestart}
            className="w-full bg-white text-orange-600 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all shadow-lg"
          >
            New Game 🎮
          </button>
        </div>
      )}

      {/* Players List */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-bold text-gray-700 mb-4">Players</h3>
        <div className="space-y-3">
          {players.map((player, index) => (
            <div
              key={player.id}
              className={`flex items-center justify-between p-3 rounded-lg transition-all ${
                index === currentPlayerIndex && !winner
                  ? 'bg-gradient-to-r from-indigo-100 to-purple-100 border-2 border-indigo-400'
                  : 'bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full border-2 border-white shadow"
                  style={{ backgroundColor: player.color }}
                />
                <span className="font-semibold text-gray-800">{player.name}</span>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-gray-800">{player.position}</div>
                <div className="text-xs text-gray-500">position</div>
              </div>
            </div>
          ))}
        </div>

        {!winner && (
          <button
            onClick={onRestart}
            className="w-full mt-4 bg-gray-200 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-300 transition-all"
          >
            Restart Game
          </button>
        )}
      </div>
    </div>
  );
}
