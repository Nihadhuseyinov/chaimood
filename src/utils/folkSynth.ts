/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Native Web Audio API Synthesizer that recreates traditional Azerbaijani instruments (like Tar/Saz) 
// using warm physical plucking modeling and vintage delay.

interface Note {
  pitch: string; // e.g. "A4", "G#4", "C5"
  duration: number; // in beats, e.g. 1, 2, 0.5
  tremolo?: boolean; // toggle traditional "mızrab" tremolo pluck
}

const PITCH_FREQS: { [key: string]: number } = {
  // Octave 3
  "G3": 196.00, "G#3": 207.65, "A3": 220.00, "A#3": 233.08, "B3": 246.94,
  // Octave 4
  "C4": 261.63, "C#4": 277.18, "D4": 293.66, "D#4": 311.13, "E4": 329.63, "F4": 349.23, "F#4": 369.99, "G4": 392.00, "G#4": 415.30, "A4": 440.00, "A#4": 466.16, "B4": 493.88,
  // Octave 5
  "C5": 523.25, "C#5": 554.37, "D5": 587.33, "D#5": 622.25, "E5": 659.25, "F5": 698.46, "F#5": 739.99, "G5": 783.99, "A5": 880.00,
  // Rest
  "REST": 0
};

// Küçələrə Su Səpmişəm (Traditional tender Azerbaijan love ballad in Bayati-Shiraz flavor)
const KUCELERE_MELODY: Note[] = [
  { pitch: "E4", duration: 1 },
  { pitch: "A4", duration: 1, tremolo: true },
  { pitch: "A4", duration: 1 },
  { pitch: "B4", duration: 1 },
  { pitch: "C5", duration: 2, tremolo: true },
  { pitch: "B4", duration: 1 },
  { pitch: "A4", duration: 1 },
  { pitch: "B4", duration: 2, tremolo: true },
  { pitch: "A4", duration: 1 },
  { pitch: "G#4", duration: 1 },
  { pitch: "A4", duration: 3, tremolo: true },
  { pitch: "REST", duration: 1 },

  { pitch: "E4", duration: 1 },
  { pitch: "B4", duration: 1, tremolo: true },
  { pitch: "B4", duration: 1 },
  { pitch: "C5", duration: 1 },
  { pitch: "D5", duration: 2, tremolo: true },
  { pitch: "C5", duration: 1 },
  { pitch: "B4", duration: 1 },
  { pitch: "C5", duration: 2, tremolo: true },
  { pitch: "B4", duration: 1 },
  { pitch: "A4", duration: 1 },
  { pitch: "B4", duration: 3, tremolo: true },
  { pitch: "REST", duration: 1 },

  // Chorus line
  { pitch: "C5", duration: 1 },
  { pitch: "E5", duration: 2, tremolo: true },
  { pitch: "E5", duration: 1 },
  { pitch: "D5", duration: 1 },
  { pitch: "C5", duration: 2 },
  { pitch: "B4", duration: 1 },
  { pitch: "A4", duration: 1 },
  { pitch: "B4", duration: 2, tremolo: true },
  { pitch: "A4", duration: 1 },
  { pitch: "G#4", duration: 1 },
  { pitch: "A4", duration: 4, tremolo: true },
  { pitch: "REST", duration: 2 },
];

// Sarı Gəlin (Deeply emotional, slow, atmospheric legendary melody)
const SARI_GELIN_MELODY: Note[] = [
  { pitch: "D4", duration: 1.5 },
  { pitch: "G4", duration: 1.5, tremolo: true },
  { pitch: "G4", duration: 1.5 },
  { pitch: "A4", duration: 1.5 },
  { pitch: "A#4", duration: 3, tremolo: true },
  { pitch: "A4", duration: 1.5 },
  { pitch: "G4", duration: 1.5 },
  { pitch: "F#4", duration: 1.5 },
  { pitch: "G4", duration: 4.5, tremolo: true },
  { pitch: "REST", duration: 1.5 },

  { pitch: "G4", duration: 1.5 },
  { pitch: "A#4", duration: 1.5, tremolo: true },
  { pitch: "C5", duration: 1.5 },
  { pitch: "D5", duration: 3, tremolo: true },
  { pitch: "C5", duration: 1.5 },
  { pitch: "A#4", duration: 1.5 },
  { pitch: "A4", duration: 1.5 },
  { pitch: "A#4", duration: 4.5, tremolo: true },
  { pitch: "REST", duration: 1.5 },

  { pitch: "D5", duration: 1.5 },
  { pitch: "C5", duration: 1.5 },
  { pitch: "A#4", duration: 1.5 },
  { pitch: "A4", duration: 3, tremolo: true },
  { pitch: "G4", duration: 1.5 },
  { pitch: "F#4", duration: 1.5 },
  { pitch: "E4", duration: 1.5 },
  { pitch: "D4", duration: 4.5, tremolo: true },
  { pitch: "REST", duration: 2 },
];

