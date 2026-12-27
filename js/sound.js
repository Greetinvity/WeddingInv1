/* ==========================================================================
   SOUND.JS - ROMANTIC SOFT GARDEN PIANO (WEB AUDIO API)
   Zero external MP3 required.
   ========================================================================== */

class GardenRomanticAudio {
    constructor() {
        this.ctx = null;
        this.masterGain = null;
        this.isPlaying = false;
        this.timer = null;
        this.step = 0;

        this.chords = [
            [349.23, 440.00, 523.25, 659.25], // Fmaj7
            [261.63, 329.63, 392.00, 493.88], // Cmaj7
            [293.66, 349.23, 440.00, 523.25], // Dm7
            [233.08, 293.66, 349.23, 440.00]  // Bbmaj7
        ];
    }

    init() {
        if (this.ctx) return;
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
    }

    playSoftChord() {
        if (!this.isPlaying || !this.ctx) return;
        const now = this.ctx.currentTime;
        const notes = this.chords[this.step % this.chords.length];
        this.step++;

        notes.forEach((freq, i) => {
            const osc = this.ctx.createOscillator();
            const filter = this.ctx.createBiquadFilter();
            const gain = this.ctx.createGain();

            osc.type = i === 0 ? 'sine' : 'triangle';
            osc.frequency.setValueAtTime(freq, now + i * 0.19);

            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(920, now);

            gain.gain.setValueAtTime(0.0001, now + i * 0.19);
            gain.gain.linearRampToValueAtTime(i === 0 ? 0.11 : 0.065, now + i * 0.19 + 0.25);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.19 + 4.3);

            osc.connect(filter);
            filter.connect(gain);
            gain.connect(this.masterGain);

            osc.start(now + i * 0.19);
            osc.stop(now + i * 0.19 + 4.5);
        });
    }

    start() {
        this.init();
        if (!this.ctx) return;
        if (this.ctx.state === 'suspended') this.ctx.resume();
        if (this.isPlaying) return;

        this.isPlaying = true;
        this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.masterGain.gain.setTargetAtTime(0.28, this.ctx.currentTime, 0.7);
        this.playSoftChord();
        this.timer = setInterval(() => this.playSoftChord(), 4100);
        this.updateUI();
    }

    stop() {
        if (!this.ctx || !this.isPlaying) return;
        this.isPlaying = false;
        clearInterval(this.timer);
        this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.35);
        this.updateUI();
    }

    toggle() {
        if (this.isPlaying) this.stop();
        else this.start();
    }

    updateUI() {
        const btn = document.getElementById('audio-toggle-btn');
        if (!btn) return;
        btn.classList.toggle('is-playing', this.isPlaying);
        const label = btn.querySelector('.audio-label');
        if (label) label.textContent = this.isPlaying ? 'Sound On' : 'Sound Off';
    }
}

window.gardenAudio = new GardenRomanticAudio();
