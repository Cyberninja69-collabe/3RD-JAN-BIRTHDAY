// Editable soundtrack configuration — generated from Phir Aur Kya Chahiye analysis.
// Opening 18.0s trimmed cleanly, Mid/Side EQ gently lowers lead vocals (-4.5 dB @ 1.9 kHz)
// while lifting stereo instruments (+2.4 dB Side, +3.61 dB Side-Mid shift) with vocals clearly audible.
// Loudness: -12.04 LUFS | True Peak: -1.99 dBTP | Phase Correlation: +0.348 (zero compression).
// Original uploaded file remains untouched at:
//   /public/assets/aistudio/Phir_Aur_Kya_Chahiye_KoshalWorld.Com__75356bac.mp3

export type AudioCueKey =
  | 'intro'
  | 'notYet'
  | 'carry'
  | 'yesCelebration'
  | 'magicLoading'
  | 'letter'
  | 'memoryMatch'
  | 'memoryBook'
  | 'giftReveal'
  | 'cakeReveal'
  | 'milkPrank'
  | 'grandFinale'
  | 'world'
  | 'end';

export interface SoundtrackSection {
  id: string;
  label: string;
  start: number;
  end: number;
  boundarySource: 'detected' | 'estimated';
  vocal: boolean;
  energy: 'soft' | 'build' | 'medium' | 'high' | 'fade';
  avgDb: number;
  suggestedCue: string;
}

export interface SceneVolumeConfig {
  label: string;
  volume: number; // 0.0 to 1.0
  fadeMs: number;
}

