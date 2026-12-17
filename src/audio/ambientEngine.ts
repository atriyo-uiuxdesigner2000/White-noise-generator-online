import { MixValues, SoundChannelId, SOUND_CHANNELS } from './types';

interface ChannelGraph {
  outputGain: GainNode;
  muted: boolean;
  level: number;
  baseScale: number;
}

/**
 * Generates a seamlessly loopable stereo AudioBuffer by crossfading the tail
 * back into the head over a short overlap window, preventing any loop clicks.
 */
function createSeamlessNoiseBuffer(
  ctx: AudioContext,
  durationSeconds: number,
  generator: (sampleIndex: number, channel: number, sampleRate: number) => number,
): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSeconds);
  const crossfadeSamples = Math.min(Math.floor(sampleRate * 0.12), Math.floor(length / 8));
  const buffer = ctx.createBuffer(2, length, sampleRate);

  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    const tailExtra = new Float32Array(crossfadeSamples);

    for (let i = 0; i < length; i++) {
      data[i] = generator(i, ch, sampleRate);
    }
    for (let i = 0; i < crossfadeSamples; i++) {
      tailExtra[i] = generator(length + i, ch, sampleRate);
    }

    // Crossfade end of extra tail with start of buffer for zero-seam looping
    for (let i = 0; i < crossfadeSamples; i++) {
      const t = i / crossfadeSamples;
      const fadeIn = Math.sin(t * Math.PI * 0.5);
      const fadeOut = Math.cos(t * Math.PI * 0.5);
      data[i] = data[i] * fadeIn + tailExtra[i] * fadeOut;
    }
  }

  return buffer;
}

function makeWhiteNoiseBuffer(ctx: AudioContext, durationSeconds: number): AudioBuffer {
  return createSeamlessNoiseBuffer(ctx, durationSeconds, () => (Math.random() * 2 - 1) * 0.45);
}

function makePinkNoiseBuffer(ctx: AudioContext, durationSeconds: number): AudioBuffer {
  // Paul Kellet's refined 7-pole pink noise filter per channel
  const b0 = [0, 0];
  const b1 = [0, 0];
  const b2 = [0, 0];
  const b3 = [0, 0];
  const b4 = [0, 0];
  const b5 = [0, 0];
  const b6 = [0, 0];

  return createSeamlessNoiseBuffer(ctx, durationSeconds, (_i, ch) => {
    const white = Math.random() * 2 - 1;
    b0[ch] = 0.99886 * b0[ch] + white * 0.0555179;
    b1[ch] = 0.99332 * b1[ch] + white * 0.0750759;
    b2[ch] = 0.96900 * b2[ch] + white * 0.1538520;
    b3[ch] = 0.86650 * b3[ch] + white * 0.3104856;
    b4[ch] = 0.55000 * b4[ch] + white * 0.5329522;
    b5[ch] = -0.7616 * b5[ch] - white * 0.0168980;
    const pink = b0[ch] + b1[ch] + b2[ch] + b3[ch] + b4[ch] + b5[ch] + b6[ch] + white * 0.5362;
    b6[ch] = white * 0.115926;
    return Math.max(-1, Math.min(1, pink * 0.11));
  });
}

function makeBrownNoiseBuffer(ctx: AudioContext, durationSeconds: number): AudioBuffer {
  const lastOut = [0, 0];
  return createSeamlessNoiseBuffer(ctx, durationSeconds, (_i, ch) => {
    const white = Math.random() * 2 - 1;
    lastOut[ch] = (lastOut[ch] + 0.022 * white) / 1.022;
    return Math.max(-1, Math.min(1, lastOut[ch] * 3.1));
  });
}

function makeSparseDropletsBuffer(ctx: AudioContext, durationSeconds: number): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSeconds);
  const buffer = ctx.createBuffer(2, length, sampleRate);

  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    const numDrops = Math.floor(durationSeconds * 26);
    for (let d = 0; d < numDrops; d++) {
      const start = Math.floor(Math.random() * (length - 400));
      const amp = 0.06 + Math.random() * 0.18;
      const decay = 0.008 + Math.random() * 0.018;
      const dropLen = Math.min(400, length - start);
      for (let i = 0; i < dropLen; i++) {
        const env = Math.exp(-i / (sampleRate * decay));
        data[start + i] += (Math.random() * 2 - 1) * amp * env;
      }
    }
  }
  return buffer;
}

