import { GAMEPLAY } from "../game/constants";
import type { RunState } from "../game/state";

export class EnergySystem {
  drain(state: RunState, deltaSeconds: number): void {
    state.energy = Math.max(0, state.energy - GAMEPLAY.energyDrainPerSecond * deltaSeconds);
  }

  damage(state: RunState, amount: number): void {
    state.energy = Math.max(0, state.energy - amount);
  }

  heal(state: RunState, amount: number): void {
    state.energy = Math.min(GAMEPLAY.startEnergy, state.energy + amount);
  }
}
