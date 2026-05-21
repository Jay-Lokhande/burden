import { isBurnSoundEnabled } from "@/lib/burn";

let audioContext: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!isBurnSoundEnabled()) return null;

  if (!audioContext) {
    audioContext = new AudioContext();
  }

  return audioContext;
}

/** Soft, calm release tone — only plays when sound is explicitly enabled */
export function playBurnSound(): void {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.exponentialRampToValueAtTime(0.06, now + 0.4);
  master.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);
  master.connect(ctx.destination);

  const osc = ctx.createOscillator();
  osc.type = "sine";
  osc.frequency.setValueAtTime(180, now);
  osc.frequency.exponentialRampToValueAtTime(90, now + 1.8);

  const oscGain = ctx.createGain();
  oscGain.gain.setValueAtTime(0.12, now);
  osc.connect(oscGain);
  oscGain.connect(master);

  const bufferSize = ctx.sampleRate * 0.5;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * 0.15;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(400, now);
  filter.frequency.exponentialRampToValueAtTime(120, now + 1.5);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.04, now);
  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(master);

  osc.start(now);
  noise.start(now);
  osc.stop(now + 2.3);
  noise.stop(now + 2.3);

  if (ctx.state === "suspended") {
    void ctx.resume();
  }
}
