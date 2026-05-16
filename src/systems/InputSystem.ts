import Phaser from "phaser";

export type InputSnapshot = {
  jumpPressed: boolean;
  slideDown: boolean;
  pausePressed: boolean;
};

export class InputSystem {
  private readonly cursors: Phaser.Types.Input.Keyboard.CursorKeys;
  private readonly space: Phaser.Input.Keyboard.Key;
  private readonly p: Phaser.Input.Keyboard.Key;
  private readonly esc: Phaser.Input.Keyboard.Key;
  private keyboardJumpQueued = false;
  private keyboardPauseQueued = false;
  private keyboardSlide = false;
  private touchJumpQueued = false;
  private slidePointerId: number | null = null;

  constructor(private readonly scene: Phaser.Scene) {
    const keyboard = scene.input.keyboard;
    if (!keyboard) {
      throw new Error("InputSystem requires the Phaser keyboard plugin.");
    }

    this.cursors = keyboard.createCursorKeys();
    this.space = keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    this.p = keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.P);
    this.esc = keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ESC);

    scene.input.on("pointerdown", this.handlePointerDown, this);
    scene.input.on("pointerup", this.handlePointerUp, this);
    keyboard.on("keydown", this.handleKeyDown);
    keyboard.on("keyup", this.handleKeyUp);
    scene.events.on(Phaser.Scenes.Events.PAUSE, this.reset, this);
    scene.events.on(Phaser.Scenes.Events.RESUME, this.reset, this);
    scene.events.once(Phaser.Scenes.Events.SHUTDOWN, this.destroy, this);
  }

  read(): InputSnapshot {
    const jumpPressed =
      Phaser.Input.Keyboard.JustDown(this.space) ||
      Phaser.Input.Keyboard.JustDown(this.cursors.up) ||
      this.keyboardJumpQueued ||
      this.touchJumpQueued;
    const slideDown = this.cursors.down.isDown || this.keyboardSlide || this.slidePointerId !== null;
    const pausePressed =
      Phaser.Input.Keyboard.JustDown(this.p) ||
      Phaser.Input.Keyboard.JustDown(this.esc) ||
      this.keyboardPauseQueued;

    this.keyboardJumpQueued = false;
    this.keyboardPauseQueued = false;
    this.touchJumpQueued = false;

    return {
      jumpPressed,
      slideDown,
      pausePressed,
    };
  }

  private handlePointerDown(pointer: Phaser.Input.Pointer): void {
    if (pointer.x < this.scene.scale.width / 2) {
      this.touchJumpQueued = true;
      return;
    }

    this.slidePointerId = pointer.id;
  }

  private handlePointerUp(pointer: Phaser.Input.Pointer): void {
    if (pointer.id === this.slidePointerId) {
      this.slidePointerId = null;
    }
  }

  reset(): void {
    this.keyboardJumpQueued = false;
    this.keyboardPauseQueued = false;
    this.keyboardSlide = false;
    this.touchJumpQueued = false;
    this.slidePointerId = null;
  }

  private readonly handleKeyDown = (event: KeyboardEvent): void => {
    if (event.repeat) {
      return;
    }

    if (event.code === "Space" || event.code === "ArrowUp") {
      this.keyboardJumpQueued = true;
      return;
    }

    if (event.code === "ArrowDown") {
      this.keyboardSlide = true;
      return;
    }

    if (event.code === "KeyP" || event.code === "Escape") {
      this.keyboardPauseQueued = true;
    }
  };

  private readonly handleKeyUp = (event: KeyboardEvent): void => {
    if (event.code === "ArrowDown") {
      this.keyboardSlide = false;
    }
  };

  private destroy(): void {
    this.scene.input.off("pointerdown", this.handlePointerDown, this);
    this.scene.input.off("pointerup", this.handlePointerUp, this);
    this.scene.input.keyboard?.off("keydown", this.handleKeyDown);
    this.scene.input.keyboard?.off("keyup", this.handleKeyUp);
    this.scene.events.off(Phaser.Scenes.Events.PAUSE, this.reset, this);
    this.scene.events.off(Phaser.Scenes.Events.RESUME, this.reset, this);
  }
}
