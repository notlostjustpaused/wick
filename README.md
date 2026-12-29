# Wick

Five chambers. Sliding flame. Hold to steer, let go and it coasts. Light each wick before the fuse dies.

## Play

- **Local:** `npm install && npm run dev`
- **Build:** `npm run build` → static files in `dist/`

Deploy on Vercel: import this repo, framework preset Vite, output `dist`.

## Source

| Path | Role |
|------|------|
| `src/components/wick-game.tsx` | Play loop |
| `src/game/run.ts` | Five chambers |
| `src/game/flame-draw.ts` | Flame art |
| `src/game/fuse-audio.ts` | Fuse tick |
| `src/crew/vibe-crew.ts` | Colony / guards |

Guards: wick lights only when `flowLife <= 0`; release sets `held = false`; every wick reachable and outside walls.
