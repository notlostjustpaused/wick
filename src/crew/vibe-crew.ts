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

// Story: five sealed rooms, last flame. Objective: light every wick. Keep the seconds.
export const purpose =
  "Keep the light. Score is seconds carried through five chambers.";
export const story =
  "Five sealed rooms. The light is almost gone. You are the last flame.";

const colony = {
  name: "queen",
  children: [
    {
      name: "flame",
      owns: "src/game/flame-draw.ts",
      brief: "Teardrop brass-and-rust flame.",
    },
    {
      name: "sound",
      owns: "src/game/fuse-audio.ts",
      brief: "Fuse tick that tightens as time runs out.",
    },
    {
      name: "play",
      owns: "src/components/wick-game.tsx",
      brief: "Play loop, residuals, sparks, motes, kept HUD, purpose copy.",
    },
    {
      name: "comb",
      owns: "src/game/run.ts",
      brief: "Five chambers, honest drafts, embers.",
    },
    {
      name: "hive",
      owns: "src/crew/vibe-crew.ts",
      brief: "Guards and purpose.",
    },
  ],
};

export function field(): Order[] {
  return colony.children.map((c) => ({
    name: c.name,
    depth: 1,
    owns: c.owns,
    brief: c.brief,
  }));
}
