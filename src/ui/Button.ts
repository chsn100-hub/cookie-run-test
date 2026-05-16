import Phaser from "phaser";
import { COLORS } from "../game/constants";

const BUTTON_WIDTH = 260;
const BUTTON_HEIGHT = 64;

export function createTextButton(
  scene: Phaser.Scene,
  x: number,
  y: number,
  label: string,
  onClick: () => void,
): Phaser.GameObjects.Container {
  const button = scene.add.container(x, y);
  const bounds = new Phaser.Geom.Rectangle(
    -BUTTON_WIDTH / 2,
    -BUTTON_HEIGHT / 2,
    BUTTON_WIDTH,
    BUTTON_HEIGHT,
  );

  const background = scene.add
    .rectangle(0, 0, BUTTON_WIDTH, BUTTON_HEIGHT, COLORS.cream, 1)
    .setStrokeStyle(4, COLORS.chocolate)
    .setOrigin(0.5);

  const text = scene.add
    .text(0, 0, label, {
      color: "#4b2414",
      fontFamily: "Arial, sans-serif",
      fontSize: "28px",
      fontStyle: "bold",
    })
    .setOrigin(0.5);

  button.add([background, text]);
  button.setSize(BUTTON_WIDTH, BUTTON_HEIGHT);
  button.setInteractive(bounds, Phaser.Geom.Rectangle.Contains);

  button.on("pointerover", () => {
    background.setFillStyle(COLORS.yellow);
    button.setScale(1.04);
  });

  button.on("pointerout", () => {
    background.setFillStyle(COLORS.cream);
    button.setScale(1);
  });

  button.on("pointerdown", () => {
    background.setFillStyle(COLORS.orange);
    button.setScale(0.98);
    onClick();
  });

  button.on("pointerup", () => {
    background.setFillStyle(COLORS.yellow);
    button.setScale(1.04);
  });

  return button;
}
