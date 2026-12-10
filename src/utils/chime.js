// Gentle Web Audio API music-box Jingle Bells chime (zero external audio files)
let audioCtx = null;

export function playChristmasChime() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    // Jingle Bells opening motif: E E E - E E E - E G C D E
    const notes = [
      { freq: 659.25, time: 0.0, dur: 0.18 },
      { freq: 659.25, time: 0.22, dur: 0.18 },
      { freq: 659.25, time: 0.44, dur: 0.34 },
      { freq: 659.25, time: 0.86, dur: 0.18 },
      { freq: 659.25, time: 1.08, dur: 0.18 },
      { freq: 659.25, time: 1.3, dur: 0.34 },
      { freq: 659.25, time: 1.72, dur: 0.18 },
      { freq: 783.99, time: 1.94, dur: 0.18 },
      { freq: 523.25, time: 2.16, dur: 0.24 },
      { freq: 587.33, time: 2.44, dur: 0.16 },
      { freq: 659.25, time: 2.64, dur: 0.55 },
    ];

    const now = audioCtx.currentTime;
    notes.forEach(({ freq, time, dur }) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + time);

      gain.gain.setValueAtTime(0.001, now + time);
      gain.gain.exponentialRampToValueAtTime(0.11, now + time + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + time + dur);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + time);
      osc.stop(now + time + dur + 0.04);
    });
  } catch {
    // Ignore audio errors if blocked by browser autoplay policy
  }
}
