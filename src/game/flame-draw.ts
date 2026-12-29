export function drawFlame(ctx: CanvasRenderingContext2D, x: number, y: number, time: number) {
  const sway = Math.sin(time * 9.5) * 1.15;
  const lift = Math.sin(time * 14.2) * 1.7;
  const belly = 1 + Math.sin(time * 9.2 + Math.PI) * 0.06;

  ctx.save();
  ctx.translate(x + sway * 0.45, y);
  ctx.globalAlpha = 0.84 + 0.16 * (0.5 + 0.5 * Math.sin(time * 17.4)) * (0.5 + 0.5 * Math.sin(time * 9.1));

  const haloR = 26 * belly;
  const halo = ctx.createRadialGradient(0, -4 + lift * 0.2, 1, 0, -2, haloR);
  halo.addColorStop(0, "rgba(193, 123, 107, 0.45)");
  halo.addColorStop(0.55, "rgba(193, 123, 107, 0.14)");
  halo.addColorStop(1, "rgba(12, 13, 12, 0)");
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, -4, haloR, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(0, 13);
  ctx.bezierCurveTo(-12 * belly, 5, -8 - sway * 0.35, -8, sway * 0.55, -18 + lift);
  ctx.bezierCurveTo(8 - sway * 0.35, -8, 12 * belly, 5, 0, 13);
  ctx.fillStyle = "#c17b6b";
  ctx.fill();

  const lag = time - 0.09;
  const tongueSway = Math.sin(lag * 9.5) * 1.15;
  const tongueLift = Math.sin(lag * 14.2) * 1.7;
  const tongueBelly = 1 + Math.sin(lag * 18.4) * 0.06;

  ctx.beginPath();
  ctx.moveTo(0, 7);
  ctx.bezierCurveTo(-4.6 * tongueBelly, 1.5, -2.6, -5, tongueSway * 0.25, -11 + tongueLift * 0.45);
  ctx.bezierCurveTo(2.6, -5, 4.6 * tongueBelly, 1.5, 0, 7);
  ctx.fillStyle = "#e6e3d8";
  ctx.fill();

  const heart = 2 + Math.sin(lag * 6.4) * 0.32;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.globalAlpha = 0.1;
  ctx.beginPath();
  ctx.arc(tongueSway * 0.15, -3.2 + tongueLift * 0.16, heart, 0, Math.PI * 2);
  ctx.fillStyle = "#e6e3d8";
  ctx.fill();
  ctx.restore();

  ctx.restore();
}