// Bakı Gecələri (Lively modern traditional rhythmic vibe)
const BAKI_GECELERI_MELODY: Note[] = [
  { pitch: "A4", duration: 0.5 },
  { pitch: "B4", duration: 0.5 },
  { pitch: "C5", duration: 1 },
  { pitch: "B4", duration: 0.5 },
  { pitch: "A4", duration: 0.5 },
  { pitch: "B4", duration: 1 },
  { pitch: "G4", duration: 1 },
  { pitch: "A4", duration: 2, tremolo: true },

  { pitch: "G4", duration: 0.5 },
  { pitch: "A4", duration: 0.5 },
  { pitch: "B4", duration: 1 },
  { pitch: "A4", duration: 0.5 },
  { pitch: "G4", duration: 0.5 },
  { pitch: "A4", duration: 1 },
  { pitch: "F4", duration: 1 },
  { pitch: "G4", duration: 2, tremolo: true },

  { pitch: "E4", duration: 1 },
  { pitch: "A4", duration: 1, tremolo: true },
  { pitch: "G4", duration: 1 },
  { pitch: "F4", duration: 1 },
  { pitch: "E4", duration: 4, tremolo: true },
  { pitch: "REST", duration: 1 },
];

export class FolkInstrumentSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private delayGain: GainNode | null = null;
  private isPlaying: boolean = false;
  private currentTrackIndex: number = 0;
  private tempo: number = 130; // beats per minute
  private nextNoteTimeoutId: number | null = null;
  private activeOscillators: { oscs: OscillatorNode[]; gains: GainNode[] }[] = [];
  private onTrackEndCallback: (() => void) | null = null;

  constructor() {
    // Lazy initialized when first played due to browser Autoplay restrictions
  }

  private initAudio() {
    if (this.ctx) return;
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;

    this.ctx = new AudioContextClass();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.35, this.ctx.currentTime); // Golden warm master volume

    // Vintage retro analog tape delay effect to simulate the rich room echo of a tea house
    this.delayNode = this.ctx.createDelay(1.0);
    this.delayGain = this.ctx.createGain();

    this.delayNode.delayTime.setValueAtTime(0.32, this.ctx.currentTime); // ~320ms echo
    this.delayGain.gain.setValueAtTime(0.25, this.ctx.currentTime); // ~25% feedback

    // Connect nodes
    this.masterGain.connect(this.ctx.destination);
    
    // Create feedback loop for delay
    this.masterGain.connect(this.delayNode);
    this.delayNode.connect(this.delayGain);
    this.delayGain.connect(this.delayNode); // feedback loop
    this.delayGain.connect(this.ctx.destination); // feed echo to speaker
  }

  public setVolume(volume: number) {
    this.initAudio();
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.linearRampToValueAtTime(
        Math.max(0, Math.min(1, volume)) * 0.45, // clamp and scale slightly for safe ears
        this.ctx.currentTime + 0.1
      );
    }
  }

  public start(trackIndex: number, onTrackEnd?: () => void) {
    this.initAudio();
    if (!this.ctx) return;

    this.stop();
    this.isPlaying = true;
    this.currentTrackIndex = trackIndex;
    if (onTrackEnd) this.onTrackEndCallback = onTrackEnd;

    // Resumes context if suspended (browser security)
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    // Determine melody and individual tempo based on track
    let melody: Note[] = KUCELERE_MELODY;
    this.tempo = 140; // Küçələrə

    if (trackIndex === 1) {
      melody = SARI_GELIN_MELODY;
      this.tempo = 90; // Sarı Gəlin is grand, emotional, slow
    } else if (trackIndex === 2) {
      melody = BAKI_GECELERI_MELODY;
      this.tempo = 160; // Bakı Gecələri is fast, joyful retro jazz
    }

    this.playMelodySequence(melody, 0);
  }

  private playMelodySequence(melody: Note[], index: number) {
    if (!this.isPlaying || !this.ctx) return;

    // Restart loop if reached the end of the traditional melody
    if (index >= melody.length) {
      if (this.onTrackEndCallback) {
        this.onTrackEndCallback();
      }
      this.playMelodySequence(melody, 0);
      return;
    }

    const note = melody[index];
    const beatDuration = 60 / this.tempo; // time of 1 beat in seconds
    const durationInSecs = note.duration * beatDuration;

    if (note.pitch !== "REST") {
      const frequency = PITCH_FREQS[note.pitch];
      if (frequency) {
        this.pluckTarString(frequency, durationInSecs, note.tremolo || false);
      }
    }

    // Schedule next note precisely
    this.nextNoteTimeoutId = window.setTimeout(() => {
      this.playMelodySequence(melody, index + 1);
    }, durationInSecs * 1000);
  }

  // Pure mathematical synthesis of standard Azerbaijani plucking instrument (Tar/Saz)
  // combining metallic pluck attack, dual-string fine detuning chorus, and decay.
  private pluckTarString(freq: number, duration: number, tremolo: boolean) {
    if (!this.ctx || !this.masterGain) return;

    const notesGroupOscs: OscillatorNode[] = [];
    const notesGroupGains: GainNode[] = [];

    const now = this.ctx.currentTime;

    // A Tar or Saz has double strings tuned extremely close (chorus/resonance).
    // We create 2 parallel oscillators with very slight pitch differences (+3 and -3 cents)
    const detunes = [-3, 3];
    
    // If tremolo is true (traditional mızrab pluck), we simulate rapid pick strikes
    const strikeCount = tremolo ? Math.max(2, Math.floor(duration * 6.5)) : 1;
    const interval = duration / strikeCount;

    for (let i = 0; i < strikeCount; i++) {
      const strikeTime = now + (i * interval);
      
      // Dual oscillators for rich chorus-like body resonance of thin copper/steel strings
      detunes.forEach((cents) => {
        if (!this.ctx || !this.masterGain) return;

        const osc = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();

        // Blend of triangle (warm wood body) and sawtooth (crisp metal string pluck)
        osc.type = 'triangle';
        osc.frequency.value = freq;
        osc.detune.value = cents;

        // Custom frequency sweep on strike (simulates string tension pluck release)
        osc.frequency.setValueAtTime(freq, strikeTime);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.005, strikeTime + 0.015);
        osc.frequency.exponentialRampToValueAtTime(freq, strikeTime + 0.1);

        // Amplitude Envelope
        gainNode.gain.setValueAtTime(0, strikeTime);
        
        // Fast lightning pluck attack
        gainNode.gain.linearRampToValueAtTime(0.35, strikeTime + 0.008); 
        
        // Decay to sustain / string release
        const decayEnd = strikeTime + Math.min(interval, 0.4);
        gainNode.gain.exponentialRampToValueAtTime(0.01, decayEnd);
        
        // Perfect silence at end of duration
        gainNode.gain.setValueAtTime(0, strikeTime + interval);

        // Connect
        osc.connect(gainNode);
        gainNode.connect(this.masterGain);

        osc.start(strikeTime);
        osc.stop(strikeTime + interval + 0.1); // slight tail buffer

        notesGroupOscs.push(osc);
        notesGroupGains.push(gainNode);
      });
    }

    this.activeOscillators.push({ oscs: notesGroupOscs, gains: notesGroupGains });

    // Garbage collect elements once played
    setTimeout(() => {
      this.activeOscillators = this.activeOscillators.filter(g => g.oscs !== notesGroupOscs);
    }, (duration + 1) * 1000);
  }

  public stop() {
    this.isPlaying = false;
    
    if (this.nextNoteTimeoutId) {
      clearTimeout(this.nextNoteTimeoutId);
      this.nextNoteTimeoutId = null;
    }

    // Cease and deselect all active oscillators
    this.activeOscillators.forEach((g) => {
      g.oscs.forEach(osc => {
        try {
          osc.stop();
        } catch (_) {}
      });
    });
    this.activeOscillators = [];
  }
}

// Single instance representation
export const globalFolkSynth = new FolkInstrumentSynth();
