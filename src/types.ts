export type Screen = 'discover' | 'map' | 'player' | 'chat' | 'settings';

export interface Message {
  id: string;
  sender: 'user' | 'ai' | 'system';
  text: string;
  timestamp: string;
  trackRecommendation?: TrackRecommendation;
  suggestions?: string[];
}

export interface TrackRecommendation {
  title: string;
  artist: string;
  duration: string;
  genre: string;
  description: string;
  imageUrl: string;
  spotifyUrl?: string;
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  durationSeconds: number;
  imageUrl: string;
  genres: string[];
}

export interface TerritoryShift {
  originGenre: string;
  newFrontier: string;
  divergenceLevel: number; // 1-5 stars or bars
  status: 'SETTLED' | 'EXTREME BREAKOUT' | 'EXPLORING';
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  icon: string;
  status: 'UNLOCKED' | 'IN_PROGRESS' | 'LOCKED';
  progress?: number; // percentage
  pointsText: string;
  actionText?: string;
}

export interface MapNode {
  id: string;
  genre: string;
  note: string;
  x: number; // percentage from left
  y: number; // percentage from top
  color: string;
  delay: string;
}
