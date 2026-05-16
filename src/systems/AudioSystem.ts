import Phaser from "phaser";

export class AudioSystem {
  private bgm?: Phaser.Sound.BaseSound;
  private bgmKey?: string;

  constructor(private readonly scene: Phaser.Scene) {}

  play(key: string): void {
    if (!this.hasAudio(key)) {
      return;
    }

    try {
      this.scene.sound.play(key);
    } catch {
      // Optional audio should never block gameplay.
    }
  }

  playBgm(key: string): void {
    if (!this.hasAudio(key) || (this.bgmKey === key && this.bgm?.isPlaying)) {
      return;
    }

    try {
      this.bgm = this.scene.sound.add(key, {
        loop: true,
        volume: 0.35,
      });
      this.bgmKey = key;
      this.bgm.play();
    } catch {
      this.bgm = undefined;
      this.bgmKey = undefined;
    }
  }

  stopBgm(): void {
    if (!this.bgm) {
      return;
    }

    try {
      this.bgm.stop();
      this.scene.sound.remove(this.bgm);
    } catch {
      // Optional audio cleanup should never block scene transitions.
    } finally {
      this.bgm = undefined;
      this.bgmKey = undefined;
    }
  }

  destroy(): void {
    this.stopBgm();
  }

  private hasAudio(key: string): boolean {
    return this.scene.cache.audio.exists(key);
  }
}
