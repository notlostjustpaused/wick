import { useEffect, useRef, useState } from "react";
import { drawFlame } from "@/game/flame-draw";
import { field } from "@/crew/vibe-crew";
import { createFuseAudio } from "@/game/fuse-audio";
import { hitsObstacle } from "@/game/room-2";
import { run } from "@/game/run";
import { todayMod } from "@/game/today";
import { READY, PURPOSE, winLine, lossLine } from "@/game/story";

type Phase = "ready" | "play" | "lit" | "out";
const RADIUS = 12;

export function WickGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<Phase>("ready");
  const [best, setBest] = useState<number | null>(null);
  const [result, setResult] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem("wick-v2");
      if (!raw) return;
      const parsed = JSON.parse(raw) as { best?: number };
      if (typeof parsed.best === "number") setBest(parsed.best);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || phase !== "play") return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const audio = createFuseAudio();
    try {
      audio.start();
    } catch {
      /* ok */
    }

    const today = todayMod();
    let width = 1,
      height = 1,
      roomIndex = 0;
    let fuse = run[0].fuse,
      fuseCap = run[0].fuse,
      bank = 0,
      carry = 0;
    let emberLeft = true;
    const flame = { x: 0, y: 0, vx: 0, vy: 0 };
    const aim = { x: 0, y: 0 };
    let held = false,
      elapsed = 0,
      last = performance.now(),
      raf = 0,
      placed = false;
    let flowLife = 0;
    let flare = 0;
    let ring = 0;
    let titleFade = 1.4;
    let deathHold = 0;
    const smoke: { x: number; y: number; life: number; seed: number }[] = [];
    const residuals: { x: number; y: number; age: number }[] = [];
    const sparks: { x: number; y: number; vx: number; vy: number; life: number }[] = [];
    const motes: { x: number; y: number; life: number; seed: number }[] = [];
    const swarm = field().map((order, i) => ({
      name: order.name,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      warm: i % 2 === 0,
    }));

    const fit = () => {
      const rect = canvas.getBoundingClientRect();
      const nextW = rect.width,
        nextH = rect.height;
      if (nextW < 32 || nextH < 32) return;
      width = nextW;
      height = nextH;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!placed) {
        place();
        placed = true;
      }
    };

    const place = () => {
      const room = run[roomIndex];
      const spawn = room.spawn(width, height);
      flame.x = spawn.x;
      flame.y = spawn.y;
      flame.vx = 0;
      flame.vy = 0;
      aim.x = flame.x;
      aim.y = flame.y;
      fuseCap = Math.max(8, room.fuse + today.fuseAdd);
      fuse = fuseCap + carry;
      carry = 0;
      emberLeft = room.ember != null || room.id === "last";
      titleFade = 1.4;
      if (roomIndex === 0) {
        residuals.length = 0;
        smoke.length = 0;
        sparks.length = 0;
        motes.length = 0;
        bank = 0;
        deathHold = 0;
      }
      for (let i = 0; i < swarm.length; i++) {
        const turn = (i / swarm.length) * Math.PI * 2;
        swarm[i].x = flame.x + Math.cos(turn) * 22;
        swarm[i].y = flame.y + Math.sin(turn) * 22;
      }
    };

    const burstSparks = (x: number, y: number, n: number) => {
      for (let i = 0; i < n && sparks.length < 64; i++) {
        const a = Math.random() * Math.PI * 2;
        const s = 40 + Math.random() * 90;
        sparks.push({
          x,
          y,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s,
          life: 0.35 + Math.random() * 0.25,
        });
      }
    };

    const point = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      aim.x = clientX - rect.left;
      aim.y = clientY - rect.top;
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      held = true;
      point(e.clientX, e.clientY);
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        /* ok */
      }
    };
    const onMove = (e: PointerEvent) => {
      if (held) point(e.clientX, e.clientY);
    };
    const onUp = () => {
      held = false;
    };

    fit();
    canvas.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    window.addEventListener("resize", fit);

    const frame = (now: number) => {
      if (!placed) {
        fit();
        raf = requestAnimationFrame(frame);
        return;
      }
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      elapsed += dt;
      if (flare > 0) flare = Math.max(0, flare - dt * 3.2);
      if (ring > 0) ring = Math.max(0, ring - dt * 1.8);
      if (titleFade > 0) titleFade = Math.max(0, titleFade - dt * 0.85);

      if (deathHold > 0) {
        deathHold -= dt;
        ctx.fillStyle = `rgba(12,13,12,${0.55 + (1 - Math.max(0, deathHold) / 0.55) * 0.35})`;
        ctx.fillRect(0, 0, width, height);
        if (deathHold <= 0) {
          setPhase("out");
          return;
        }
        raf = requestAnimationFrame(frame);
        return;
      }

      const room = run[roomIndex];
      const blocks = room.obstacles(width, height);
      if (hitsObstacle(flame.x, flame.y, RADIUS, blocks)) {
        const spawn = room.spawn(width, height);
        flame.x = spawn.x;
        flame.y = spawn.y;
        flame.vx = 0;
        flame.vy = 0;
      }
      const dx = aim.x - flame.x,
        dy = aim.y - flame.y;
      if (held) {
        flame.vx += dx * 6.5 * dt;
        flame.vy += dy * 6.5 * dt;
        const settle = Math.exp(-2.8 * dt);
        flame.vx *= settle;
        flame.vy *= settle;
      } else {
        const drag = Math.exp(-1.1 * dt);
        flame.vx *= drag;
        flame.vy *= drag;
        if (Math.hypot(flame.vx, flame.vy) < 8) {
          flame.vx = 0;
          flame.vy = 0;
        }
      }
      const speed = Math.hypot(flame.vx, flame.vy);
      if (speed > 320) {
        flame.vx *= 320 / speed;
        flame.vy *= 320 / speed;
      }
      const pad = 24;
      const tryX = Math.min(width - pad, Math.max(pad, flame.x + flame.vx * dt));
      const tryY = Math.min(height - pad, Math.max(pad, flame.y + flame.vy * dt));
      if (!hitsObstacle(tryX, flame.y, RADIUS, blocks)) flame.x = tryX;
      else flame.vx = 0;
      if (!hitsObstacle(flame.x, tryY, RADIUS, blocks)) flame.y = tryY;
      else flame.vy = 0;
      fuse -= dt;
      const drafts = [
        room.draft ? room.draft(width, height) : null,
        room.draft2 ? room.draft2(width, height) : null,
      ].filter(Boolean) as { x: number; y: number; r: number }[];
      let inDraft = false;
      for (const draft of drafts) {
        if (Math.hypot(draft.x - flame.x, draft.y - flame.y) < draft.r) {
          inDraft = true;
          fuse -= dt * 0.8;
          if (motes.length < 28 && Math.random() < 0.35) {
            const a = Math.random() * Math.PI * 2;
            const r = Math.random() * (draft.r * 0.85);
            motes.push({
              x: draft.x + Math.cos(a) * r,
              y: draft.y + Math.sin(a) * r,
              life: 0.6 + Math.random() * 0.5,
              seed: Math.random() * 10,
            });
          }
          break;
        }
      }
      audio.update(fuse, fuseCap);

      const emberPoint = emberLeft
        ? room.ember
          ? room.ember(width, height)
          : room.id === "last"
            ? { x: width * 0.78, y: height * 0.5 }
            : null
        : null;
      if (emberPoint && Math.hypot(emberPoint.x - flame.x, emberPoint.y - flame.y) < 22) {
        fuse = Math.min(fuseCap, Math.max(fuse, fuse + today.ember));
        emberLeft = false;
        flare = 1;
        burstSparks(emberPoint.x, emberPoint.y, 12);
      }

      for (let i = 0; i < swarm.length; i++) {
        const bee = swarm[i];
        const turn = (i / swarm.length) * Math.PI * 2 + elapsed * 0.7;
        const tx = flame.x + Math.cos(turn) * (18 + (i % 3) * 4);
        const ty = flame.y + Math.sin(turn) * (18 + (i % 3) * 4);
        bee.vx += (tx - bee.x) * 4 * dt;
        bee.vy += (ty - bee.y) * 4 * dt;
        bee.vx *= Math.exp(-3 * dt);
        bee.vy *= Math.exp(-3 * dt);
        bee.x += bee.vx * dt;
        bee.y += bee.vy * dt;
      }

      const wick = room.wick(width, height);
      const reached =
        flowLife <= 0 && Math.hypot(wick.x - flame.x, wick.y - flame.y) < 28;

      ctx.fillStyle = "#0c0d0c";
      ctx.fillRect(0, 0, width, height);
      const glowR = 64 + fuse * 5 + flare * 28;
      const light = ctx.createRadialGradient(
        flame.x,
        flame.y,
        8,
        flame.x,
        flame.y,
        glowR,
      );
      light.addColorStop(0, `rgba(196,165,116,${0.55 + flare * 0.25})`);
      light.addColorStop(1, "rgba(12,13,12,0)");
      ctx.fillStyle = light;
      ctx.fillRect(0, 0, width, height);
      ctx.strokeStyle = "#2a2c27";
      ctx.strokeRect(16, 16, width - 32, height - 32);
      ctx.fillStyle = "#3a3428";
      ctx.strokeStyle = "#c4a574";
      for (const block of blocks) {
        ctx.fillRect(block.x, block.y, block.w, block.h);
        ctx.strokeRect(block.x, block.y, block.w, block.h);
      }
      for (const d of drafts) {
        const hot = Math.hypot(d.x - flame.x, d.y - flame.y) < d.r;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = hot
          ? "rgba(143,168,138,0.16)"
          : "rgba(143,168,138,0.07)";
        ctx.fill();
      }
      if (emberPoint) {
        ctx.fillStyle = "#e6e3d8";
        ctx.beginPath();
        ctx.arc(emberPoint.x, emberPoint.y, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      for (const mark of residuals) {
        mark.age = Math.min(1, mark.age + dt * 2.4);
        const a = 0.2 + 0.35 * mark.age;
        const glow = ctx.createRadialGradient(mark.x, mark.y, 1, mark.x, mark.y, 14);
        glow.addColorStop(0, `rgba(196,165,116,${a})`);
        glow.addColorStop(1, "rgba(196,165,116,0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(mark.x, mark.y, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(230,227,216,${0.55 * mark.age})`;
        ctx.beginPath();
        ctx.arc(mark.x, mark.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = smoke.length - 1; i >= 0; i--) {
        const w = smoke[i];
        w.life -= dt;
        if (w.life <= 0) {
          smoke.splice(i, 1);
          continue;
        }
        const age = 1.1 - w.life;
        const curl = Math.sin(age * 5 + w.seed) * 6;
        ctx.fillStyle = `rgba(230,227,216,${Math.min(0.28, w.life * 0.25)})`;
        ctx.beginPath();
        ctx.ellipse(
          w.x + curl,
          w.y - age * 28,
          2.2 + age * 2.4,
          3.5 + age,
          0,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
      for (let i = motes.length - 1; i >= 0; i--) {
        const m = motes[i];
        m.life -= dt;
        if (m.life <= 0) {
          motes.splice(i, 1);
          continue;
        }
        const drift = Math.sin(elapsed * 2 + m.seed) * 8;
        ctx.fillStyle = `rgba(143,168,138,${Math.min(0.35, m.life * 0.4)})`;
        ctx.beginPath();
        ctx.arc(m.x + drift * 0.15, m.y - (0.7 - m.life) * 12, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life -= dt;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vx *= Math.exp(-2 * dt);
        s.vy *= Math.exp(-2 * dt);
        ctx.fillStyle = `rgba(230,227,216,${Math.min(0.9, s.life * 2)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      if (ring > 0) {
        const t = 1 - ring;
        ctx.strokeStyle = `rgba(196,165,116,${0.55 * ring})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(wick.x, wick.y - 18, 6 + t * 22, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = "#c4a574";
      ctx.fillRect(wick.x - 2, wick.y - 18, 4, 28);
      ctx.beginPath();
      ctx.arc(wick.x, wick.y - 20, 4, 0, Math.PI * 2);
      ctx.fill();
      {
        const thin = Math.max(
          0,
          Math.min(1, 1 - fuse / Math.max(0.001, fuseCap)),
        );
        if (thin > 0.55) {
          const strength = (thin - 0.55) / 0.45;
          const edge = ctx.createRadialGradient(
            width * 0.5,
            height * 0.5,
            Math.min(width, height) * (0.42 - strength * 0.12),
            width * 0.5,
            height * 0.5,
            Math.max(width, height) * 0.72,
          );
          edge.addColorStop(0, "rgba(12,13,12,0)");
          edge.addColorStop(1, `rgba(12,13,12,${0.18 + strength * 0.38})`);
          ctx.fillStyle = edge;
          ctx.fillRect(0, 0, width, height);
        }
      }
      drawFlame(ctx, flame.x, flame.y, elapsed);
      for (const bee of swarm) {
        ctx.fillStyle = bee.warm
          ? "rgba(193,123,107,0.8)"
          : "rgba(230,227,216,0.75)";
        ctx.beginPath();
        ctx.arc(bee.x, bee.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      {
        const thin = Math.max(0, Math.min(1, 1 - fuse / Math.max(0.001, fuseCap)));
        const r = Math.round(196 + (143 - 196) * thin);
        const g = Math.round(165 + (168 - 165) * thin);
        const b = Math.round(116 + (138 - 116) * thin);
        ctx.fillStyle = `rgb(${r},${g},${b})`;
      }
      ctx.font = "12px IBM Plex Mono, monospace";
      ctx.textAlign = "left";
      ctx.fillText(`${Math.max(0, fuse).toFixed(1)}s`, 24, 36);
      ctx.fillStyle = "#8a877c";
      ctx.fillText(`${roomIndex + 1}/${run.length}`, 24, 52);
      if (bank > 0) {
        ctx.fillText(`kept ${bank.toFixed(1)}s`, 24, 68);
      }
      {
        const ta = titleFade > 0 ? Math.min(1, titleFade / 1.4) : 0;
        ctx.fillStyle = `rgba(110,107,98,${0.4 + ta * 0.5})`;
        ctx.font = "11px IBM Plex Mono, monospace";
        ctx.textAlign = "center";
        ctx.fillText(room.title, width * 0.5, 36);
        if (ta > 0.05 && room.line) {
          ctx.fillStyle = `rgba(138,135,124,${ta * 0.85})`;
          ctx.font = "10px IBM Plex Mono, monospace";
          const maxW = width - 48;
          const words = room.line.split(" ");
          let line1 = "";
          let line2 = "";
          for (const w of words) {
            const trial = line1 ? line1 + " " + w : w;
            if (ctx.measureText(trial).width < maxW) line1 = trial;
            else line2 = line2 ? line2 + " " + w : w;
          }
          ctx.fillText(line1, width * 0.5, 52);
          if (line2) ctx.fillText(line2, width * 0.5, 66);
        }
      }

      if (reached) {
        const leftover = Math.max(0, fuse);
        bank += leftover;
        residuals.push({ x: wick.x, y: wick.y - 18, age: 0 });
        for (let i = 0; i < 3; i++)
          smoke.push({
            x: wick.x,
            y: wick.y - 22,
            life: 1.1,
            seed: i * 2.1,
          });
        ring = 1;
        burstSparks(wick.x, wick.y - 18, 8);
        try {
          audio.light();
        } catch {
          /* ok */
        }
        carry = leftover >= fuseCap * 0.5 ? 1 : 0;
        flowLife = 0.4;
        if (roomIndex < run.length - 1) {
          roomIndex += 1;
          place();
        } else {
          const kept = bank;
          setResult(winLine(kept));
          setBest((b) => {
            const next = b == null ? kept : Math.max(b, kept);
            try {
              localStorage.setItem(
                "wick-v2",
                JSON.stringify({ version: 2, best: next }),
              );
            } catch {
              /* ok */
            }
            return next;
          });
          setPhase("lit");
          return;
        }
      } else if (fuse <= 0) {
        setResult(lossLine(room.title));
        try {
          audio.extinguish();
        } catch {
          /* ok */
        }
        deathHold = 0.55;
        raf = requestAnimationFrame(frame);
        return;
      }
      if (flowLife > 0) flowLife -= dt;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("resize", fit);
      audio.stop();
    };
  }, [phase]);

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-bg text-ink">
      <canvas
        ref={canvasRef}
        className="h-full w-full touch-none"
        aria-label="Wick"
      />
      <p className="pointer-events-none absolute top-4 left-4 text-xs tracking-widest text-muted uppercase">
        Wick
      </p>
      {phase !== "play" ? (
        <div className="absolute inset-0 flex items-center justify-center bg-bg/80 px-4">
          <div className="w-full max-w-sm text-center">
            <h1 className="font-display text-5xl text-ink italic">Wick</h1>
            <p className="mt-3 text-pretty text-sm leading-relaxed text-muted">
              {phase === "ready"
                ? `${READY} Hold to steer, let go and it coasts. ${todayMod().label}`
                : phase === "lit"
                  ? result
                  : result}
            </p>
            {phase === "ready" ? (
              <p className="mt-2 text-xs text-muted">{PURPOSE}</p>
            ) : null}
            {best != null ? (
              <p className="mt-2 text-xs text-muted tabular-nums">
                Best {best.toFixed(1)}s kept
              </p>
            ) : null}
            <button
              type="button"
              className="press mt-6 h-11 rounded-lg bg-brass px-6 text-sm text-bg"
              onClick={() => setPhase("play")}
            >
              {phase === "ready" ? "Light it" : "Again"}
            </button>
          </div>
        </div>
      ) : null}
    </main>
  );
}