export const SOUNDTRACK_CONFIG = {
  title: 'Phir Aur Kya Chahiye',
  /** Trimmed (18s intro cut) + instrumental-forward mix with 0.8s/2.0s fades */
  audioSrc: '/assets/audio/phir-aur-kya-chahiye-master.mp3',
  /** Unmodified original upload retained as backup */
  originalBackupSrc: '/assets/aistudio/Phir_Aur_Kya_Chahiye_KoshalWorld.Com__75356bac.mp3',
  durationSeconds: 245.6,

  fadeDurations: {
    /** Smooth fade between scenes (~0.8s default) */
    defaultCrossfadeMs: 800,
    /** Quicker dip for the Milk Prank punchline */
    duckFadeMs: 450,
    /** Gentle opening fade in seconds */
    openingFadeSec: 0.8,
    /** Gentle ending fade in seconds */
    endingFadeSec: 2.0,
  },

  playback: {
    /** Loop automatically after smooth ending fade */
    loopEnabled: true,
    /** Natural outro loop point after reverb tail fades past -47 dBFS */
    loopPointSeconds: 243.6,
    /** Initial master multiplier (visitor slider overrides this at runtime) */
    defaultMasterVolume: 1.0,
    /** Enable subtle optional visual pulse accents on nearby detected beats */
    enableBeatAccents: true,
    /** Tolerance window (±seconds) for matching a nearby detected beat accent */
    beatAccentWindowSec: 0.09,
    /** Extra volume multiplier during the Milk Prank punchline reveal */
    prankDuckMultiplier: 0.45,
    /** Duration (ms) to hold the brief punchline duck before smoothly rising back */
    prankDuckDurationMs: 2400,
  },

  /** Scene-aware volume automation (0.0 – 1.0) — tuned extra low for letter & book reading */
  sceneVolumes: {
    intro:          { label: 'Landing & Opening Question', volume: 0.24, fadeMs: 800 },
    notYet:         { label: 'Not Yet Reactions',          volume: 0.20, fadeMs: 650 },
    carry:          { label: 'Blue-Pink Carry Animation',  volume: 0.13, fadeMs: 700 },
    yesCelebration: { label: 'Yes Celebration',            volume: 0.28, fadeMs: 800 },
    magicLoading:   { label: 'Magic Loading',              volume: 0.22, fadeMs: 750 },
    letter:         { label: 'Letter Opening & Reading',   volume: 0.07, fadeMs: 950 },
    memoryMatch:    { label: 'Memory Match',               volume: 0.18, fadeMs: 800 },
    memoryBook:     { label: 'Memory Book',                volume: 0.09, fadeMs: 900 },
    giftReveal:     { label: 'Gift Reveal',                volume: 0.24, fadeMs: 800 },
    cakeReveal:     { label: 'Cake Reveal',                volume: 0.28, fadeMs: 800 },
    milkPrank:      { label: 'Milk Prank',                 volume: 0.10, fadeMs: 450 },
    grandFinale:    { label: 'Grand Finale',               volume: 0.36, fadeMs: 1000 },
    world:          { label: 'Surprise Hub',               volume: 0.20, fadeMs: 800 },
    end:            { label: 'Final Ending Note',          volume: 0.18, fadeMs: 900 },
  } satisfies Record<AudioCueKey, SceneVolumeConfig>,

  tempo: {
    fullTimeBPM: 101.0,
    halfTimeFeltBPM: 50.5,
    dottedQuarterBounceBPM: 67.33,
    anchorDownbeatSeconds: 2.901,
    eightBarPhraseSeconds: 19.0099,
  },

  /** 11 phrase boundaries & vocal/instrumental sections (shifted -18.0s from original) */
  sections: [
  {
    "id": "pickup_intro",
    "label": "Vocal Pickup Into Beat Drop",
    "start": 0.0,
    "end": 3.4,
    "boundarySource": "detected",
    "vocal": true,
    "energy": "soft",
    "avgDb": -20.8,
    "suggestedCue": "Landing & Opening Question"
  },
  {
    "id": "chorus_1",
    "label": "Chorus 1 (Tu Hai Toh Mujhe)",
    "start": 3.4,
    "end": 23.0,
    "boundarySource": "estimated",
    "vocal": true,
    "energy": "medium",
    "avgDb": -14.4,
    "suggestedCue": "Not Yet Reactions / Choice"
  },
  {
    "id": "prechorus_1",
    "label": "Pre-Chorus (Sun Haaniye)",
    "start": 23.0,
    "end": 42.0,
    "boundarySource": "estimated",
    "vocal": true,
    "energy": "build",
    "avgDb": -14.0,
    "suggestedCue": "Yes Celebration"
  },
  {
    "id": "chorus_2",
    "label": "Chorus 2 (Phir Aur Kya Chahiye)",
    "start": 42.0,
    "end": 62.0,
    "boundarySource": "estimated",
    "vocal": true,
    "energy": "high",
    "avgDb": -14.1,
    "suggestedCue": "Magic Loading / Smooth Transition"
  },
  {
    "id": "tu_hi_re_1",
    "label": "Refrain (Tu Hi Re, Ni Heeriye)",
    "start": 62.0,
    "end": 91.0,
    "boundarySource": "estimated",
    "vocal": true,
    "energy": "medium",
    "avgDb": -12.9,
    "suggestedCue": "Letter Opening & Reading (extra low)"
  },
  {
    "id": "flute_interlude",
    "label": "Flute & Instrumental Interlude",
    "start": 91.0,
    "end": 109.0,
    "boundarySource": "estimated",
    "vocal": false,
    "energy": "soft",
    "avgDb": -14.2,
    "suggestedCue": "Memory Match / Memory Book"
  },
  {
    "id": "verse_2",
    "label": "Verse 2 (Jab Tak Teri Neend)",
    "start": 109.0,
    "end": 144.0,
    "boundarySource": "estimated",
    "vocal": true,
    "energy": "build",
    "avgDb": -15.1,
    "suggestedCue": "Memory Book Quiet Reading"
  },
  {
    "id": "prechorus_2",
    "label": "Pre-Chorus 2 (Sun Haaniye)",
    "start": 144.0,
    "end": 162.0,
    "boundarySource": "estimated",
    "vocal": true,
    "energy": "high",
    "avgDb": -14.0,
    "suggestedCue": "Gift Reveal Energy"
  },
  {
    "id": "chorus_3",
    "label": "Chorus 3 (Full Instrumental Bloom)",
    "start": 162.0,
    "end": 182.0,
    "boundarySource": "estimated",
    "vocal": true,
    "energy": "high",
    "avgDb": -14.0,
    "suggestedCue": "Cake Reveal"
  },
  {
    "id": "tu_hi_re_2",
    "label": "Refrain 2 (Tu Hi Re)",
    "start": 182.0,
    "end": 210.0,
    "boundarySource": "estimated",
    "vocal": true,
    "energy": "medium",
    "avgDb": -12.9,
    "suggestedCue": "Milk Prank / Transition"
  },
  {
    "id": "outro_layers",
    "label": "Outro Layered Vocals & Fade",
    "start": 210.0,
    "end": 245.6,
    "boundarySource": "detected",
    "vocal": true,
    "energy": "fade",
    "avgDb": -14.0,
    "suggestedCue": "Grand Finale / Natural Loop (~243.6s)"
  }
] as SoundtrackSection[],

  /** High-confidence DETECTED beat accents (170 markers, source: "detected") */
  accentBeatMarkersSec: [4.759, 5.198, 5.927, 6.435, 6.984, 8.201, 9.389, 9.967, 10.586, 12.482, 13.05, 14.188, 14.776, 19.496, 20.194, 22.569, 23.766, 24.963, 33.713, 35.0, 36.168, 38.483, 40.378, 42.723, 43.272, 43.87, 45.058, 45.666, 46.265, 47.462, 48.091, 48.669, 49.298, 49.867, 50.465, 51.064, 52.271, 52.86, 53.468, 53.917, 54.666, 58.727, 59.315, 62.368, 63.496, 66.399, 68.165, 68.784, 70.58, 71.168, 71.767, 72.964, 73.563, 75.369, 75.967, 76.566, 77.773, 78.372, 80.168, 80.766, 81.365, 82.562, 83.171, 91.392, 93.817, 96.112, 97.868, 98.466, 99.065, 100.262, 100.871, 101.469, 102.667, 103.265, 103.864, 105.061, 105.67, 106.259, 107.466, 109.87, 119.907, 125.924, 126.512, 127.051, 128.179, 128.767, 129.366, 130.573, 131.172, 132.968, 133.566, 134.165, 135.372, 135.971, 137.767, 138.376, 140.171, 140.77, 141.379, 142.566, 143.165, 144.961, 145.559, 156.105, 157.871, 159.727, 162.72, 163.269, 163.868, 164.526, 165.065, 165.663, 166.262, 167.469, 168.068, 168.667, 169.864, 170.463, 171.071, 172.268, 172.867, 173.466, 174.663, 175.262, 183.493, 187.115, 188.172, 188.821, 190.587, 191.166, 191.764, 192.971, 193.57, 195.366, 195.965, 196.563, 197.771, 198.369, 200.165, 200.764, 201.362, 202.58, 203.178, 204.964, 209.015, 211.36, 216.209, 217.875, 218.463, 219.072, 220.269, 220.868, 221.467, 222.664, 223.283, 223.861, 225.068, 225.667, 226.266, 227.463, 228.062, 228.67, 229.868, 230.466, 231.065, 232.272, 232.871, 233.469, 233.908, 234.667],

  /** All 405 DETECTED onset-aligned beat markers (source: "detected") */
  detectedBeatMarkersSec: [1.167, 1.736, 2.335, 2.863, 3.422, 4.011, 4.759, 5.198, 5.927, 6.435, 6.984, 7.722, 8.201, 8.78, 9.389, 9.967, 10.586, 11.145, 11.803, 12.482, 13.05, 13.619, 14.188, 14.776, 15.455, 15.964, 16.592, 17.221, 17.8, 18.408, 18.977, 19.496, 20.194, 20.793, 21.391, 21.83, 22.569, 23.127, 23.766, 24.225, 24.963, 25.442, 26.121, 26.669, 27.298, 27.857, 28.455, 29.024, 29.553, 30.291, 30.79, 31.429, 31.947, 32.526, 33.115, 33.713, 34.372, 35.0, 35.589, 36.168, 36.816, 37.275, 37.874, 38.483, 39.191, 39.8, 40.378, 40.877, 41.556, 42.074, 42.723, 43.272, 43.87, 44.489, 45.058, 45.666, 46.265, 46.804, 47.462, 48.091, 48.669, 49.298, 49.867, 50.465, 51.064, 51.693, 52.271, 52.86, 53.468, 53.917, 54.666, 55.135, 55.713, 56.402, 56.941, 57.589, 58.108, 58.727, 59.315, 59.884, 60.463, 61.081, 61.71, 62.368, 62.857, 63.496, 64.124, 64.633, 65.312, 65.79, 66.399, 67.088, 67.676, 68.165, 68.784, 69.382, 70.101, 70.58, 71.168, 71.767, 72.395, 72.964, 73.563, 74.231, 74.78, 75.369, 75.967, 76.566, 77.175, 77.773, 78.372, 78.98, 79.589, 80.168, 80.766, 81.365, 81.984, 82.562, 83.171, 83.64, 84.219, 84.957, 85.506, 86.124, 86.613, 87.192, 87.8, 88.399, 88.998, 89.676, 90.245, 90.764, 91.392, 92.061, 92.6, 93.188, 93.817, 94.346, 94.974, 95.633, 96.112, 96.7, 97.329, 97.868, 98.466, 99.065, 99.813, 100.262, 100.871, 101.469, 102.128, 102.667, 103.265, 103.864, 104.502, 105.061, 105.67, 106.259, 106.847, 107.466, 108.084, 108.563, 109.232, 109.87, 110.489, 111.028, 111.676, 112.255, 112.844, 113.362, 114.001, 114.54, 115.118, 115.817, 116.445, 116.974, 117.543, 118.191, 118.74, 119.369, 119.907, 120.596, 121.075, 121.683, 122.232, 122.931, 123.499, 124.766, 125.245, 125.924, 126.512, 127.051, 127.58, 128.179, 128.767, 129.366, 129.985, 130.573, 131.172, 131.771, 132.399, 132.968, 133.566, 134.165, 134.784, 135.372, 135.971, 136.6, 137.218, 137.767, 138.376, 138.984, 139.503, 140.171, 140.77, 141.379, 141.858, 142.566, 143.165, 143.733, 144.222, 144.961, 145.559, 146.128, 146.647, 147.176, 147.894, 148.373, 149.021, 149.64, 150.259, 150.747, 151.406, 151.955, 152.543, 153.282, 153.711, 154.449, 154.978, 155.566, 156.105, 156.714, 157.283, 157.871, 158.51, 159.148, 159.727, 160.306, 160.924, 161.593, 162.181, 162.72, 163.269, 163.868, 164.526, 165.065, 165.663, 166.262, 166.811, 167.469, 168.068, 168.667, 169.185, 169.864, 170.463, 171.071, 171.58, 172.268, 172.867, 173.466, 174.034, 174.663, 175.262, 175.711, 176.359, 176.938, 177.527, 178.085, 178.794, 179.382, 179.861, 180.51, 181.178, 181.717, 182.346, 182.954, 183.493, 184.102, 184.61, 185.339, 185.798, 186.386, 187.115, 187.673, 188.172, 188.821, 189.42, 189.978, 190.587, 191.166, 191.764, 192.373, 192.971, 193.57, 194.199, 194.757, 195.366, 195.965, 196.563, 197.102, 197.771, 198.369, 198.968, 199.537, 200.165, 200.764, 201.362, 201.881, 202.58, 203.178, 203.677, 204.206, 204.964, 205.473, 206.141, 206.69, 207.289, 207.917, 208.516, 209.015, 209.713, 210.292, 210.771, 211.36, 212.078, 212.637, 213.126, 213.824, 214.323, 214.951, 215.63, 216.209, 216.767, 217.366, 217.875, 218.463, 219.072, 219.691, 220.269, 220.868, 221.467, 222.165, 222.664, 223.283, 223.861, 224.48, 225.068, 225.667, 226.266, 226.924, 227.463, 228.062, 228.67, 229.189, 229.868, 230.466, 231.065, 231.693, 232.272, 232.871, 233.469, 233.908, 234.667, 235.126, 235.854, 236.383, 237.031, 237.54, 238.179, 238.698, 239.296, 239.865, 240.563, 241.162, 241.651],

  /** 5 ESTIMATED grid markers where percussion is soft (source: "estimated") */
  estimatedBeatMarkersSec: [0.525, 124.089, 242.307, 242.901, 243.495],
};
