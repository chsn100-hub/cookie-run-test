export type LevelConfig = {
  name: string;
  spawnIntervalMs: number;
  obstacleIntervalMs: number;
  initialObstacleDelayMs?: number;
};

export const candyForestLevel: LevelConfig = {
  name: "Candy Forest",
  spawnIntervalMs: 1200,
  obstacleIntervalMs: 1700,
  initialObstacleDelayMs: 1800,
};
