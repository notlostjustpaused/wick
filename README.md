# Wick

Five sealed rooms. You are the last flame. Your life is a fuse.

## Play

**Primary URL:** https://notlostjustpaused.github.io/wick/

One-time setup (you):
1. Open https://github.com/notlostjustpaused/wick/settings/pages
2. Under **Build and deployment → Source**, choose **GitHub Actions**
3. Wait for the `github-pages` workflow to finish (Actions tab)

After that, every push to `main` rebuilds and publishes. No Netlify step.

Netlify (`https://wick-geov.netlify.app`) is secondary: agent credits and the upload queue keep getting stuck. Do not rely on it for new builds.

## Local

```bash
npm install
npm run dev
```

## Source

| Path | Role |
|------|------|
| `src/game/story.ts` | Story, player copy, chamber names |
| `src/components/wick-game.tsx` | Play loop |
| `src/game/run.ts` | Five chambers |
| `src/game/flame-draw.ts` | Flame art |
| `src/game/fuse-audio.ts` | Fuse / light / extinguish |
| `src/crew/vibe-crew.ts` | Colony / guards |

Guards: wick lights only when `flowLife <= 0`; release sets `held = false`; every wick reachable and outside walls.
