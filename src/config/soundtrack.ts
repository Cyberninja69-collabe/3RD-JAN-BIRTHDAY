// Editable soundtrack configuration — generated from Phir Aur Kya Chahiye analysis.
// Opening 19.0s trimmed cleanly (1.0s further trimmed from previous mix), Mid/Side EQ gently lowers lead vocals (-4.5 dB @ 1.9 kHz)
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
  /** Trimmed (19s intro cut) + instrumental-forward mix with 0.8s/2.0s fades */
  audioSrc: '/assets/audio/phir-aur-kya-chahiye-master.mp3',
  /** Unmodified original upload retained as backup */
  originalBackupSrc: '/assets/aistudio/Phir_Aur_Kya_Chahiye_KoshalWorld.Com__75356bac.mp3',
  durationSeconds: 244.6,

  fadeDurations: {
    /** Smooth fade between scenes (~0.8s default) */
    defaultCrossfadeMs: 800,
    /** Quicker dip for the Milk Prank punchline */
    duckFadeMs: 450,
    /** Gentle opening fade in seconds */
    openingFadeSec: 0.5,
    /** Gentle ending fade in seconds */
    endingFadeSec: 2.0,
  },

  playback: {
    /** Loop automatically after smooth ending fade */
    loopEnabled: true,
    /** Natural outro loop point after reverb tail fades past -47 dBFS */
    loopPointSeconds: 242.6,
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
    anchorDownbeatSeconds: 1.901,
    eightBarPhraseSeconds: 19.0099,
  },

  /** 11 phrase boundaries & vocal/instrumental sections (shifted -19.0s from original) */
  sections: [
  {
    "id": "pickup_intro",
    "label": "Vocal Pickup Into Beat Drop",
    "start": 0.0,
    "end": 2.4,
    "boundarySource": "detected",
    "vocal": true,
    "energy": "soft",
    "avgDb": -20.8,
    "suggestedCue": "Landing & Opening Question"
  },
  {
    "id": "chorus_1",
    "label": "Chorus 1 (Tu Hai Toh Mujhe)",
    "start": 2.4,
    "end": 22.0,
    "boundarySource": "estimated",
    "vocal": true,
    "energy": "medium",
    "avgDb": -14.4,
    "suggestedCue": "Not Yet Reactions / Choice"
  },
  {
    "id": "prechorus_1",
    "label": "Pre-Chorus (Sun Haaniye)",
    "start": 22.0,
    "end": 41.0,
    "boundarySource": "estimated",
    "vocal": true,
    "energy": "build",
    "avgDb": -14.0,
    "suggestedCue": "Yes Celebration"
  },
  {
    "id": "chorus_2",
    "label": "Chorus 2 (Phir Aur Kya Chahiye)",
    "start": 41.0,
    "end": 61.0,
    "boundarySource": "estimated",
    "vocal": true,
    "energy": "high",
    "avgDb": -14.1,
    "suggestedCue": "Magic Loading / Smooth Transition"
  },
  {
    "id": "tu_hi_re_1",
    "label": "Refrain (Tu Hi Re, Ni Heeriye)",
    "start": 61.0,
    "end": 90.0,
    "boundarySource": "estimated",
    "vocal": true,
    "energy": "medium",
    "avgDb": -12.9,
    "suggestedCue": "Letter Opening & Reading (extra low)"
  },
  {
    "id": "flute_interlude",
    "label": "Flute & Instrumental Interlude",
    "start": 90.0,
    "end": 108.0,
    "boundarySource": "estimated",
    "vocal": false,
    "energy": "soft",
    "avgDb": -14.2,
    "suggestedCue": "Memory Match / Memory Book"
  },
  {
    "id": "verse_2",
    "label": "Verse 2 (Jab Tak Teri Neend)",
    "start": 108.0,
    "end": 143.0,
    "boundarySource": "estimated",
    "vocal": true,
    "energy": "build",
    "avgDb": -15.1,
    "suggestedCue": "Memory Book Quiet Reading"
  },
  {
    "id": "prechorus_2",
    "label": "Pre-Chorus 2 (Sun Haaniye)",
    "start": 143.0,
    "end": 161.0,
    "boundarySource": "estimated",
    "vocal": true,
    "energy": "high",
    "avgDb": -14.0,
    "suggestedCue": "Gift Reveal Energy"
  },
  {
    "id": "chorus_3",
    "label": "Chorus 3 (Full Instrumental Bloom)",
    "start": 161.0,
    "end": 181.0,
    "boundarySource": "estimated",
    "vocal": true,
    "energy": "high",
    "avgDb": -14.0,
    "suggestedCue": "Cake Reveal"
  },
  {
    "id": "tu_hi_re_2",
    "label": "Refrain 2 (Tu Hi Re)",
    "start": 181.0,
    "end": 209.0,
    "boundarySource": "estimated",
    "vocal": true,
    "energy": "medium",
    "avgDb": -12.9,
    "suggestedCue": "Milk Prank / Transition"
  },
  {
    "id": "outro_layers",
    "label": "Outro Layered Vocals & Fade",
    "start": 209.0,
    "end": 244.6,
    "boundarySource": "detected",
    "vocal": true,
    "energy": "fade",
    "avgDb": -14.0,
    "suggestedCue": "Grand Finale / Natural Loop (~242.6s)"
  }
] as SoundtrackSection[],

  /** High-confidence DETECTED beat accents (170 markers, source: "detected") */
  accentBeatMarkersSec: [3.759, 4.198, 4.927, 5.435, 5.984, 7.201, 8.389, 8.967, 9.586, 11.482, 12.05, 13.188, 13.776, 18.496, 19.194, 21.569, 22.766, 23.963, 32.713, 34.0, 35.168, 37.483, 39.378, 41.723, 42.272, 42.87, 44.058, 44.666, 45.265, 46.462, 47.091, 47.669, 48.298, 48.867, 49.465, 50.064, 51.271, 51.86, 52.468, 52.917, 53.666, 57.727, 58.315, 61.368, 62.496, 65.399, 67.165, 67.784, 69.58, 70.168, 70.767, 71.964, 72.563, 74.369, 74.967, 75.566, 76.773, 77.372, 79.168, 79.766, 80.365, 81.562, 82.171, 90.392, 92.817, 95.112, 96.868, 97.466, 98.065, 99.262, 99.871, 100.469, 101.667, 102.265, 102.864, 104.061, 104.67, 105.259, 106.466, 108.87, 118.907, 124.924, 125.512, 126.051, 127.179, 127.767, 128.366, 129.573, 130.172, 131.968, 132.566, 133.165, 134.372, 134.971, 136.767, 137.376, 139.171, 139.77, 140.379, 141.566, 142.165, 143.961, 144.559, 155.105, 156.871, 158.727, 161.72, 162.269, 162.868, 163.526, 164.065, 164.663, 165.262, 166.469, 167.068, 167.667, 168.864, 169.463, 170.071, 171.268, 171.867, 172.466, 173.663, 174.262, 182.493, 186.115, 187.172, 187.821, 189.587, 190.166, 190.764, 191.971, 192.57, 194.366, 194.965, 195.563, 196.771, 197.369, 199.165, 199.764, 200.362, 201.58, 202.178, 203.964, 208.015, 210.36, 215.209, 216.875, 217.463, 218.072, 219.269, 219.868, 220.467, 221.664, 222.283, 222.861, 224.068, 224.667, 225.266, 226.463, 227.062, 227.67, 228.868, 229.466, 230.065, 231.272, 231.871, 232.469, 232.908, 233.667],

  /** All 405 DETECTED onset-aligned beat markers (source: "detected") */
  detectedBeatMarkersSec: [0.167, 0.736, 1.335, 1.863, 2.422, 3.011, 3.759, 4.198, 4.927, 5.435, 5.984, 6.722, 7.201, 7.78, 8.389, 8.967, 9.586, 10.145, 10.803, 11.482, 12.05, 12.619, 13.188, 13.776, 14.455, 14.964, 15.592, 16.221, 16.8, 17.408, 17.977, 18.496, 19.194, 19.793, 20.391, 20.83, 21.569, 22.127, 22.766, 23.225, 23.963, 24.442, 25.121, 25.669, 26.298, 26.857, 27.455, 28.024, 28.553, 29.291, 29.79, 30.429, 30.947, 31.526, 32.115, 32.713, 33.372, 34.0, 34.589, 35.168, 35.816, 36.275, 36.874, 37.483, 38.191, 38.8, 39.378, 39.877, 40.556, 41.074, 41.723, 42.272, 42.87, 43.489, 44.058, 44.666, 45.265, 45.804, 46.462, 47.091, 47.669, 48.298, 48.867, 49.465, 50.064, 50.693, 51.271, 51.86, 52.468, 52.917, 53.666, 54.135, 54.713, 55.402, 55.941, 56.589, 57.108, 57.727, 58.315, 58.884, 59.463, 60.081, 60.71, 61.368, 61.857, 62.496, 63.124, 63.633, 64.312, 64.79, 65.399, 66.088, 66.676, 67.165, 67.784, 68.382, 69.101, 69.58, 70.168, 70.767, 71.395, 71.964, 72.563, 73.231, 73.78, 74.369, 74.967, 75.566, 76.175, 76.773, 77.372, 77.98, 78.589, 79.168, 79.766, 80.365, 80.984, 81.562, 82.171, 82.64, 83.219, 83.957, 84.506, 85.124, 85.613, 86.192, 86.8, 87.399, 87.998, 88.676, 89.245, 89.764, 90.392, 91.061, 91.6, 92.188, 92.817, 93.346, 93.974, 94.633, 95.112, 95.7, 96.329, 96.868, 97.466, 98.065, 98.813, 99.262, 99.871, 100.469, 101.128, 101.667, 102.265, 102.864, 103.502, 104.061, 104.67, 105.259, 105.847, 106.466, 107.084, 107.563, 108.232, 108.87, 109.489, 110.028, 110.676, 111.255, 111.844, 112.362, 113.001, 113.54, 114.118, 114.817, 115.445, 115.974, 116.543, 117.191, 117.74, 118.369, 118.907, 119.596, 120.075, 120.683, 121.232, 121.931, 122.499, 123.766, 124.245, 124.924, 125.512, 126.051, 126.58, 127.179, 127.767, 128.366, 128.985, 129.573, 130.172, 130.771, 131.399, 131.968, 132.566, 133.165, 133.784, 134.372, 134.971, 135.6, 136.218, 136.767, 137.376, 137.984, 138.503, 139.171, 139.77, 140.379, 140.858, 141.566, 142.165, 142.733, 143.222, 143.961, 144.559, 145.128, 145.647, 146.176, 146.894, 147.373, 148.021, 148.64, 149.259, 149.747, 150.406, 150.955, 151.543, 152.282, 152.711, 153.449, 153.978, 154.566, 155.105, 155.714, 156.283, 156.871, 157.51, 158.148, 158.727, 159.306, 159.924, 160.593, 161.181, 161.72, 162.269, 162.868, 163.526, 164.065, 164.663, 165.262, 165.811, 166.469, 167.068, 167.667, 168.185, 168.864, 169.463, 170.071, 170.58, 171.268, 171.867, 172.466, 173.034, 173.663, 174.262, 174.711, 175.359, 175.938, 176.527, 177.085, 177.794, 178.382, 178.861, 179.51, 180.178, 180.717, 181.346, 181.954, 182.493, 183.102, 183.61, 184.339, 184.798, 185.386, 186.115, 186.673, 187.172, 187.821, 188.42, 188.978, 189.587, 190.166, 190.764, 191.373, 191.971, 192.57, 193.199, 193.757, 194.366, 194.965, 195.563, 196.102, 196.771, 197.369, 197.968, 198.537, 199.165, 199.764, 200.362, 200.881, 201.58, 202.178, 202.677, 203.206, 203.964, 204.473, 205.141, 205.69, 206.289, 206.917, 207.516, 208.015, 208.713, 209.292, 209.771, 210.36, 211.078, 211.637, 212.126, 212.824, 213.323, 213.951, 214.63, 215.209, 215.767, 216.366, 216.875, 217.463, 218.072, 218.691, 219.269, 219.868, 220.467, 221.165, 221.664, 222.283, 222.861, 223.48, 224.068, 224.667, 225.266, 225.924, 226.463, 227.062, 227.67, 228.189, 228.868, 229.466, 230.065, 230.693, 231.272, 231.871, 232.469, 232.908, 233.667, 234.126, 234.854, 235.383, 236.031, 236.54, 237.179, 237.698, 238.296, 238.865, 239.563, 240.162, 240.651],

  /** 5 ESTIMATED grid markers where percussion is soft (source: "estimated") */
  estimatedBeatMarkersSec: [123.089, 241.307, 241.901, 242.495],
};
