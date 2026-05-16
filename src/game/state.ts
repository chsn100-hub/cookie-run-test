import { GAMEPLAY } from "./constants";

export type RunState = {
  score: number;
  combo: number;
  distance: number;
  energy: number;
  elapsedSeconds: number;
  scrollSpeed: number;
  magnetUntil: number;
  isGameOver: boolean;
};

export function createRunState(): RunState {
  return {
    score: 0,
    combo: 0,
    distance: 0,
    energy: GAMEPLAY.startEnergy,
    elapsedSeconds: 0,
    scrollSpeed: GAMEPLAY.baseScrollSpeed,
    magnetUntil: 0,
    isGameOver: false,
  };
}
