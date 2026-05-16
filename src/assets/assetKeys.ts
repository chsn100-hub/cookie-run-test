export const AssetKeys = {
  images: {
    playerRun: "ginger-bun-run",
    playerJump: "ginger-bun-jump",
    playerSlide: "ginger-bun-slide",
    jellyYellow: "jelly-yellow",
    jellyPink: "jelly-pink",
    jellyEnergy: "jelly-energy",
    jellyMagnet: "jelly-magnet",
  },
  audio: {
    bgm: "candy-forest-loop",
    jump: "jump",
    slide: "slide",
    collectJelly: "collect-jelly",
    hit: "hit",
    gameOver: "game-over",
    button: "button",
  },
} as const;

export const AssetPaths = {
  images: {
    playerRun: "/assets/images/characters/ginger-bun-run.png",
    playerJump: "/assets/images/characters/ginger-bun-jump.png",
    playerSlide: "/assets/images/characters/ginger-bun-slide.png",
    jellyYellow: "/assets/images/items/jelly-yellow.png",
    jellyPink: "/assets/images/items/jelly-pink.png",
    jellyEnergy: "/assets/images/items/jelly-energy.png",
    jellyMagnet: "/assets/images/items/jelly-magnet.png",
  },
  audio: {
    bgm: "/assets/audio/bgm/candy-forest-loop.mp3",
    jump: "/assets/audio/sfx/jump.wav",
    slide: "/assets/audio/sfx/slide.wav",
    collectJelly: "/assets/audio/sfx/collect-jelly.wav",
    hit: "/assets/audio/sfx/hit.wav",
    gameOver: "/assets/audio/sfx/game-over.wav",
    button: "/assets/audio/sfx/button.wav",
  },
} as const;
