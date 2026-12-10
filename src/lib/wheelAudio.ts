export type WheelSound = "spin" | "tick" | "win";

type AudioWindow = Window & { webkitAudioContext?: typeof AudioContext };

let audioContext: AudioContext | null = null;

const getAudioContext = () => {
  if (!audioContext) {
    const Context =
      window.AudioContext || (window as AudioWindow).webkitAudioContext;
    if (!Context) throw new Error("Web Audio is not supported");
    audioContext = new Context();
  }
  return audioContext;
};

const playBlip = (
  ctx: AudioContext,
  frequency: number,
  gain: number,
  startOffset: number,
  duration: number
) => {
  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();
  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);
  oscillator.frequency.value = frequency;
  gainNode.gain.setValueAtTime(gain, ctx.currentTime + startOffset);
  gainNode.gain.exponentialRampToValueAtTime(
    0.01,
    ctx.currentTime + startOffset + duration
  );
  oscillator.start(ctx.currentTime + startOffset);
  oscillator.stop(ctx.currentTime + startOffset + duration);
};

export const playWheelSound = (type: WheelSound) => {
  try {
    const ctx = getAudioContext();
    if (type === "spin") {
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);
      oscillator.frequency.setValueAtTime(400, ctx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(
        100,
        ctx.currentTime + 0.3
      );
      gainNode.gain.setValueAtTime(0.4, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      oscillator.start();
      oscillator.stop(ctx.currentTime + 0.3);
    } else if (type === "tick") {
      playBlip(ctx, 800, 0.2, 0, 0.04);
    } else {
      [400, 500, 600, 800].forEach((frequency, i) => {
        playBlip(ctx, frequency, 0.2, i * 0.1, 0.3);
      });
    }
  } catch (error) {
    console.error("Audio error:", error);
  }
};
