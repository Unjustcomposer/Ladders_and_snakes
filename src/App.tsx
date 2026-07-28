import { useState } from 'react';
import GameBoard from './components/GameBoard';
import PlayerSetup from './components/PlayerSetup';
import GameControls from './components/GameControls';
import { Player } from './types';

export default function App() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [gameStarted, setGameStarted] = useState(false);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [diceValue, setDiceValue] = useState<number | null>(null);
  const [isRolling, setIsRolling] = useState(false);
  const [winner, setWinner] = useState<Player | null>(null);
  const [lastMove, setLastMove] = useState<string>('');

  const handleStartGame = (playerList: Player[]) => {
    setPlayers(playerList);
    setGameStarted(true);
    setCurrentPlayerIndex(0);
    setWinner(null);
    setDiceValue(null);
    setLastMove('');
  };

  const handleRollDice = () => {
    if (isRolling || winner) return;

    setIsRolling(true);
    setLastMove('');
    
    // Animate dice rolling
    let rolls = 0;
    const rollInterval = setInterval(() => {
      setDiceValue(Math.floor(Math.random() * 6) + 1);
      rolls++;
      
      if (rolls >= 10) {
        clearInterval(rollInterval);
        const finalValue = Math.floor(Math.random() * 6) + 1;
        setDiceValue(finalValue);
        movePLayer(finalValue);
        setIsRolling(false);
      }
    }, 100);
  };

  const movePLayer = (steps: number) => {
    const updatedPlayers = [...players];
    const currentPlayer = updatedPlayers[currentPlayerIndex];
    const oldPosition = currentPlayer.position;
    let newPosition = oldPosition + steps;

    // Check if player exceeds 100
    if (newPosition > 100) {
      newPosition = oldPosition; // Stay in place
      setLastMove(`${currentPlayer.name} rolled ${steps} but can't move (would exceed 100)`);
    } else {
      // Check for snakes (climb up!) and ladders (slide down!)
      const special = checkSpecialTile(newPosition);
      
      if (special) {
        if (special.type === 'snake') {
          setLastMove(`${currentPlayer.name} rolled ${steps}, moved to ${newPosition}, and climbed the snake to ${special.end}! 🐍⬆️`);
        } else {
          setLastMove(`${currentPlayer.name} rolled ${steps}, moved to ${newPosition}, and slid down the ladder to ${special.end}! 🪜⬇️`);
        }
        newPosition = special.end;
      } else {
        setLastMove(`${currentPlayer.name} rolled ${steps} and moved to ${newPosition}`);
      }

      currentPlayer.position = newPosition;

      // Check for winner
      if (newPosition === 100) {
        setWinner(currentPlayer);
        setLastMove(`🎉 ${currentPlayer.name} wins the game! 🎉`);
      }
    }

    updatedPlayers[currentPlayerIndex] = currentPlayer;
    setPlayers(updatedPlayers);

    // Move to next player
    if (newPosition !== 100) {
      setTimeout(() => {
        setCurrentPlayerIndex((currentPlayerIndex + 1) % players.length);
      }, 1500);
    }
  };

  const checkSpecialTile = (position: number): { type: 'snake' | 'ladder'; end: number } | null => {
    // Snakes go UP (reversed!)
    const snakes: Record<number, number> = {
      4: 14,
      9: 31,
      17: 7,
      20: 38,
      28: 84,
      40: 59,
      51: 67,
      54: 34,
      62: 19,
      64: 60,
      63: 81,
      71: 91,
      87: 24,
      93: 73,
      95: 75,
      99: 78
    };

    // Ladders go DOWN (reversed!)
    const ladders: Record<number, number> = {
      1: 38,
      4: 14,
      8: 30,
      21: 42,
      28: 76,
      50: 67,
      71: 92,
      80: 99,
    };

    if (snakes[position]) {
      return { type: 'snake', end: snakes[position] };
    }
    if (ladders[position]) {
      return { type: 'ladder', end: ladders[position] };
    }
    return null;
  };

  const handleRestart = () => {
    setGameStarted(false);
    setPlayers([]);
    setCurrentPlayerIndex(0);
    setDiceValue(null);
    setWinner(null);
    setLastMove('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-2 drop-shadow-lg">
            🐍 Snakes & Ladders 🪜
          </h1>
          <p className="text-xl md:text-2xl text-purple-200 font-semibold">
            Reversed Edition - Climb the Snakes, Slide Down the Ladders!
          </p>
        </div>

        {!gameStarted ? (
          <PlayerSetup onStartGame={handleStartGame} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <GameBoard 
                players={players} 
                currentPlayerIndex={currentPlayerIndex}
              />
            </div>
            
            <div className="space-y-4">
              <GameControls
                players={players}
                currentPlayerIndex={currentPlayerIndex}
                diceValue={diceValue}
                isRolling={isRolling}
                winner={winner}
                lastMove={lastMove}
                onRollDice={handleRollDice}
                onRestart={handleRestart}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
