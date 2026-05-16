import Phaser from "phaser";
import { AssetKeys, AssetPaths } from "../assets/assetKeys";

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super("PreloadScene");
  }

  preload(): void {
    this.load.on("loaderror", (file: Phaser.Loader.File) => {
      console.info(
        `[PreloadScene] Optional asset missing: ${file.key} (${file.src})`,
      );
    });

    this.load.image(AssetKeys.images.playerRun, AssetPaths.images.playerRun);
    this.load.image(AssetKeys.images.playerJump, AssetPaths.images.playerJump);
    this.load.image(AssetKeys.images.playerSlide, AssetPaths.images.playerSlide);
    this.load.image(AssetKeys.images.jellyYellow, AssetPaths.images.jellyYellow);
    this.load.image(AssetKeys.images.jellyPink, AssetPaths.images.jellyPink);
    this.load.image(AssetKeys.images.jellyEnergy, AssetPaths.images.jellyEnergy);
    this.load.image(AssetKeys.images.jellyMagnet, AssetPaths.images.jellyMagnet);

    this.load.audio(AssetKeys.audio.bgm, AssetPaths.audio.bgm);
    this.load.audio(AssetKeys.audio.jump, AssetPaths.audio.jump);
    this.load.audio(AssetKeys.audio.slide, AssetPaths.audio.slide);
    this.load.audio(AssetKeys.audio.collectJelly, AssetPaths.audio.collectJelly);
    this.load.audio(AssetKeys.audio.hit, AssetPaths.audio.hit);
    this.load.audio(AssetKeys.audio.gameOver, AssetPaths.audio.gameOver);
    this.load.audio(AssetKeys.audio.button, AssetPaths.audio.button);
  }

  create() {
    this.scene.start("TitleScene");
  }
}
