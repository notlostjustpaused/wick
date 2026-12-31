import type { Rect } from "@/game/room-2";
import { CHAMBERS } from "@/game/story";

export type RunRoom = {
  id: string;
  /** Story place name shown during the run */
  title: string;
  /** One-line lore under the title on enter */
  line: string;
  fuse: number;
  spawn: (width: number, height: number) => { x: number; y: number };
  wick: (width: number, height: number) => { x: number; y: number };
  obstacles: (width: number, height: number) => Rect[];
  ember: ((width: number, height: number) => { x: number; y: number }) | null;
  draft: ((width: number, height: number) => { x: number; y: number; r: number }) | null;
  /** Optional second draft (cross hall, etc.) */
  draft2?: ((width: number, height: number) => { x: number; y: number; r: number }) | null;
};

function gapBar(width: number, y: number, gapX: number, gap: number): Rect[] {
  return [
    { x: 28, y, w: gapX - 28, h: 18 },
    { x: gapX + gap, y, w: width - 28 - (gapX + gap), h: 18 },
  ].filter((rect) => rect.w > 12 && rect.h > 8);
}

function verticalGap(
  height: number,
  x: number,
  gapY: number,
  gap: number,
): Rect[] {
  return [
    { x, y: 0, w: 18, h: Math.max(20, gapY) },
    { x, y: gapY + gap, w: 18, h: Math.max(20, height - (gapY + gap)) },
  ];
}

export const run: RunRoom[] = [
  {
    id: CHAMBERS[0].id,
    title: CHAMBERS[0].title,
    line: CHAMBERS[0].line,
    fuse: 16,
    spawn: (width, height) => ({ x: width * 0.22, y: height * 0.74 }),
    wick: (width, height) => ({ x: width * 0.78, y: height * 0.28 }),
    obstacles: () => [],
    ember: null,
    draft: null,
  },
  {
    id: CHAMBERS[1].id,
    title: CHAMBERS[1].title,
    line: CHAMBERS[1].line,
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
    id: CHAMBERS[2].id,
    title: CHAMBERS[2].title,
    line: CHAMBERS[2].line,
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
    id: CHAMBERS[3].id,
    title: CHAMBERS[3].title,
    line: CHAMBERS[3].line,
    fuse: 13,
    spawn: (width, height) => ({ x: width * 0.24, y: height * 0.76 }),
    wick: (width, height) => ({ x: width * 0.76, y: height * 0.2 }),
    obstacles: (width, height) => {
      const barX = width * 0.5 - 9;
      return verticalGap(height, barX, height * 0.4, 110);
    },
    ember: (width, height) => ({ x: width * 0.74, y: height * 0.7 }),
    draft: (width, height) => ({
      x: width * 0.28,
      y: height * 0.62,
      r: Math.min(40, width * 0.1),
    }),
  },
  {
    id: CHAMBERS[4].id,
    title: CHAMBERS[4].title,
    line: CHAMBERS[4].line,
    fuse: 14,
    spawn: (width, height) => ({ x: width * 0.18, y: height * 0.82 }),
    wick: (width, height) => ({ x: width * 0.82, y: height * 0.16 }),
    obstacles: (width, height) => {
      const midX = width * 0.5 - 9;
      return [
        ...gapBar(width, height * 0.55, width * 0.35, 100),
        ...verticalGap(height, midX, height * 0.28, 100),
      ];
    },
    ember: (width, height) => ({ x: width * 0.72, y: height * 0.72 }),
    draft: (width, height) => ({
      x: width * 0.32,
      y: height * 0.32,
      r: Math.min(38, width * 0.1),
    }),
    draft2: (width, height) => ({
      x: width * 0.68,
      y: height * 0.58,
      r: Math.min(36, width * 0.09),
    }),
  },
  {
    id: CHAMBERS[5].id,
    title: CHAMBERS[5].title,
    line: CHAMBERS[5].line,
    fuse: 13,
    spawn: (width, height) => ({ x: width * 0.2, y: height * 0.84 }),
    wick: (width, height) => ({ x: width * 0.8, y: height * 0.14 }),
    obstacles: (width, height) => [
      ...gapBar(width, height * 0.68, width * 0.28, 96),
      ...gapBar(width, height * 0.4, width * 0.55, 96),
    ],
    ember: null,
    draft: (width, height) => ({
      x: width * 0.55,
      y: height * 0.54,
      r: Math.min(40, width * 0.1),
    }),
  },
  {
    id: CHAMBERS[6].id,
    title: CHAMBERS[6].title,
    line: CHAMBERS[6].line,
    fuse: 12,
    spawn: (width, height) => ({ x: width * 0.5, y: height * 0.86 }),
    wick: (width, height) => ({ x: width * 0.5, y: height * 0.14 }),
    obstacles: (width, height) => {
      const lane = Math.min(100, width * 0.28);
      const left = width * 0.5 - lane / 2;
      return [
        { x: 28, y: height * 0.55, w: left - 28, h: 16 },
        { x: left + lane, y: height * 0.55, w: width - 28 - (left + lane), h: 16 },
        { x: 28, y: height * 0.35, w: left - 28 + 18, h: 16 },
        {
          x: left + lane - 18,
          y: height * 0.35,
          w: width - 28 - (left + lane - 18),
          h: 16,
        },
      ].filter((r) => r.w > 12);
    },
    ember: (width, height) => ({ x: width * 0.5, y: height * 0.45 }),
    draft: (width, height) => ({
      x: width * 0.5,
      y: height * 0.68,
      r: Math.min(34, width * 0.09),
    }),
  },
  {
    id: CHAMBERS[7].id,
    title: CHAMBERS[7].title,
    line: CHAMBERS[7].line,
    fuse: 14,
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
