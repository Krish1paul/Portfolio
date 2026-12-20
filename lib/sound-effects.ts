// ── Web Audio API Sci-Fi Sound Synthesizer ─────────────────────────────────
// Safe, zero-network-dependency procedural audio engine for the 3D space flight.

class SciFiSoundEngine {
	private ctx: AudioContext | null = null;
	private droneGain: GainNode | null = null;
	private droneOsc: OscillatorNode | null = null;
	private filter: BiquadFilterNode | null = null;
	private isMuted: boolean = true;
	private isInitialized: boolean = false;

	public init() {
		if (this.isInitialized) return;
		try {
			const AudioContextClass =
				window.AudioContext ||
				(window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
			if (!AudioContextClass) return;

			this.ctx = new AudioContextClass();

			// Master ambient drone setup
			this.droneOsc = this.ctx.createOscillator();
			this.droneOsc.type = 'sawtooth';
			this.droneOsc.frequency.setValueAtTime(55, this.ctx.currentTime); // Low A1 sub drone

			this.filter = this.ctx.createBiquadFilter();
			this.filter.type = 'lowpass';
			this.filter.frequency.setValueAtTime(140, this.ctx.currentTime); // Warm muffled hum
			this.filter.Q.setValueAtTime(4, this.ctx.currentTime);

			this.droneGain = this.ctx.createGain();
			this.droneGain.gain.setValueAtTime(0, this.ctx.currentTime); // Start silent

			this.droneOsc.connect(this.filter);
			this.filter.connect(this.droneGain);
			this.droneGain.connect(this.ctx.destination);

			this.droneOsc.start();
			this.isInitialized = true;
		} catch {
			// AudioContext may be blocked before user gesture
		}
	}

	public toggleMute(): boolean {
		this.init();
		if (this.ctx && this.ctx.state === 'suspended') {
			this.ctx.resume();
		}

		this.isMuted = !this.isMuted;

		if (this.droneGain && this.ctx) {
			const targetGain = this.isMuted ? 0 : 0.045;
			this.droneGain.gain.setTargetAtTime(targetGain, this.ctx.currentTime, 0.2);
		}

		if (!this.isMuted) {
			this.playWaypointChime();
		}

		return this.isMuted;
	}

	public getMuted(): boolean {
		return this.isMuted;
	}

	// Dynamic warp engine hum when speeding up
	public setWarpSpeed(warpFactor: number) {
		if (this.isMuted || !this.ctx || !this.filter || !this.droneOsc || !this.droneGain) return;
		const now = this.ctx.currentTime;
		const clamped = Math.max(0, Math.min(1, warpFactor));

		// Pitch and filter shift up slightly under warp
		const targetFreq = 55 + clamped * 45;
		const targetFilter = 140 + clamped * 650;
		const targetVolume = 0.045 + clamped * 0.05;

		this.droneOsc.frequency.setTargetAtTime(targetFreq, now, 0.1);
		this.filter.frequency.setTargetAtTime(targetFilter, now, 0.1);
		this.droneGain.gain.setTargetAtTime(targetVolume, now, 0.1);
	}

	// High-tech subtle chime on chapter docking
	public playWaypointChime() {
		if (this.isMuted || !this.ctx) return;
		try {
			const osc = this.ctx.createOscillator();
			const gain = this.ctx.createGain();

			osc.type = 'sine';
			osc.frequency.setValueAtTime(880, this.ctx.currentTime); // A5
			osc.frequency.exponentialRampToValueAtTime(1320, this.ctx.currentTime + 0.12); // E6

			gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
			gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.35);

			osc.connect(gain);
			gain.connect(this.ctx.destination);

			osc.start();
			osc.stop(this.ctx.currentTime + 0.36);
		} catch {
			// Ignore audio blip errors
		}
	}
}

export const soundEngine = new SciFiSoundEngine();
