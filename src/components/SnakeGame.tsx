import React, { useState, useEffect, useCallback } from 'react';
import { useInterval } from '../useInterval';
import { Play, RotateCcw } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 15 },
  { x: 10, y: 16 },
  { x: 10, y: 17 }
];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const INITIAL_SPEED = 150;

type Point = { x: number; y: number };

interface SnakeGameProps {
  onScoreUpdate: (score: number) => void;
  isPlayingMusic: boolean;
}

export const SnakeGame: React.FC<SnakeGameProps> = ({ onScoreUpdate, isPlayingMusic }) => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 10, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  
  // Game loop speed depending on music playing
  const speed = isPaused || !hasStarted || gameOver ? null : (isPlayingMusic ? INITIAL_SPEED * 0.8 : INITIAL_SPEED);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
      // eslint-disable-next-line no-loop-func
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood(INITIAL_SNAKE));
    setGameOver(false);
    setScore(0);
    onScoreUpdate(0);
    setHasStarted(true);
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { x: head.x + direction.x, y: head.y + direction.y };

      // Check collision with walls
      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE
      ) {
        setGameOver(true);
        return prevSnake;
      }

      // Check collision with self
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(prevScore => {
          const newScore = prevScore + 10;
          onScoreUpdate(newScore);
          return newScore;
        });
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop(); // Remove tail
      }

      return newSnake;
    });
  }, [direction, food, generateFood, onScoreUpdate]);

  useInterval(moveSnake, speed);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }
      
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          if (direction.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
          if (direction.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
          if (direction.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
          if (direction.x !== -1) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          if (gameOver) {
            resetGame();
          } else if (hasStarted) {
            setIsPaused(p => !p);
          } else {
            setHasStarted(true);
          }
          break;
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, gameOver, hasStarted]);

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="relative overflow-hidden border-4 border-sys-cyan shadow-[4px_4px_0_theme(colors.sys-magenta)]" 
           style={{ width: GRID_SIZE * 20, height: GRID_SIZE * 20 }}>
        
        {/* Render Grid cells conceptually, but actually just absolutely position pieces */}
        {hasStarted && !gameOver && snake.map((segment, index) => (
          <div
            key={index}
            className={`absolute transition-all duration-75 ${index === 0 ? 'bg-sys-cyan z-10 flex items-center justify-center' : 'bg-sys-cyan/80'}`}
            style={{
              width: 20,
              height: 20,
              left: segment.x * 20,
              top: segment.y * 20,
            }}
          >
            {index === 0 && <div className="w-2 h-2 bg-black"></div>}
          </div>
        ))}

        {hasStarted && !gameOver && (
          <div
            className="absolute bg-sys-magenta animate-pulse"
            style={{
              width: 20,
              height: 20,
              left: food.x * 20,
              top: food.y * 20,
            }}
          />
        )}

        {/* Overlay for non-playing states */}
        {(!hasStarted || gameOver || isPaused) && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center p-6 text-center z-20 border border-sys-magenta/30">
            {!hasStarted && (
              <>
                <h2 className="text-2xl md:text-3xl font-pixel text-sys-cyan mb-8 tracking-widest uppercase glitch-text" data-text="CYBER_SNAKE">CYBER_SNAKE</h2>
                <button 
                  onClick={() => setHasStarted(true)}
                  className="px-6 py-3 bg-black border-2 border-sys-cyan text-sys-cyan hover:bg-sys-cyan hover:text-black hover:shadow-[0_0_15px_theme(colors.sys-cyan)] transition-all shadow-[4px_4px_0_theme(colors.sys-magenta)] uppercase font-pixel tracking-widest text-sm glitch-button hover:animate-pulse"
                >
                  EXECUTE SEC_0
                </button>
                <div className="mt-8 text-white/50 font-terminal text-lg max-w-[200px] leading-relaxed uppercase tracking-widest">
                  INPUT: WASD/ARROWS<br/>INTERRUPT: SPACE
                </div>
              </>
            )}

            {gameOver && (
              <>
                <h2 className="text-3xl font-pixel text-sys-magenta mb-4 uppercase tracking-wide glitch-text" data-text="FATAL_ERROR">FATAL_ERROR</h2>
                <p className="text-xl font-terminal text-sys-cyan mb-8 uppercase tracking-widest">BYTES_CONSUMED: {score}</p>
                <button 
                  onClick={resetGame}
                  className="px-6 py-3 bg-black border-2 border-sys-magenta text-sys-magenta hover:bg-sys-magenta hover:text-black hover:shadow-[0_0_15px_theme(colors.sys-magenta)] transition-all shadow-[4px_4px_0_theme(colors.sys-cyan)] uppercase font-pixel tracking-widest text-sm hover:animate-pulse"
                >
                  RETRY_CONNECTION
                </button>
              </>
            )}

            {hasStarted && !gameOver && isPaused && (
              <>
                <h2 className="text-3xl font-pixel text-sys-cyan mb-8 tracking-widest uppercase glitch-text" data-text="AWAITING_INPUT">AWAITING_INPUT</h2>
                <button 
                  onClick={() => setIsPaused(false)}
                  className="px-6 py-3 bg-black border-2 border-sys-cyan text-sys-cyan hover:bg-sys-cyan hover:text-black hover:shadow-[0_0_15px_theme(colors.sys-cyan)] transition-all shadow-[4px_4px_0_theme(colors.sys-magenta)] font-pixel uppercase tracking-widest text-sm hover:animate-pulse"
                >
                  RESUME_PROCESS
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
