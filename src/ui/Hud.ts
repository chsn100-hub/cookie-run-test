import Phaser from "phaser";
import { COLORS, GAMEPLAY, GAME_WIDTH } from "../game/constants";
import type { RunState } from "../game/state";

const BAR_WIDTH = 260;
const BAR_HEIGHT = 22;

export class Hud {
  private readonly scoreText: Phaser.GameObjects.Text;
  private readonly comboText: Phaser.GameObjects.Text;
  private readonly distanceText: Phaser.GameObjects.Text;
  private readonly energyFill: Phaser.GameObjects.Rectangle;
  private readonly pauseButton: Phaser.GameObjects.Container;

  constructor(
    private readonly scene: Phaser.Scene,
    onPause: () => void,
  ) {
    const panel = scene.add
      .rectangle(20, 18, GAME_WIDTH - 40, 74, COLORS.cream, 0.92)
      .setOrigin(0)
      .setStrokeStyle(3, COLORS.chocolate);
    panel.setScrollFactor(0);

    this.scoreText = this.createText(44, 36, "Score 0", 24);
    this.comboText = this.createText(280, 36, "Combo 0", 24);
    this.distanceText = this.createText(500, 36, "0m", 24);

    this.createText(720, 27, "Energy", 18);
    scene.add
      .rectangle(720, 56, BAR_WIDTH, BAR_HEIGHT, COLORS.chocolate, 1)
      .setOrigin(0)
      .setScrollFactor(0);
    scene.add
      .rectangle(724, 60, BAR_WIDTH - 8, BAR_HEIGHT - 8, 0xffffff, 0.45)
      .setOrigin(0)
      .setScrollFactor(0);
    this.energyFill = scene.add
      .rectangle(724, 60, BAR_WIDTH - 8, BAR_HEIGHT - 8, COLORS.mint, 1)
      .setOrigin(0)
      .setScrollFactor(0);

    this.pauseButton = this.createPauseButton(onPause);
  }

  update(state: RunState): void {
    this.scoreText.setText(`Score ${Math.round(state.score)}`);
    this.comboText.setText(`Combo ${state.combo}`);
    this.distanceText.setText(`${Math.floor(state.distance)}m`);

    const energyRatio = Phaser.Math.Clamp(state.energy / GAMEPLAY.startEnergy, 0, 1);
    this.energyFill.width = (BAR_WIDTH - 8) * energyRatio;
    this.energyFill.setFillStyle(energyRatio <= 0.25 ? COLORS.danger : COLORS.mint);
  }

  private createText(x: number, y: number, text: string, fontSize: number): Phaser.GameObjects.Text {
    return this.scene.add
      .text(x, y, text, {
        color: "#4b2414",
        fontFamily: "Arial, sans-serif",
        fontSize: `${fontSize}px`,
        fontStyle: "bold",
      })
      .setOrigin(0, 0.5)
      .setScrollFactor(0);
  }

  private createPauseButton(onPause: () => void): Phaser.GameObjects.Container {
    const button = this.scene.add.container(GAME_WIDTH - 72, 55).setScrollFactor(0);
    const background = this.scene.add
      .circle(0, 0, 30, COLORS.mint, 1)
      .setStrokeStyle(3, COLORS.chocolate);
    const leftBar = this.scene.add.rectangle(-7, 0, 6, 26, COLORS.chocolate, 1);
    const rightBar = this.scene.add.rectangle(7, 0, 6, 26, COLORS.chocolate, 1);

    button.add([background, leftBar, rightBar]);
    button.setSize(60, 60);
    button.setInteractive(
      new Phaser.Geom.Circle(0, 0, 30),
      Phaser.Geom.Circle.Contains,
    );

    button.on("pointerover", () => {
      background.setFillStyle(COLORS.cream);
      button.setScale(1.05);
    });
    button.on("pointerout", () => {
      background.setFillStyle(COLORS.mint);
      button.setScale(1);
    });
    button.on("pointerdown", onPause);

    return button;
  }
}