function makeFireplaceCrackleBuffer(ctx: AudioContext, durationSeconds: number): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSeconds);
  const buffer = ctx.createBuffer(2, length, sampleRate);

  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    const numPops = Math.floor(durationSeconds * 11);
    for (let p = 0; p < numPops; p++) {
      const start = Math.floor(Math.random() * (length - 300));
      const amp = 0.12 + Math.random() * 0.38;
      const decay = 0.0012 + Math.random() * 0.0032;
      const popLen = Math.min(260, length - start);
      for (let i = 0; i < popLen; i++) {
        const env = Math.exp(-i / (sampleRate * decay));
        const polarity = i < 3 ? 1 : Math.random() * 2 - 1;
        data[start + i] += polarity * amp * env;
      }
    }
  }
  return buffer;
}

class ProceduralAmbientEngine {
  private ctx: AudioContext | null = null;
  private masterVolumeGain: GainNode | null = null;
  private sleepFadeGain: GainNode | null = null;
  private playPauseGain: GainNode | null = null;
  private channels = new Map<SoundChannelId, ChannelGraph>();
  private isPlaying = false;
  private masterVolume = 0.75;
  private sleepFadeFactor = 1.0;
  private suspendTimeoutId: number | null = null;

  private ensureInitialized(initialMix: MixValues, mutedChannels: Record<SoundChannelId, boolean>): void {
    if (this.ctx) {
      return;
    }

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();
    this.ctx = ctx;

    // Master chain: masterVolumeGain -> sleepFadeGain -> playPauseGain -> compressor -> destination
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -5;
    compressor.knee.value = 14;
    compressor.ratio.value = 4;
    compressor.attack.value = 0.005;
    compressor.release.value = 0.15;
    compressor.connect(ctx.destination);

    const playPauseGain = ctx.createGain();
    playPauseGain.gain.value = 0;
    playPauseGain.connect(compressor);
    this.playPauseGain = playPauseGain;

    const sleepFadeGain = ctx.createGain();
    sleepFadeGain.gain.value = this.sleepFadeFactor;
    sleepFadeGain.connect(playPauseGain);
    this.sleepFadeGain = sleepFadeGain;

    const masterVolumeGain = ctx.createGain();
    masterVolumeGain.gain.value = this.masterVolume;
    masterVolumeGain.connect(sleepFadeGain);
    this.masterVolumeGain = masterVolumeGain;

    // Generate shared / prime-length procedural noise buffers once
    const whiteBuf = makeWhiteNoiseBuffer(ctx, 11.3);
    const pinkBuf = makePinkNoiseBuffer(ctx, 12.7);
    const pinkAltBuf = makePinkNoiseBuffer(ctx, 13.9);
    const brownBuf = makeBrownNoiseBuffer(ctx, 14.3);
    const brownAltBuf = makeBrownNoiseBuffer(ctx, 15.1);
    const dropletsBuf = makeSparseDropletsBuffer(ctx, 13.1);
    const crackleBuf = makeFireplaceCrackleBuffer(ctx, 11.7);

    const createLoopSource = (buffer: AudioBuffer, offset = 0): AudioBufferSourceNode => {
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;
      src.start(0, offset % buffer.duration);
      return src;
    };

    const registerChannel = (
      id: SoundChannelId,
      baseScale: number,
      build: (outputGain: GainNode) => void,
    ) => {
      const outputGain = ctx.createGain();
      const level = initialMix[id] ?? 0;
      const muted = mutedChannels[id] ?? false;
      outputGain.gain.value = muted ? 0 : (level / 100) * baseScale;
      outputGain.connect(masterVolumeGain);
      build(outputGain);
      this.channels.set(id, { outputGain, muted, level, baseScale });
    };

    // 1. White Noise
    registerChannel('white', 0.36, (out) => {
      const src = createLoopSource(whiteBuf);
      const lpf = ctx.createBiquadFilter();
      lpf.type = 'lowpass';
      lpf.frequency.value = 13500;
      lpf.Q.value = 0.5;
      src.connect(lpf);
      lpf.connect(out);
    });

    // 2. Pink Noise
    registerChannel('pink', 0.48, (out) => {
      const src = createLoopSource(pinkBuf);
      const shelf = ctx.createBiquadFilter();
      shelf.type = 'highshelf';
      shelf.frequency.value = 7500;
      shelf.gain.value = -2.5;
      src.connect(shelf);
      shelf.connect(out);
    });

    // 3. Brown Noise
    registerChannel('brown', 0.72, (out) => {
      const src = createLoopSource(brownBuf);
      const lpf = ctx.createBiquadFilter();
      lpf.type = 'lowpass';
      lpf.frequency.value = 820;
      lpf.Q.value = 0.65;
      src.connect(lpf);
      lpf.connect(out);
    });

    // 4. Gentle Rain (Steady bandpass body + organic droplet texture + gentle swell LFO)
    registerChannel('rain', 0.62, (out) => {
      const rainWash = createLoopSource(pinkAltBuf, 2.3);
      const bpf = ctx.createBiquadFilter();
      bpf.type = 'bandpass';
      bpf.frequency.value = 1150;
      bpf.Q.value = 0.52;

      const shelf = ctx.createBiquadFilter();
      shelf.type = 'highshelf';
      shelf.frequency.value = 4800;
      shelf.gain.value = -3;

      const washGain = ctx.createGain();
      washGain.gain.value = 0.85;

      const washLfo = ctx.createOscillator();
      washLfo.type = 'sine';
      washLfo.frequency.value = 0.065;
      const washLfoDepth = ctx.createGain();
      washLfoDepth.gain.value = 0.09;
      washLfo.connect(washLfoDepth);
      washLfoDepth.connect(washGain.gain);
      washLfo.start();

      rainWash.connect(bpf);
      bpf.connect(shelf);
      shelf.connect(washGain);
      washGain.connect(out);

      const dropsSrc = createLoopSource(dropletsBuf, 0.7);
      const dropFilter = ctx.createBiquadFilter();
      dropFilter.type = 'bandpass';
      dropFilter.frequency.value = 2500;
      dropFilter.Q.value = 1.3;
      const dropsGain = ctx.createGain();
      dropsGain.gain.value = 0.42;

      dropsSrc.connect(dropFilter);
      dropFilter.connect(dropsGain);
      dropsGain.connect(out);
    });

    // 5. Distant Thunder (Deep low-pass brown rumble with slow dual-LFO swells)
    registerChannel('thunder', 0.95, (out) => {
      const src = createLoopSource(brownAltBuf, 4.1);
      const lpf = ctx.createBiquadFilter();
      lpf.type = 'lowpass';
      lpf.frequency.value = 115;
      lpf.Q.value = 1.25;

      // Slow filter sweep LFO
      const filterLfo = ctx.createOscillator();
      filterLfo.type = 'sine';
      filterLfo.frequency.value = 0.037;
      const filterDepth = ctx.createGain();
      filterDepth.gain.value = 48;
      filterLfo.connect(filterDepth);
      filterDepth.connect(lpf.frequency);
      filterLfo.start();

      // Slow rumble swell LFO
      const swellGain = ctx.createGain();
      swellGain.gain.value = 0.56;
      const swellLfo = ctx.createOscillator();
      swellLfo.type = 'sine';
      swellLfo.frequency.value = 0.051;
      const swellDepth = ctx.createGain();
      swellDepth.gain.value = 0.36;
      swellLfo.connect(swellDepth);
      swellDepth.connect(swellGain.gain);
      swellLfo.start();

      src.connect(lpf);
      lpf.connect(swellGain);
      swellGain.connect(out);
    });

    // 6. Soft Wind (Slowly sweeping dual resonant bandpass filters)
    registerChannel('wind', 0.65, (out) => {
      const src = createLoopSource(pinkBuf, 5.4);

      const bp1 = ctx.createBiquadFilter();
      bp1.type = 'bandpass';
      bp1.frequency.value = 390;
      bp1.Q.value = 2.4;

      const lfo1 = ctx.createOscillator();
      lfo1.type = 'sine';
      lfo1.frequency.value = 0.053;
      const depth1 = ctx.createGain();
      depth1.gain.value = 155;
      lfo1.connect(depth1);
      depth1.connect(bp1.frequency);
      lfo1.start();

      const bp2 = ctx.createBiquadFilter();
      bp2.type = 'bandpass';
      bp2.frequency.value = 680;
      bp2.Q.value = 2.9;

      const lfo2 = ctx.createOscillator();
      lfo2.type = 'sine';
      lfo2.frequency.value = 0.083;
      const depth2 = ctx.createGain();
      depth2.gain.value = 195;
      lfo2.connect(depth2);
      depth2.connect(bp2.frequency);
      lfo2.start();

      const breezeGain = ctx.createGain();
      breezeGain.gain.value = 0.7;
      const ampLfo = ctx.createOscillator();
      ampLfo.type = 'sine';
      ampLfo.frequency.value = 0.041;
      const ampDepth = ctx.createGain();
      ampDepth.gain.value = 0.22;
      ampLfo.connect(ampDepth);
      ampDepth.connect(breezeGain.gain);
      ampLfo.start();

      src.connect(bp1);
      src.connect(bp2);
      bp1.connect(breezeGain);
      bp2.connect(breezeGain);
      breezeGain.connect(out);
    });

    // 7. Ocean Waves (Rhythmic 9.5s breathing low-pass & amplitude surf swell)
    registerChannel('waves', 0.74, (out) => {
      const pinkSrc = createLoopSource(pinkAltBuf, 7.1);
      const brownSrc = createLoopSource(brownBuf, 3.2);

      const mixGain = ctx.createGain();
      mixGain.gain.value = 0.75;
      pinkSrc.connect(mixGain);

      const brownWeight = ctx.createGain();
      brownWeight.gain.value = 0.55;
      brownSrc.connect(brownWeight);
      brownWeight.connect(mixGain);

      const waveFilter = ctx.createBiquadFilter();
      waveFilter.type = 'lowpass';
      waveFilter.frequency.value = 540;
      waveFilter.Q.value = 0.75;

      const waveCycle = ctx.createOscillator();
      waveCycle.type = 'sine';
      waveCycle.frequency.value = 0.105; // ~9.5s wave period
      const filterSweep = ctx.createGain();
      filterSweep.gain.value = 390;
      waveCycle.connect(filterSweep);
      filterSweep.connect(waveFilter.frequency);

      const surfGain = ctx.createGain();
      surfGain.gain.value = 0.62;
      const surfDepth = ctx.createGain();
      surfDepth.gain.value = 0.36;
      waveCycle.connect(surfDepth);
      surfDepth.connect(surfGain.gain);
      waveCycle.start();

      mixGain.connect(waveFilter);
      waveFilter.connect(surfGain);
      surfGain.connect(out);
    });

    // 8. Cozy Fireplace (Warm hearth rumble + gentle woody crackle pops)
    registerChannel('fireplace', 0.78, (out) => {
      const hearthSrc = createLoopSource(brownAltBuf, 1.9);
      const hearthLpf = ctx.createBiquadFilter();
      hearthLpf.type = 'lowpass';
      hearthLpf.frequency.value = 225;
      hearthLpf.Q.value = 0.75;

      const hearthGain = ctx.createGain();
      hearthGain.gain.value = 0.75;
      const flickerLfo = ctx.createOscillator();
      flickerLfo.type = 'sine';
      flickerLfo.frequency.value = 0.19;
      const flickerDepth = ctx.createGain();
      flickerDepth.gain.value = 0.12;
      flickerLfo.connect(flickerDepth);
      flickerDepth.connect(hearthGain.gain);
      flickerLfo.start();

      hearthSrc.connect(hearthLpf);
      hearthLpf.connect(hearthGain);
      hearthGain.connect(out);

      const crackleSrc = createLoopSource(crackleBuf, 0.4);
      const crackleHpf = ctx.createBiquadFilter();
      crackleHpf.type = 'highpass';
      crackleHpf.frequency.value = 1150;
      const crackleBpf = ctx.createBiquadFilter();
      crackleBpf.type = 'bandpass';
      crackleBpf.frequency.value = 2550;
      crackleBpf.Q.value = 1.15;

      const crackleGain = ctx.createGain();
      crackleGain.gain.value = 0.55;

      crackleSrc.connect(crackleHpf);
      crackleHpf.connect(crackleBpf);
      crackleBpf.connect(crackleGain);
      crackleGain.connect(out);
    });
  }

