export type Order = {
  name: string;
  depth: number;
  owns: string;
  brief: string;
};

export const guards = [
  "A wick lights only when flowLife is less than or equal to zero.",
  "Letting go of the screen sets held to false.",
  "Every wick can be reached, and none sits inside a wall.",
];

const colony = {
  name: "queen",
  children: [
    { name: "flame", owns: "src/game/flame-draw.ts" },
    { name: "sound", owns: "src/game/fuse-audio.ts" },
    { name: "play", owns: "src/components/wick-game.tsx" },
    { name: "comb", owns: "src/game/run.ts" },
    { name: "hive", owns: "src/crew/vibe-crew.ts" },
  ],
};

export function field(): Order[] {
  return colony.children.map((c, i) => ({
    name: c.name,
    depth: 1,
    owns: c.owns,
    brief: c.name,
  }));
}
