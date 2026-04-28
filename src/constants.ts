import { Track } from './types';

export const GRID_SIZE = 20;
export const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 }
];
export const INITIAL_DIRECTION = 'UP';
export const TICK_RATE = 150; // ms

export const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Digital Horizon',
    artist: 'Cyber Runner',
    duration: '3:45',
    coverUrl: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=400&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
  },
  {
    id: '2',
    title: 'Neon Pulse',
    artist: 'Synth Prophet',
    duration: '4:20',
    coverUrl: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=400&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
  },
  {
    id: '3',
    title: 'Glitch in the System',
    artist: 'The Architect',
    duration: '2:58',
    coverUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&q=80',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'
  }
];
