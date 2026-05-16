import { Obstacle } from "../entities/Obstacle";
import { Player } from "../entities/Player";
import { GAMEPLAY } from "../game/constants";
import type { RunState } from "../game/state";
import { EnergySystem } from "./EnergySystem";
import { ScoreSystem } from "./ScoreSystem";

export class CollisionSystem {
  constructor(
    private readonly energySystem: EnergySystem,
    private readonly scoreSystem: ScoreSystem,
  ) {}

  handleObstacleHit(player: Player, obstacle: Obstacle, state: RunState, now: number): void {
    if (!obstacle.active || player.isInvulnerable(now)) {
      return;
    }

    const damage = obstacle.kind === "pit" ? GAMEPLAY.pitDamage : GAMEPLAY.hitDamage;
    this.energySystem.damage(state, damage);
    this.scoreSystem.resetCombo(state);
    player.makeInvulnerable(now);

    if (obstacle.kind === "pit") {
      player.recoverFromPit();
    }
  }
}
