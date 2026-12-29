export function createFuseAudio() {
  let ctx: AudioContext | null = null;
  let nextTick = 0;

  return {
    start() {
      if (!ctx) ctx = new AudioContext();
      void ctx.resume();
      nextTick = ctx.currentTime;
    },
    update(fuseLeft: number, fuseTotal: number) {
      if (!ctx) return;
      const safeTotal = fuseTotal > 0 ? fuseTotal : 1;
      const ratio = Math.max(0, Math.min(1, fuseLeft / safeTotal));
      const urgency = 1 - ratio;
      const interval = 0.12 + ratio * 0.58;
      const now = ctx.currentTime;
      if (now < nextTick) return;
      nextTick = now + interval;

      const peak = 0.028 + urgency * 0.022;
      const freq = 190 + urgency * 460;
      const body = ctx.createOscillator();
      const gain = ctx.createGain();
      body.type = "square";
      body.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(peak, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045 - urgency * 0.016);
      body.connect(gain);
      gain.connect(ctx.destination);
      body.start(now);
      body.stop(now + 0.08 - urgency * 0.04);
      body.onended = () => {
        body.disconnect();
        gain.disconnect();
      };

      const sinePeak = 0.014 * (1 - urgency);
      const sineCarry = urgency < 0.3 ? 0.05 * (1 - urgency / 0.3) : 0;
      if (sinePeak > 0.001) {
        const round = ctx.createOscillator();
        const roundGain = ctx.createGain();
        round.type = "sine";
        round.frequency.value = freq;
        roundGain.gain.setValueAtTime(0.0001, now);
        roundGain.gain.exponentialRampToValueAtTime(sinePeak, now + 0.014);
        roundGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07 + sineCarry);
        round.connect(roundGain);
        roundGain.connect(ctx.destination);
        round.start(now);
        round.stop(now + 0.09 + sineCarry);
        round.onended = () => {
          round.disconnect();
          roundGain.disconnect();
        };
      }

      if (urgency < 0.3) {
        const humPeak = 0.008 * (1 - urgency);
        if (humPeak > 0.001) {
          const hum = ctx.createOscillator();
          const humGain = ctx.createGain();
          hum.type = "sine";
          hum.frequency.value = freq / 2;
          humGain.gain.setValueAtTime(0.0001, now);
          humGain.gain.exponentialRampToValueAtTime(humPeak, now + 0.014);
          humGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07 + sineCarry);
          hum.connect(humGain);
          humGain.connect(ctx.destination);
          hum.start(now);
          hum.stop(now + 0.09 + sineCarry);
          hum.onended = () => {
            hum.disconnect();
            humGain.disconnect();
          };
        }
      }

      if (urgency > 0.15) {
        const click = ctx.createOscillator();
        const clickGain = ctx.createGain();
        click.type = "triangle";
        click.frequency.value = freq * 2.4;
        const clickPeak = 0.004 + urgency * 0.018;
        clickGain.gain.setValueAtTime(0.0001, now);
        clickGain.gain.exponentialRampToValueAtTime(clickPeak, now + 0.004);
        clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);
        click.connect(clickGain);
        clickGain.connect(ctx.destination);
        click.start(now);
        click.stop(now + 0.04);
        click.onended = () => {
          click.disconnect();
          clickGain.disconnect();
        };
      }
    },
    stop() {
      if (!ctx) return;
      const closing = ctx;
      ctx = null;
      void closing.close();
    },
  };
}
