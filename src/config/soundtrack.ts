// Editable soundtrack configuration — generated from Phase 1 Love Dose analysis.
// Adjust audioSrc, sceneVolumes, fadeDurations, loop settings, or beat markers anytime.
// Original uploaded file remains untouched at:
//   /public/assets/aistudio/Yo_Yo_Honey_Singh_-_Love_Dose_211ab18c.mp3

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
  title: 'Love Dose (Preview Master)',
  /** Full-length preview rendered with linear -3.0 dB headroom trim & gentle 0.8s/1.5s fades */
  audioSrc: '/assets/audio/birthday-soundtrack-preview.mp3',
  /** Unmodified original upload retained as backup */
  originalBackupSrc: '/assets/aistudio/Yo_Yo_Honey_Singh_-_Love_Dose_211ab18c.mp3',
  durationSeconds: 224.496,

  fadeDurations: {
    /** Smooth fade between scenes (~0.8s default) */
    defaultCrossfadeMs: 800,
    /** Quicker dip for the Milk Prank punchline */
    duckFadeMs: 450,
    /** Gentle opening fade in seconds */
    openingFadeSec: 0.8,
    /** Gentle ending fade in seconds */
    endingFadeSec: 1.5,
  },

  playback: {
    /** Loop automatically after smooth ending fade */
    loopEnabled: true,
    /** Recommended natural outro loop point after delay echoes fade past -51 dBFS */
    loopPointSeconds: 219.5,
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

  /** Scene-aware volume automation (0.0 – 1.0) — edit freely after listening */
  sceneVolumes: {
    intro:          { label: 'Landing & Opening Question', volume: 0.25, fadeMs: 800 },
    notYet:         { label: 'Not Yet Reactions',          volume: 0.22, fadeMs: 650 },
    carry:          { label: 'Blue-Pink Carry Animation',  volume: 0.14, fadeMs: 700 },
    yesCelebration: { label: 'Yes Celebration',            volume: 0.30, fadeMs: 800 },
    magicLoading:   { label: 'Magic Loading',              volume: 0.25, fadeMs: 750 },
    letter:         { label: 'Letter Opening & Reading',   volume: 0.12, fadeMs: 900 },
    memoryMatch:    { label: 'Memory Match',               volume: 0.20, fadeMs: 800 },
    memoryBook:     { label: 'Memory Book',                volume: 0.12, fadeMs: 900 },
    giftReveal:     { label: 'Gift Reveal',                volume: 0.25, fadeMs: 800 },
    cakeReveal:     { label: 'Cake Reveal',                volume: 0.30, fadeMs: 800 },
    milkPrank:      { label: 'Milk Prank',                 volume: 0.12, fadeMs: 450 },
    grandFinale:    { label: 'Grand Finale',               volume: 0.38, fadeMs: 1000 },
    world:          { label: 'Surprise Hub',               volume: 0.22, fadeMs: 800 },
    end:            { label: 'Final Ending Note',          volume: 0.20, fadeMs: 900 },
  } satisfies Record<AudioCueKey, SceneVolumeConfig>,

  tempo: {
    fullTimeBPM: 140.0,
    halfTimeFeltBPM: 70.0,
    dottedQuarterBounceBPM: 93.33,
    anchorDownbeatSeconds: 27.744,
    eightBarPhraseSeconds: 13.7143,
  },

  /** 16 detected phrase boundaries & vocal sections */
  sections: [
  {
    "id": "intro_pad",
    "label": "Intro Synth Pad & Opening Vocal",
    "start": 0.0,
    "end": 13.65,
    "boundarySource": "detected",
    "vocal": true,
    "energy": "soft",
    "avgDb": -24.2,
    "suggestedCue": "Landing & Opening Question"
  },
  {
    "id": "soft_chorus",
    "label": "Chorus Intro (Light Pulse)",
    "start": 13.65,
    "end": 27.75,
    "boundarySource": "detected",
    "vocal": true,
    "energy": "build",
    "avgDb": -13.4,
    "suggestedCue": "Not Yet Reactions / Choice"
  },
  {
    "id": "drop_1",
    "label": "Chorus Drop 1 (Patla Ja Lakk)",
    "start": 27.75,
    "end": 48.2,
    "boundarySource": "detected",
    "vocal": true,
    "energy": "high",
    "avgDb": -8.6,
    "suggestedCue": "Yes Celebration / Carry Intro"
  },
  {
    "id": "hook_break",
    "label": "Pre-Chorus Break (Tu Aaja Mere Close)",
    "start": 48.2,
    "end": 61.95,
    "boundarySource": "detected",
    "vocal": true,
    "energy": "medium",
    "avgDb": -14.4,
    "suggestedCue": "Magic Loading / Smooth Transition"
  },
  {
    "id": "drop_2",
    "label": "Chorus Drop 2 (Love Dose Hook)",
    "start": 61.95,
    "end": 75.6,
    "boundarySource": "detected",
    "vocal": true,
    "energy": "high",
    "avgDb": -8.6,
    "suggestedCue": "Party Energy Peak"
  },
  {
    "id": "verse_1_rap",
    "label": "Verse 1 Rap (Ye Chand Sa Roshan Chehra)",
    "start": 75.6,
    "end": 89.45,
    "boundarySource": "detected",
    "vocal": true,
    "energy": "medium",
    "avgDb": -18.0,
    "suggestedCue": "Letter Opening & Reading (keep low)"
  },
  {
    "id": "verse_1b_drop",
    "label": "Verse 1b Drop (Chashme Ko Hata Lo)",
    "start": 89.45,
    "end": 103.15,
    "boundarySource": "detected",
    "vocal": true,
    "energy": "high",
    "avgDb": -8.6,
    "suggestedCue": "Memory Match Active Groove"
  },
  {
    "id": "bridge_break",
    "label": "Bridge Break (Aankhon Se Hataya Chashma)",
    "start": 103.15,
    "end": 116.85,
    "boundarySource": "detected",
    "vocal": true,
    "energy": "medium",
    "avgDb": -17.5,
    "suggestedCue": "Memory Book Quiet Reading"
  },
  {
    "id": "bridge_drop",
    "label": "Verse 2 Drop (Hello Uncle Namaste)",
    "start": 116.85,
    "end": 130.55,
    "boundarySource": "detected",
    "vocal": true,
    "energy": "high",
    "avgDb": -8.6,
    "suggestedCue": "Gift Reveal Energy"
  },
  {
    "id": "verse_2_break",
    "label": "Verse 2 Breakdown (Hai Ghar, Hai Paisa, Hai Gaadi)",
    "start": 130.55,
    "end": 144.1,
    "boundarySource": "detected",
    "vocal": true,
    "energy": "medium",
    "avgDb": -15.5,
    "suggestedCue": "Milk Prank Duck / Punchline Space"
  },
  {
    "id": "verse_2_drop",
    "label": "Chorus Drop 3 (Full Beat)",
    "start": 144.1,
    "end": 158.5,
    "boundarySource": "detected",
    "vocal": true,
    "energy": "high",
    "avgDb": -8.8,
    "suggestedCue": "Cake Reveal"
  },
  {
    "id": "chorus_3_break",
    "label": "Chorus Breakdown",
    "start": 158.5,
    "end": 171.75,
    "boundarySource": "detected",
    "vocal": true,
    "energy": "medium",
    "avgDb": -14.5,
    "suggestedCue": "Final Transition"
  },
  {
    "id": "synth_drop",
    "label": "Synth Drop 1 (Yo Yo Honey Singh!)",
    "start": 171.75,
    "end": 185.95,
    "boundarySource": "detected",
    "vocal": true,
    "energy": "high",
    "avgDb": -8.8,
    "suggestedCue": "Grand Finale Fireworks"
  },
  {
    "id": "tag_break",
    "label": "Tag Breakdown",
    "start": 185.95,
    "end": 199.15,
    "boundarySource": "detected",
    "vocal": true,
    "energy": "medium",
    "avgDb": -16.7,
    "suggestedCue": "Ending Note Pause"
  },
  {
    "id": "final_drop",
    "label": "Final Synth Drop",
    "start": 199.15,
    "end": 212.9,
    "boundarySource": "detected",
    "vocal": true,
    "energy": "high",
    "avgDb": -8.6,
    "suggestedCue": "Replay Celebration Peak"
  },
  {
    "id": "outro_echo",
    "label": "Outro Delay Echo Tail",
    "start": 212.9,
    "end": 224.496,
    "boundarySource": "detected",
    "vocal": true,
    "energy": "fade",
    "avgDb": -30.9,
    "suggestedCue": "Natural Outro Fade / Loop Point (~219.5s)"
  }
] as SoundtrackSection[],

  /** High-confidence DETECTED beat accents (confidence >= 0.45, source: "detected") */
  accentBeatMarkersSec: [16.608, 18.72, 21.696, 23.456, 25.168, 25.584, 27.744, 31.168, 32.448, 34.592, 35.888, 37.168, 38.032, 39.312, 41.456, 42.736, 44.032, 44.88, 46.16, 49.184, 56.016, 62.032, 63.312, 65.456, 66.736, 68.88, 71.456, 72.32, 73.6, 73.968, 76.624, 83.472, 87.76, 88.544, 89.024, 89.456, 90.72, 92.032, 92.88, 94.16, 96.304, 97.6, 98.88, 99.312, 99.744, 101.024, 103.632, 104.016, 104.448, 104.864, 105.328, 106.16, 106.576, 110.032, 110.448, 110.848, 111.312, 111.76, 112.176, 113.888, 114.304, 114.736, 115.184, 115.6, 116.88, 118.176, 119.456, 119.888, 120.32, 121.6, 123.744, 125.024, 126.32, 126.736, 127.168, 128.448, 131.024, 131.44, 131.872, 132.736, 133.584, 134.048, 137.024, 137.872, 138.304, 138.736, 139.136, 139.584, 140.448, 143.024, 143.872, 144.304, 145.6, 146.88, 147.744, 149.024, 149.392, 151.168, 153.744, 154.592, 155.872, 162.336, 162.736, 169.6, 171.744, 173.024, 174.32, 174.736, 175.168, 176.448, 178.592, 179.888, 181.168, 181.6, 182.032, 183.312, 185.456, 187.184, 190.16, 197.024, 199.168, 200.448, 201.744, 202.176, 202.592, 203.888, 206.032, 207.312, 209.024, 209.456, 210.736],

  /** All 269 DETECTED onset-aligned beat markers (source: "detected") */
  detectedBeatMarkersSec: [13.2, 13.568, 14.032, 14.448, 14.88, 15.76, 16.608, 17.472, 17.872, 18.304, 18.72, 19.184, 20.848, 21.696, 22.16, 23.456, 24.336, 24.736, 25.168, 25.584, 26.048, 26.832, 27.312, 27.744, 28.128, 29.024, 30.32, 30.736, 31.168, 32.448, 32.864, 34.592, 35.888, 36.336, 37.168, 37.6, 38.032, 38.416, 39.312, 39.68, 40.688, 41.456, 42.736, 44.032, 44.464, 44.88, 45.264, 46.16, 46.528, 48.32, 49.184, 50.048, 50.896, 51.36, 51.76, 52.624, 53.456, 54.4, 55.216, 56.016, 56.896, 58.208, 58.624, 59.456, 60.736, 61.168, 61.632, 62.032, 62.416, 63.312, 64.608, 65.008, 65.456, 65.84, 66.736, 67.152, 68.112, 68.88, 69.264, 70.176, 70.528, 71.456, 71.888, 72.32, 72.704, 73.6, 73.968, 76.624, 77.472, 78.368, 79.184, 79.616, 79.984, 81.344, 81.76, 82.56, 83.472, 84.4, 85.152, 86.928, 87.76, 88.544, 89.024, 89.456, 90.72, 92.032, 92.464, 92.88, 94.16, 96.304, 97.6, 97.968, 98.88, 99.312, 99.744, 101.024, 103.632, 104.016, 104.448, 104.864, 105.328, 106.16, 106.576, 107.024, 107.456, 107.872, 108.32, 109.104, 109.6, 110.032, 110.448, 110.848, 111.312, 111.76, 112.176, 113.024, 113.44, 113.888, 114.304, 114.736, 115.184, 115.6, 116.48, 116.88, 118.176, 118.528, 119.456, 119.888, 120.32, 121.6, 121.968, 123.744, 125.024, 126.32, 126.736, 127.168, 127.568, 128.448, 128.864, 130.592, 131.024, 131.44, 131.872, 132.304, 132.736, 133.168, 133.584, 134.048, 134.432, 135.312, 136.16, 136.56, 137.024, 137.472, 137.872, 138.304, 138.736, 139.136, 139.584, 140.448, 140.864, 141.296, 142.16, 142.608, 143.024, 143.872, 144.304, 145.6, 146.048, 146.88, 147.312, 147.744, 148.128, 149.024, 149.392, 150.4, 151.168, 151.568, 152.448, 153.744, 154.176, 154.592, 154.992, 155.872, 156.256, 158.48, 159.312, 159.76, 161.024, 161.472, 161.936, 162.336, 162.736, 163.184, 164.064, 164.448, 166.688, 168.784, 169.184, 169.6, 170.048, 170.832, 171.312, 171.744, 172.16, 173.024, 174.32, 174.736, 175.168, 176.448, 178.592, 179.008, 179.888, 181.168, 181.6, 182.032, 182.448, 183.312, 183.68, 185.456, 186.736, 187.184, 188.448, 188.88, 190.16, 190.624, 191.472, 191.872, 194.112, 195.312, 196.24, 197.024, 197.472, 198.736, 199.168, 200.448, 201.744, 202.176, 202.592, 203.008, 203.888, 206.032, 206.448, 207.312, 208.608, 209.024, 209.456, 209.824, 210.736],

  /** 230 ESTIMATED grid markers for intro/breakdown spots without strong percussion (source: "estimated") */
  estimatedBeatMarkersSec: [0.315, 0.744, 1.173, 1.601, 2.03, 2.458, 2.887, 3.315, 3.744, 4.173, 4.601, 5.03, 5.458, 5.887, 6.315, 6.744, 7.173, 7.601, 8.03, 8.458, 8.887, 9.315, 9.744, 10.173, 10.601, 11.03, 11.458, 11.887, 12.315, 12.744, 15.315, 16.173, 17.03, 19.601, 20.03, 20.458, 21.315, 22.601, 23.03, 23.887, 26.458, 28.601, 29.458, 29.887, 31.601, 32.03, 33.315, 33.744, 34.173, 35.03, 35.458, 36.744, 38.887, 40.173, 41.03, 41.887, 42.315, 43.173, 43.601, 45.744, 47.03, 47.458, 47.887, 48.744, 49.601, 50.458, 52.173, 53.03, 53.887, 54.744, 55.601, 56.458, 57.315, 57.744, 59.03, 59.887, 60.315, 62.887, 63.744, 64.173, 66.315, 67.601, 68.458, 69.744, 71.03, 73.173, 74.458, 74.887, 75.315, 75.744, 76.173, 77.03, 77.887, 78.744, 80.458, 80.887, 82.173, 83.03, 83.887, 84.744, 85.601, 86.03, 86.458, 87.315, 88.173, 89.887, 90.315, 91.173, 91.601, 93.315, 93.744, 94.601, 95.03, 95.458, 95.887, 96.744, 97.173, 98.458, 100.173, 100.601, 101.458, 101.887, 102.315, 102.744, 103.173, 105.744, 108.744, 112.601, 116.03, 117.315, 117.744, 119.03, 120.744, 121.173, 122.458, 122.887, 123.315, 124.173, 124.601, 125.458, 125.887, 128.03, 129.315, 129.744, 130.173, 134.887, 135.744, 140.03, 141.744, 143.458, 144.744, 145.173, 146.458, 148.601, 149.887, 150.744, 152.03, 152.887, 153.315, 155.458, 156.744, 157.173, 157.601, 158.03, 158.887, 160.173, 160.601, 163.601, 164.887, 165.315, 165.744, 166.173, 167.03, 167.458, 167.887, 168.315, 170.458, 172.601, 173.458, 173.887, 175.601, 176.03, 176.887, 177.315, 177.744, 178.173, 179.458, 180.315, 180.744, 182.887, 184.173, 184.601, 185.03, 185.887, 186.315, 187.601, 188.03, 189.315, 189.744, 191.03, 192.315, 192.744, 193.173, 193.601, 194.458, 194.887, 195.744, 196.601, 197.887, 198.315, 199.601, 200.03, 200.887, 201.315, 203.458, 204.315, 204.744, 205.173, 205.601, 206.887, 207.744, 208.173, 210.315, 211.173, 211.601, 212.03, 212.458, 212.887, 213.315, 213.744],
};