  public async play(
    mix: MixValues,
    mutedChannels: Record<SoundChannelId, boolean>,
    masterVol: number,
  ): Promise<void> {
    if (this.suspendTimeoutId !== null) {
      window.clearTimeout(this.suspendTimeoutId);
      this.suspendTimeoutId = null;
    }

    this.masterVolume = masterVol;
    this.ensureInitialized(mix, mutedChannels);
    const ctx = this.ctx!;

    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    this.syncAllChannels(mix, mutedChannels);
    this.setMasterVolume(masterVol);

    const now = ctx.currentTime;
    if (this.playPauseGain) {
      this.playPauseGain.gain.cancelScheduledValues(now);
      this.playPauseGain.gain.setTargetAtTime(1.0, now, 0.06);
    }
    this.isPlaying = true;
  }

  public pause(): void {
    if (!this.ctx || !this.playPauseGain) {
      this.isPlaying = false;
      return;
    }

    const ctx = this.ctx;
    const now = ctx.currentTime;
    this.playPauseGain.gain.cancelScheduledValues(now);
    this.playPauseGain.gain.setTargetAtTime(0.0, now, 0.045);
    this.isPlaying = false;

    if (this.suspendTimeoutId !== null) {
      window.clearTimeout(this.suspendTimeoutId);
    }
    // Suspend AudioContext after fade-out to reduce CPU & battery usage to 0
    this.suspendTimeoutId = window.setTimeout(() => {
      if (!this.isPlaying && this.ctx && this.ctx.state === 'running') {
        void this.ctx.suspend();
      }
      this.suspendTimeoutId = null;
    }, 240);
  }

