/**
 * WICK — complete story and purpose.
 * The game is built to serve this. Copy, score, win, and loss all come from here.
 */

export const TITLE = "Wick";

/**
 * Complete story.
 *
 * When the outer world went cold, five rooms were sealed with the last of the heat.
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
 * light all five before you die, and to bank as much warmth as the run allows.
 * The rooms will not thank you. They will only remember.
 */

export const STORY_LINES = [
  "When the outer world went cold, five rooms were sealed with the last of the heat.",
  "The people are gone. The wicks still answer to flame.",
  "You are the last flame that can still move. Your life is a fuse.",
  "Light each wick and the room remembers. Fail and that room is lost to the dark.",
  "There is no escape. The only victory is to keep what is still warm.",
] as const;

/** Short ready-screen body (fits the overlay). */
export const READY =
  "Five sealed rooms hold the last heat. You are the flame. Your life is a fuse. Light every wick before it dies. Seconds left when you light one are warmth the dark does not take.";

/** One-line purpose — what the player is actually doing. */
export const PURPOSE =
  "Keep the light. Score is seconds of warmth carried through five chambers.";

/** Win: all five wicks lit. */
export function winLine(kept: number): string {
  return `The rooms remember. ${kept.toFixed(1)}s of warmth kept.`;
}

/** Loss: fuse died before a wick. */
export const LOSS = "The fuse died. That room is dark.";

/** Chamber names — story places, not level labels. */
export const CHAMBERS = [
  { id: "open", title: "Where the seal held" },
  { id: "gate", title: "The failed gate" },
  { id: "offset", title: "The crooked passage" },
  { id: "thread", title: "The narrow hold" },
  { id: "last", title: "The last warmth" },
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
