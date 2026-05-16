import { GAMEPLAY } from "../game/constants";
import type { RunState } from "../game/state";

const BEST_SCORE_KEY = "sugar-dash-best-score";

export class ScoreSystem {
  addJellyScore(state: RunState, baseScore = GAMEPLAY.jellyScore): number {
    state.combo += 1;

    const multiplier = state.combo >= 10 ? 1.2 : 1;
    const score = this.normalizeScore(baseScore * multiplier);
    state.score += score;

    return score;
  }

  resetCombo(state: RunState): void {
    state.combo = 0;
  }

  getBestScore(): number {
    try {
      const storedScore = localStorage.getItem(BEST_SCORE_KEY);
      return this.normalizeStoredScore(storedScore);
    } catch {
      return 0;
    }
  }

  saveBestScore(score: number): number {
    const normalizedScore = this.normalizeScore(score);
    const bestScore = Math.max(this.getBestScore(), normalizedScore);

    try {
      localStorage.setItem(BEST_SCORE_KEY, String(bestScore));
    } catch {
      return bestScore;
    }

    return bestScore;
  }

  normalizeScore(score: number): number {
    if (!Number.isFinite(score)) {
      return 0;
    }

    return Math.max(0, Math.round(score));
  }

  private normalizeStoredScore(score: string | null): number {
    if (score === null || !/^(0|[1-9]\d*)$/.test(score)) {
      return 0;
    }

    const parsedScore = Number(score);
    if (!Number.isSafeInteger(parsedScore)) {
      return 0;
    }

    return parsedScore;
  }
}
