export type JellyKind = "yellow" | "pink" | "energy" | "magnet";

export type JellySpawn = {
  kind: JellyKind;
  x: number;
  y: number;
};

export const jellyPatterns: JellySpawn[][] = [
  [
    { kind: "yellow", x: 0, y: 470 },
    { kind: "yellow", x: 58, y: 438 },
    { kind: "yellow", x: 116, y: 406 },
    { kind: "pink", x: 174, y: 374 },
  ],
  [
    { kind: "yellow", x: 0, y: 520 },
    { kind: "pink", x: 64, y: 520 },
    { kind: "yellow", x: 128, y: 520 },
    { kind: "energy", x: 192, y: 490 },
  ],
  [
    { kind: "yellow", x: 0, y: 350 },
    { kind: "yellow", x: 62, y: 350 },
    { kind: "magnet", x: 124, y: 330 },
    { kind: "pink", x: 186, y: 350 },
  ],
  [
    { kind: "energy", x: 0, y: 455 },
    { kind: "yellow", x: 70, y: 415 },
    { kind: "yellow", x: 140, y: 455 },
    { kind: "pink", x: 210, y: 415 },
    { kind: "magnet", x: 280, y: 455 },
  ],
];
