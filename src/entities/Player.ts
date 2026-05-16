import Phaser from "phaser";
import { COLORS, GAMEPLAY, GROUND_Y, PLAYER_X } from "../game/constants";

const STAND_HEIGHT = 88;
const STAND_WIDTH = 70;
const SLIDE_HEIGHT = 48;
const SLIDE_WIDTH = 88;
const PLAYER_RADIUS = 44;
const PLAYER_GROUND_OFFSET = STAND_HEIGHT / 2;
const PLAYER_GROUND_Y = GROUND_Y - PLAYER_GROUND_OFFSET;

export class Player extends Phaser.GameObjects.Container {
  declare body: Phaser.Physics.Arcade.Body;

  private jumpsUsed = 0;
  private sliding = false;
  private invulnerableUntil = 0;
  private readonly cookie: Phaser.GameObjects.Arc;
  private readonly face: Phaser.GameObjects.Container;

  constructor(scene: Phaser.Scene) {
    super(scene, PLAYER_X, PLAYER_GROUND_Y);
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.cookie = scene.add.circle(0, 0, PLAYER_RADIUS, COLORS.orange).setStrokeStyle(5, COLORS.chocolate);
    this.face = scene.add.container(0, 0, [
      scene.add.circle(-16, -12, 5, 0xffffff),
      scene.add.circle(16, -12, 5, 0xffffff),
      scene.add.circle(-14, -11, 2, 0x111111),
      scene.add.circle(18, -11, 2, 0x111111),
      scene.add.circle(0, 18, 6, COLORS.danger),
      scene.add.circle(-23, 18, 5, COLORS.mint),
      scene.add.circle(24, 15, 5, COLORS.pink),
    ]);

    this.add([this.cookie, this.face]);
    this.body.setGravityY(GAMEPLAY.gravityY);
    this.body.setCollideWorldBounds(false);
    this.setStandingBody();
  }

  updateFromInput(jumpPressed: boolean, slideDown: boolean, now: number): void {
    const onGround = this.isOnGround();

    if (onGround) {
      this.jumpsUsed = 0;
      this.resetToGround();
    }

    if (jumpPressed && this.jumpsUsed < 2) {
      this.stopSlide();
      this.jumpsUsed += 1;
      this.body.setVelocityY(GAMEPLAY.jumpVelocity);
    }

    const canSlide = slideDown && this.isOnGround() && this.body.velocity.y === 0;
    if (canSlide) {
      this.startSlide();
    } else {
      this.stopSlide();
    }

    if (this.y > PLAYER_GROUND_Y && this.body.velocity.y >= 0) {
      this.resetToGround();
    }

    this.alpha = this.isInvulnerable(now) && Math.floor(now / 90) % 2 === 0 ? 0.35 : 1;
  }

  makeInvulnerable(now: number): void {
    this.invulnerableUntil = now + GAMEPLAY.invulnerableMs;
  }

  isInvulnerable(now: number): boolean {
    return now < this.invulnerableUntil;
  }

  recoverFromPit(): void {
    this.stopSlide();
    this.body.reset(PLAYER_X, PLAYER_GROUND_Y);
    this.jumpsUsed = 0;
  }

  private isOnGround(): boolean {
    return this.y >= PLAYER_GROUND_Y - 0.5 && this.body.velocity.y >= 0;
  }

  private resetToGround(): void {
    this.body.reset(this.x, PLAYER_GROUND_Y);
  }

  private startSlide(): void {
    if (this.sliding) {
      return;
    }

    this.sliding = true;
    this.cookie.setScale(1.18, 0.58);
    this.face.setScale(1, 0.72);
    this.face.setY(8);
    this.setSlideBody();
  }

  private stopSlide(): void {
    if (!this.sliding) {
      return;
    }

    this.sliding = false;
    this.cookie.setScale(1);
    this.face.setScale(1);
    this.face.setY(0);
    this.setStandingBody();
  }

  private setStandingBody(): void {
    this.body.setSize(STAND_WIDTH, STAND_HEIGHT);
    this.body.setOffset(-STAND_WIDTH / 2, GROUND_Y - this.y - STAND_HEIGHT);
  }

  private setSlideBody(): void {
    this.body.setSize(SLIDE_WIDTH, SLIDE_HEIGHT);
    this.body.setOffset(-SLIDE_WIDTH / 2, GROUND_Y - this.y - SLIDE_HEIGHT);
  }
}
