export type Rect = { x: number; y: number; w: number; h: number };

export type Room = {
  id: string;
  spawn: (width: number, height: number) => { x: number; y: number };
  wick: (width: number, height: number) => { x: number; y: number };
  obstacles: (width: number, height: number) => Rect[];
};

export const room1: Room = {
  id: "room-1",
  spawn: (width, height) => ({ x: width * 0.18, y: height * 0.72 }),
  wick: (width, height) => ({ x: width * 0.8, y: height * 0.28 }),
  obstacles: () => [],
};

export const room2: Room = {
  id: "room-2",
  spawn: (width, height) => ({ x: width * 0.18, y: height * 0.78 }),
  wick: (width, height) => ({ x: width * 0.82, y: height * 0.22 }),
  obstacles: (width, height) => {
    const barY = height * 0.48;
    const gap = 80;
    const gapX = width * 0.42;
    const rightX = gapX + gap;
    return [
      { x: 28, y: barY, w: Math.max(40, gapX - 28), h: 18 },
      { x: rightX, y: barY, w: Math.max(40, width - 28 - rightX), h: 18 },
    ];
  },
};

export const rooms: Room[] = [room1, room2];

export function hitsObstacle(x: number, y: number, radius: number, rects: Rect[]) {
  for (const rect of rects) {
    const cx = Math.min(Math.max(x, rect.x), rect.x + rect.w);
    const cy = Math.min(Math.max(y, rect.y), rect.y + rect.h);
    const dx = x - cx;
    const dy = y - cy;
    if (dx * dx + dy * dy < radius * radius) return true;
  }
  return false;
}
