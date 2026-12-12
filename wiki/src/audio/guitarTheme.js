// Ramin Djawadi, Game of Thrones. Port of the blog's Endurance button
// (wrestle-R/Blogs, thrones-intro and guitar-riff). [MIDI pitch, beats].
const beat = 60 / 170;
const minor = [[55, 1], [48, 1], [51, .5], [53, .5]];
const major = [[55, 1], [48, 1], [52, .5], [53, .5]];
const phrase = [
  [55, 3], [48, 3], [51, 0.5], [53, 0.5], [55, 2], [48, 2],
  [51, 0.5], [53, 0.5], [50, 1], [43, 1], [46, 0.5], [48, 0.5],
  [50, 1], [43, 1], [46, 0.5], [48, 0.5], [50, 1], [43, 1],
  [46, 0.5], [48, 0.5], [50, 1], [43, 1], [46, 1], [53, 3],
  [46, 3], [51, 0.5], [50, 0.5], [53, 2], [46, 3], [51, 0.5],
  [50, 0.5], [48, 1], [44, 0.5], [46, 0.5], [48, 1], [41, 1],
  [44, 0.5], [46, 0.5], [48, 1], [41, 1], [44, 0.5], [46, 0.5],
  [48, 1], [41, 1], [44, 1],
];
const closing = [
  [60, 6], [58, 6], [48, 3], [56, 3], [55, 6], [44, 6],
  [51, 3], [53, 3], [55, 6], [48, 6],
];
const score = [
  ...Array(4).fill(minor).flat(), ...Array(4).fill(major).flat(),
  ...phrase, ...phrase, ...phrase.map(([pitch, beats]) => [pitch + 12, beats]),
  ...closing,
];

function pluckedString(midi, sampleRate, seconds) {
  const frequency = 440 * 2 ** ((midi - 69) / 12);
  // The two-tap low-pass contributes half a sample of group delay. Interpolate
  // the remaining delay instead of rounding, keeping higher frets in tune too.
  const delay = sampleRate / frequency - .5;
  const whole = Math.floor(delay);
  const fraction = delay - whole;
  const samples = new Float32Array(Math.ceil(sampleRate * seconds));
  let seed = (midi * 7919 + 104729) >>> 0;
  for (let i = 0; i <= whole + 1; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    samples[i] = (seed / 4294967296 * 2 - 1) * .65;
  }
  for (let i = whole + 2; i < samples.length; i++) {
    const a = samples[i - whole] * (1 - fraction) + samples[i - whole - 1] * fraction;
    const b = samples[i - whole - 1] * (1 - fraction) + samples[i - whole - 2] * fraction;
    samples[i] = (a + b) * .4985;
  }
  // Remove the initial click while keeping the crisp pick attack.
  const attack = Math.round(sampleRate * .002);
  for (let i = 0; i < attack; i++) samples[i] *= i / attack;
  return samples;
}

// Only render the part of each pluck we actually hear. Reuse the same
// buffer for every occurrence of a pitch, including subsequent loops.
export function playGuitarTheme(context) {
  const compressor = context.createDynamicsCompressor();
  compressor.threshold.value = -15;
  compressor.knee.value = 18;
  compressor.ratio.value = 3;
  compressor.release.value = .18;
  const body = context.createBiquadFilter();
  body.type = "lowshelf";
  body.frequency.value = 180;
  body.gain.value = 2;
  const warmth = context.createBiquadFilter();
  warmth.type = "highshelf";
  warmth.frequency.value = 2600;
  warmth.gain.value = -4;
  const volume = context.createGain();
  volume.gain.value = .65;
  compressor.connect(body).connect(warmth).connect(volume).connect(context.destination);

  const buffers = new Map();
  for (const [pitch, beats] of score) {
    const seconds = beats * beat + .08;
    if (buffers.get(pitch)?.duration >= seconds) continue;
    const pcm = pluckedString(pitch, 48000, seconds);
    const buffer = context.createBuffer(1, pcm.length, 48000);
    buffer.copyToChannel(pcm, 0);
    buffers.set(pitch, buffer);
  }

  // The audio clock keeps the notes in time through camera motion and
  // suspend/resume. Schedule the next phrase only after this one ends.
  function loop() {
    if (context.state === "closed") return;
    let when = context.currentTime + .06;
    score.forEach(([pitch, beats], index) => {
      const source = context.createBufferSource();
      source.buffer = buffers.get(pitch);
      const gain = context.createGain();
      const velocity = index < score.length - closing.length ? .85 : .8;
      gain.gain.setValueAtTime(.32 * velocity, when);
      gain.gain.setTargetAtTime(0, when + beats * beat, .015);
      source.connect(gain).connect(compressor);
      if (index === score.length - 1) source.onended = loop;
      source.start(when);
      when += beats * beat;
      source.stop(when + .08);
    });
  }
  loop();
}
