import type { Rect } from "@/game/room-2";

export type RunRoom = {
  id: string;
  /** Short chamber name shown during the run */
  title: string;
  fuse: number;
  spawn: (width: number, height: number) => { x: number; y: number };
  wick: (width: number, height: number) => { x: number; y: number };
  obstacles: (width: number, height: number) => Rect[];
  ember: ((width: number, height: number) => { x: number; y: number }) | null;
  draft: ((width: number, height: number) => { x: number; y: number; r: number }) | null;
};

function gapBar(width: number, y: number, gapX: number, gap: number): Rect[] {
  return [
    { x: 28, y, w: gapX - 28, h: 18 },
    { x: gapX + gap, y, w: width - 28 - (gapX + gap), h: 18 },
  ].filter((rect) => rect.w > 12 && rect.h > 8);
}

export const run: RunRoom[] = [
  {
    id: "open",
    title: "The first dark",
    fuse: 18,
    spawn: (width, height) => ({ x: width * 0.22, y: height * 0.74 }),
    wick: (width, height) => ({ x: width * 0.78, y: height * 0.28 }),
    obstacles: () => [],
    ember: null,
    draft: null,
  },
  {
    id: "gate",
    title: "The bar",
    fuse: 15,
    spawn: (width, height) => ({ x: width * 0.2, y: height * 0.78 }),
    wick: (width, height) => ({ x: width * 0.8, y: height * 0.22 }),
    obstacles: (width, height) => gapBar(width, height * 0.5, width * 0.5 - 55, 110),
    ember: (width, height) => ({ x: width * 0.22, y: height * 0.64 }),
    draft: (width, height) => ({
      x: width * 0.28,
      y: height * 0.36,
      r: Math.min(46, width * 0.12),
    }),
  },
  {
    id: "offset",
    title: "The offset",
    fuse: 14,
    spawn: (width, height) => ({ x: width * 0.22, y: height * 0.8 }),
    wick: (width, height) => ({ x: width * 0.78, y: height * 0.18 }),
    obstacles: (width, height) => {
      const open = 120;
      const span = width - 56 - open;
      if (span < 24) return [];
      return [
        { x: 28 + open, y: height * 0.64, w: span, h: 18 },
        { x: 28, y: height * 0.4, w: span, h: 18 },
      ];
    },
    ember: (width, height) => ({ x: 68, y: height * 0.52 }),
    draft: (width, height) => ({
      x: width * 0.62,
      y: height * 0.52,
      r: Math.min(42, width * 0.11),
    }),
  },
  {
    id: "thread",
    title: "The thread",
    fuse: 12,
    spawn: (width, height) => ({ x: width * 0.24, y: height * 0.76 }),
    wick: (width, height) => ({ x: width * 0.76, y: height * 0.2 }),
    obstacles: (width, height) => {
      const barX = width * 0.5 - 9;
      const gap = 110;
      const gapY = height * 0.4;
      return [
        { x: barX, y: 0, w: 18, h: Math.max(20, gapY) },
        { x: barX, y: gapY + gap, w: 18, h: Math.max(20, height - (gapY + gap)) },
      ];
    },
    ember: (width, height) => ({ x: width * 0.74, y: height * 0.7 }),
    draft: (width, height) => ({
      x: width * 0.28,
      y: height * 0.62,
      r: Math.min(40, width * 0.1),
    }),
  },
  {
    id: "last",
    title: "The last light",
    fuse: 13,
    spawn: (width, height) => ({ x: width * 0.3, y: height * 0.82 }),
    wick: (width, height) => ({ x: width * 0.26, y: height * 0.16 }),
    obstacles: (width, height) => {
      const gap = 110;
      return [
        ...gapBar(width, height * 0.64, 56, gap),
        ...gapBar(width, height * 0.38, width - 28 - gap - 48, gap),
      ];
    },
    ember: null,
    // Draft sits left of center so one honest path through the gaps stays warmer.
    draft: (width, height) => ({
      x: width * 0.38,
      y: height * 0.5,
      r: Math.min(40, width * 0.1),
    }),
  },
];
