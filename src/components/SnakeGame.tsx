import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GRID_SIZE, INITIAL_SNAKE, INITIAL_DIRECTION, TICK_RATE } from '../constants';
import { Point, Direction, GameStatus } from '../types';
import { Trophy, RefreshCw, Play, Pause } from 'lucide-react';
import { NeonButton } from './NeonUI';

export const SnakeGame = () => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>(Direction.UP);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [status, setStatus] = useState<GameStatus>('IDLE');
  const gameRef = useRef<HTMLDivElement>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(s => s.x === newFood.x && s.y === newFood.y)) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(Direction.UP);
    setFood(generateFood(INITIAL_SNAKE));
    setScore(0);
    setStatus('PLAYING');
  };

  const gameOver = () => {
    setStatus('GAMEOVER');
    if (score > highScore) setHighScore(score);
  };

  const moveSnake = useCallback(() => {
    if (status !== 'PLAYING') return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case Direction.UP: newHead.y -= 1; break;
        case Direction.DOWN: newHead.y += 1; break;
        case Direction.LEFT: newHead.x -= 1; break;
        case Direction.RIGHT: newHead.x += 1; break;
      }

      // Check collision with walls
      if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
        gameOver();
        return prevSnake;
      }

      // Check collision with self
      if (prevSnake.some(s => s.x === newHead.x && s.y === newHead.y)) {
        gameOver();
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, status, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== Direction.DOWN) setDirection(Direction.UP); break;
        case 'ArrowDown': if (direction !== Direction.UP) setDirection(Direction.DOWN); break;
        case 'ArrowLeft': if (direction !== Direction.RIGHT) setDirection(Direction.LEFT); break;
        case 'ArrowRight': if (direction !== Direction.LEFT) setDirection(Direction.RIGHT); break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const interval = setInterval(moveSnake, TICK_RATE);
    return () => clearInterval(interval);
  }, [moveSnake]);

  return (
    <div className="flex flex-col gap-6 items-center">
      <div className="w-full flex justify-between items-end px-2">
        <div className="flex flex-col">
          <span className="text-[8px] text-magenta-glow uppercase tracking-widest text-left">Runtime_Cycles</span>
          <span className="text-3xl font-bold text-cyan-glow glitch-text" data-text={score.toString().padStart(4, '0')}>
            {score.toString().padStart(4, '0')}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[8px] text-magenta-glow uppercase tracking-widest">Global_Max</span>
          <div className="flex items-center gap-2">
            <Trophy size={14} className="text-cyan-glow" />
            <span className="text-xl font-bold text-white">{highScore.toString().padStart(4, '0')}</span>
          </div>
        </div>
      </div>

      <div 
        className="relative bg-black border-4 border-cyan-glow shadow-[8px_8px_0px_#ff00ff] overflow-hidden"
        style={{ width: 400, height: 400 }}
      >
        {/* CRT Scanlines and Grain */}
        <div className="absolute inset-0 z-20 pointer-events-none opacity-20 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/60-lines.png')]" />
        
        {/* Grid Background */}
        <div className="absolute inset-0 grid grid-cols-20 grid-rows-20 opacity-10">
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => (
            <div key={i} className="border-[0.5px] border-magenta-glow/30" />
          ))}
        </div>

        {/* Food */}
        <motion.div 
          className="absolute w-[20px] h-[20px] bg-magenta-glow z-10"
          style={{ x: food.x * 20, y: food.y * 20 }}
          animate={{ 
            scale: [1, 1.2, 1],
            backgroundColor: ['#ff00ff', '#00ffff', '#ff00ff']
          }}
          transition={{ repeat: Infinity, duration: 0.5 }}
        />

        {/* Snake */}
        {snake.map((segment, i) => (
          <motion.div
            key={`${i}-${segment.x}-${segment.y}`}
            className={`absolute w-[20px] h-[20px] ${i === 0 ? 'bg-white z-10 border-2 border-cyan-glow' : 'bg-cyan-glow'} `}
            style={{ 
              x: segment.x * 20, 
              y: segment.y * 20,
              boxShadow: i === 0 ? '0 0 15px #00ffff' : 'none',
              transform: i === 0 ? 'scale(1.1)' : 'none'
            }}
          />
        ))}

        {/* Overlays */}
        <AnimatePresence>
          {status === 'IDLE' && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center gap-6 z-30"
            >
              <h2 className="text-3xl font-bold text-white glitch-text" data-text="AWAITING_INPUT">AWAITING_INPUT</h2>
              <NeonButton icon={Play} onClick={() => setStatus('PLAYING')} label="Initialize" />
            </motion.div>
          )}

          {status === 'GAMEOVER' && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-magenta-glow/20 backdrop-blur-sm flex flex-col items-center justify-center gap-6 z-30"
            >
              <div className="text-center bg-black p-6 border-4 border-white animate-glitch">
                <h2 className="text-2xl font-bold text-white tracking-widest mb-2 glitch-text" data-text="CORE_DUMP">CORE_DUMP</h2>
                <p className="text-magenta-glow font-mono text-xs uppercase">Integrity: 0% / Score: {score}</p>
              </div>
              <NeonButton icon={RefreshCw} onClick={resetGame} label="Retry_Loop" color="pink" />
            </motion.div>
          )}

          {status === 'PAUSED' && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center gap-6 z-30 outline outline-4 outline-cyan-glow outline-offset-[-20px]"
            >
              <h2 className="text-3xl font-bold text-white glitch-text" data-text="SUSPENDED">SUSPENDED</h2>
              <NeonButton icon={Play} onClick={() => setStatus('PLAYING')} label="Resume" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex gap-4">
        {status === 'PLAYING' ? (
          <NeonButton icon={Pause} onClick={() => setStatus('PAUSED')} label="Halt" color="purple" />
        ) : status !== 'GAMEOVER' && status !== 'IDLE' && (
          <NeonButton icon={Play} onClick={() => setStatus('PLAYING')} label="Resume" />
        )}
        <NeonButton icon={RefreshCw} onClick={resetGame} label="Reset" color="pink" />
      </div>

      <div className="text-magenta-glow font-mono text-[8px] uppercase tracking-tighter opacity-50">
        Signal_Detected: Use Arrow Keys to navigate the simulation
      </div>
    </div>
  );
};
