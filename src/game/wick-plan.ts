export type WickPiece = {
  id: string;
  kind: "room" | "sound" | "art" | "feel" | "goal";
  done: boolean;
  note: string;
};

// Goal: the five-chamber run stands.
// Purpose: keep the light — seconds kept are time carried through five rooms.
export const wickPlan: WickPiece[] = [
  {
    id: "goal-stand",
    kind: "goal",
    done: false,
    note: "The five-chamber run stands: readable deaths, earned lights, pressure felt before it is final.",
  },
  {
    id: "purpose-keep",
    kind: "goal",
    done: true,
    note: "Purpose: keep the light. Score is seconds carried through five rooms. Copy and HUD say so.",
  },
  {
    id: "story-objective",
    kind: "goal",
    done: true,
    note: "Story: five sealed rooms, last flame. Objective: light every wick before the fuse dies. Chamber titles during run.",
  },
  {
    id: "room-1",
    kind: "room",
    done: true,
    note: "One dark room. The flame follows the pointer. Reach the wick before it dies.",
  },
  {
    id: "fuse-sound",
    kind: "sound",
    note: "Soft tick. About 0.7s apart when the fuse is full, about 0.12s when it is almost gone.",
    done: true,
  },
  {
    id: "room-2",
    kind: "room",
    note: "A bar across the middle with one gap. Slip through, then reach the wick.",
    done: true,
  },
  {
    id: "flame-art",
    kind: "art",
    note: "A small teardrop flame in brass and rust that flickers.",
    done: true,
  },
  {
    id: "cold-draft",
    kind: "room",
    note: "A sage patch. The fuse burns faster while the flame is inside it.",
    done: true,
  },
  {
    id: "carried-second",
    kind: "room",
    note: "Light a wick with half the fuse left and the next chamber starts one second higher.",
    done: true,
  },
  {
    id: "last-ember",
    kind: "room",
    note: "The last chamber hides an ember once that piece is earned.",
    done: true,
  },
  {
    id: "smoke-curl",
    kind: "feel",
    done: true,
    note: "Faint smoke curls rise from each newly lit wick.",
  },
  {
    id: "wick-residual",
    kind: "feel",
    done: true,
    note: "Lit wicks leave a soft residual mark for the rest of the run so the room remembers progress.",
  },
  {
    id: "ember-spark",
    kind: "feel",
    done: true,
    note: "Collecting an ember kicks a short spark burst and a flare pulse.",
  },
  {
    id: "draft-motes",
    kind: "feel",
    done: true,
    note: "Cold drafts shed sage motes while the flame is inside them.",
  },
  {
    id: "pressure-vignette",
    kind: "feel",
    done: true,
    note: "When the fuse is thin, the room edges tighten. Feel only — fuse math unchanged.",
  },
  {
    id: "last-draft-honest",
    kind: "room",
    done: true,
    note: "Last chamber draft sits left of center so one path through the gaps stays warmer.",
  },
  {
    id: "wick-ring",
    kind: "feel",
    done: true,
    note: "Lighting a wick throws a short brass ring so the earn is visible.",
  },
  {
    id: "kept-hud",
    kind: "feel",
    done: true,
    note: "During the run, banked seconds show as kept so the purpose stays in view.",
  },
];
