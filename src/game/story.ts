/**
 * WICK — complete story and purpose.
 * The game is built to serve this. Copy, score, win, and loss all come from here.
 */

export const TITLE = "Wick";

/**
 * Complete story.
 *
 * When the outer world went cold, rooms were sealed with the last of the heat.
 * The people who lived there are gone. What remains is residual warmth —
 * held in wicks that still answer to flame.
 *
 * You are not a person. You are the last flame that can still move.
 * Your life is a fuse. While it burns you can cross a room, light a wick,
 * and make that chamber remember heat again. When the fuse ends, you end.
 * The rooms go dark for good.
 *
 * Each wick you light is a memory restored. The seconds left on your fuse
 * when you light it are seconds the dark does not take. Those seconds carry
 * into the next room as borrowed time. Cold drafts are places where the seal
 * failed — they burn you faster. Embers are scraps of old heat; take them
 * and your fuse lengthens once.
 *
 * There is no escape. The doors do not open outward. The only victory is to
 * light every sealed room before you die, and to bank as much warmth as the
 * run allows. The rooms will not thank you. They will only remember.
 */

export const STORY_LINES = [
  "When the outer world went cold, the rooms were sealed with the last of the heat.",
  "The people are gone. The wicks still answer to flame.",
  "You are the last flame that can still move. Your life is a fuse.",
  "Light each wick and the room remembers. Fail and that room is lost to the dark.",
  "There is no escape. The only victory is to keep what is still warm.",
] as const;

/** Short ready-screen body (fits the overlay). */
export const READY =
  "Sealed rooms hold the last heat. You are the flame. Your life is a fuse. Light every wick before it dies. Seconds left when you light one are warmth the dark does not take.";

/** One-line purpose — what the player is actually doing. */
export const PURPOSE =
  "Keep the light. Score is seconds of warmth carried through the sealed rooms.";

/** Win: all wicks lit. Tiered by warmth kept. */
export function winLine(kept: number): string {
  if (kept >= 40)
    return `The house holds. ${kept.toFixed(1)}s of warmth — more than the dark expected.`;
  if (kept >= 22)
    return `The rooms remember. ${kept.toFixed(1)}s of warmth kept.`;
  return `Barely enough. ${kept.toFixed(1)}s kept — but every wick is lit.`;
}

/** Loss: fuse died before a wick. Name the room so the failure is specific. */
export function lossLine(roomTitle: string): string {
  return `The fuse died in ${roomTitle}. That room is dark.`;
}

/** @deprecated use lossLine(roomTitle) */
export const LOSS = "The fuse died. That room is dark.";

/**
 * Chambers — story places, not level labels.
 * `line` is shown under the title on enter so each room feels written.
 */
export const CHAMBERS = [
  {
    id: "open",
    title: "Where the seal held",
    line: "The first room still keeps its heat. Learn the path before the cold finds you.",
  },
  {
    id: "gate",
    title: "The failed gate",
    line: "The seal cracked here. A cold draft waits in the open, and an ember still glows in the corner.",
  },
  {
    id: "offset",
    title: "The crooked passage",
    line: "Walls shifted when the cold came. The way through is no longer straight.",
  },
  {
    id: "thread",
    title: "The narrow hold",
    line: "Only a thin gap remains. Take the ember on the far side if you can still afford the time.",
  },
  {
    id: "cross",
    title: "The cross hall",
    line: "Two seals failed at once. Cross both drafts, or find the warmer line between them.",
  },
  {
    id: "twin",
    title: "The twin bars",
    line: "What used to be one door is two. Slip each gap. The wick is past both.",
  },
  {
    id: "squeeze",
    title: "The squeeze",
    line: "The corridor closed in. There is still a path — barely — if the fuse holds.",
  },
  {
    id: "last",
    title: "The last warmth",
    line: "The final wick. An ember of the old heat still waits. Light this and the house remembers.",
  },
] as const;

/** How mechanics map to story (for the hive, not the player). */
export const MECHANIC_STORY = {
  fuse: "Your life. When it ends, you end.",
  wick: "A memory of heat. Light it and the room remembers.",
  carry: "Seconds left at a light become borrowed time in the next room.",
  draft: "A place the seal failed. The cold burns faster there.",
  ember: "A scrap of old heat. Take it once and the fuse lengthens.",
  bank: "Total warmth kept. The only score that matters.",
} as const;
