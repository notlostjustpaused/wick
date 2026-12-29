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

// Purpose comes from story.ts. The game serves the story.
export { PURPOSE as purpose, READY as story } from "@/game/story";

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
      brief: "Play loop. All player copy comes from story.ts.",
    },
    {
      name: "comb",
      owns: "src/game/run.ts",
      brief: "Five chambers named from the story.",
    },
    {
      name: "story",
      owns: "src/game/story.ts",
      brief: "Complete story, purpose, win, loss, chamber names.",
    },
    {
      name: "hive",
      owns: "src/crew/vibe-crew.ts",
      brief: "Guards. Purpose imported from story.",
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
