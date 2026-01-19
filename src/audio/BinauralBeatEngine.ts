export class BinauralBeatEngine {
    private audioContext: AudioContext | null = null;
    private leftOscillator: OscillatorNode | null = null;
    private rightOscillator: OscillatorNode | null = null;
    private leftGain: GainNode | null = null;
    private rightGain: GainNode | null = null;
    private merger: ChannelMergerNode | null = null;
    private isPlaying: boolean = false;

    constructor() {
        // AudioContext is initialized on user interaction to comply with browser policies
    }

    private initAudioContext() {
        if (!this.audioContext) {
            this.audioContext = new AudioContext({ sampleRate: 48000 });
        }
        if (this.audioContext.state === 'suspended') {
            this.audioContext.resume();
        }
    }

    // Method to start binaural beat
    start(baseFreq: number = 200, binauralFreq: number): void {
        this.initAudioContext();
        if (!this.audioContext) return;

        if (this.isPlaying) {
            this.stop(0.1); // Quick stop if already playing to restart
        }

        this.isPlaying = true;
        const startTime = this.audioContext.currentTime;

        // LEFT CHANNEL
        this.leftOscillator = this.audioContext.createOscillator();
        this.leftOscillator.frequency.value = baseFreq;
        this.leftOscillator.type = 'sine'; // Pure sine wave

        this.leftGain = this.audioContext.createGain();
        this.leftGain.gain.value = 0;

        // RIGHT CHANNEL  
        this.rightOscillator = this.audioContext.createOscillator();
        this.rightOscillator.frequency.value = baseFreq + binauralFreq;
        this.rightOscillator.type = 'sine';

        this.rightGain = this.audioContext.createGain();
        this.rightGain.gain.value = 0;

        // STEREO MERGER
        this.merger = this.audioContext.createChannelMerger(2);

        // CONNECT NODES
        this.leftOscillator.connect(this.leftGain);
        this.leftGain.connect(this.merger!, 0, 0); // Left channel

        this.rightOscillator.connect(this.rightGain);
        this.rightGain.connect(this.merger!, 0, 1); // Right channel

        this.merger!.connect(this.audioContext.destination);

        // START OSCILLATORS
        this.leftOscillator.start(startTime);
        this.rightOscillator.start(startTime);

        // FADE IN (2 seconds)
        const targetVolume = 0.5; // Default volume 50%
        const fadeTime = 2;

        this.leftGain.gain.setValueAtTime(0, startTime);
        this.leftGain.gain.linearRampToValueAtTime(
            targetVolume,
            startTime + fadeTime
        );

        this.rightGain.gain.setValueAtTime(0, startTime);
        this.rightGain.gain.linearRampToValueAtTime(
            targetVolume,
            startTime + fadeTime
        );
    }

    // Method to stop with fade out
    stop(fadeTime: number = 2): void {
        if (!this.audioContext || !this.isPlaying) return;

        const stopTime = this.audioContext.currentTime + fadeTime;

        if (this.leftGain) {
            this.leftGain.gain.cancelScheduledValues(this.audioContext.currentTime);
            this.leftGain.gain.setValueAtTime(this.leftGain.gain.value, this.audioContext.currentTime);
            this.leftGain.gain.linearRampToValueAtTime(0, stopTime);
        }

        if (this.rightGain) {
            this.rightGain.gain.cancelScheduledValues(this.audioContext.currentTime);
            this.rightGain.gain.setValueAtTime(this.rightGain.gain.value, this.audioContext.currentTime);
            this.rightGain.gain.linearRampToValueAtTime(0, stopTime);
        }

        setTimeout(() => {
            if (this.leftOscillator) {
                try { this.leftOscillator.stop(); } catch (e) { }
                this.leftOscillator.disconnect();
            }
            if (this.rightOscillator) {
                try { this.rightOscillator.stop(); } catch (e) { }
                this.rightOscillator.disconnect();
            }
            this.isPlaying = false;
        }, fadeTime * 1000 + 100);
    }

    // Volume control
    setVolume(volume: number): void {
        // volume: 0.0 to 1.0
        if (!this.audioContext || !this.isPlaying || !this.leftGain || !this.rightGain) return;

        const now = this.audioContext.currentTime;
        this.leftGain.gain.setValueAtTime(volume, now);
        this.rightGain.gain.setValueAtTime(volume, now);
    }

    // Update frequencies dynamically
    setFrequency(baseFreq: number, binauralFreq: number): void {
        if (!this.audioContext || !this.isPlaying || !this.leftOscillator || !this.rightOscillator) return;

        const now = this.audioContext.currentTime;
        this.leftOscillator.frequency.setTargetAtTime(baseFreq, now, 0.1);
        this.rightOscillator.frequency.setTargetAtTime(baseFreq + binauralFreq, now, 0.1);
    }

    getAudioContext(): AudioContext | null {
        return this.audioContext;
    }
}