  public setChannelLevel(id: SoundChannelId, level: number, muted: boolean): void {
    const channel = this.channels.get(id);
    if (!channel || !this.ctx) {
      return;
    }
    channel.level = level;
    channel.muted = muted;
    const target = muted ? 0 : (level / 100) * channel.baseScale;
    const now = this.ctx.currentTime;
    channel.outputGain.gain.cancelScheduledValues(now);
    channel.outputGain.gain.setTargetAtTime(target, now, 0.035);
  }

  public syncAllChannels(mix: MixValues, mutedChannels: Record<SoundChannelId, boolean>): void {
    for (const ch of SOUND_CHANNELS) {
      this.setChannelLevel(ch.id, mix[ch.id] ?? 0, mutedChannels[ch.id] ?? false);
    }
  }

  public setMasterVolume(volume01: number): void {
    this.masterVolume = Math.max(0, Math.min(1, volume01));
    if (!this.ctx || !this.masterVolumeGain) {
      return;
    }
    const now = this.ctx.currentTime;
    this.masterVolumeGain.gain.cancelScheduledValues(now);
    this.masterVolumeGain.gain.setTargetAtTime(this.masterVolume, now, 0.035);
  }

  public setSleepFadeFactor(factor01: number): void {
    this.sleepFadeFactor = Math.max(0, Math.min(1, factor01));
    if (!this.ctx || !this.sleepFadeGain) {
      return;
    }
    const now = this.ctx.currentTime;
    this.sleepFadeGain.gain.cancelScheduledValues(now);
    this.sleepFadeGain.gain.setTargetAtTime(this.sleepFadeFactor, now, 0.08);
  }
}

export const ambientEngine = new ProceduralAmbientEngine();
