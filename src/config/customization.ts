import mascotNeutralImg from '../assets/images/mascot_neutral_1797856854841.jpg';
import envelopeImg from '../assets/images/surprise_envelope_1797856855466.jpg';
import giftBoxImg from '../assets/images/mystery_gift_box_1797856854511.jpg';
import {
  DEFAULT_MEMORY_BOOK_ENTRIES,
  type MemoryBookEntry,
} from './memoryBook';

export { DEFAULT_MEMORY_BOOK_ENTRIES, type MemoryBookEntry };

export type SceneId =
  | 'intro'
  | 'choice'
  | 'world'
  | 'memory'
  | 'stickers'
  | 'letter'
  | 'gift'
  | 'cake'
  | 'milk'
  | 'finale'
  | 'end';

export interface MemoryPhoto {
  id: string;
  src: string;
  caption: string;
  dateLabel: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  reactionCorrect: string;
  reactionFun: string;
}

export interface PinkMascotVideos {
  angry: string;
  side_hm: string;
  pout_side: string;
  hop: string;
  heart_reach: string;
  shy: string;
  excited_halo: string;
  wave: string;
  hug_heart: string;
  shocked: string;
}

export interface BirthdayConfig {
  recipientName: string;
  senderName: string;
  siteTitle: string;
  intro: {
    kicker: string;
    greeting: string;
    subtitle: string;
    ctaLabel: string;
  };
  choice: {
    headline: string;
    question: string;
    yesLabel: string;
    noLabel: string;
  };
  envelope: {
    prompt: string;
    message: string;
    signature: string;
    continueLabel: string;
  };
  world: {
    welcomeTitle: string;
    welcomeSubtitle: string;
  };
  letter: {
    heading: string;
    salutation: string;
    paragraphs: string[];
    shayari?: string[];
    questions?: Array<{
      id: string;
      prompt: string;
      options?: string[];
      reply?: string;
    }>;
    psSecret: string;
    closing: string;
  };
  memoryBook: MemoryBookEntry[];
  memories: MemoryPhoto[];
  quiz: QuizQuestion[];
  fortunes: string[];
  customStickerImages: Record<string, string>;
  gift: {
    eyebrow: string;
    title: string;
    revealTitle: string;
    revealMessage: string;
    voucherLabel: string;
  };
  cake: {
    introLabel: string;
    celebrationHeadline: string;
    wishPrompt: string;
    wishGrantedMessage: string;
  };
  finale: {
    eyebrow: string;
    headline: string;
    message: string;
    replayLabel: string;
  };
  media: {
    backgroundVideo: string;
    cakeVideo: string;
    cakePrankVideo: string;
    carrySequenceVideo: string;
    carryPosterImage: string;
    envelopeImage: string;
    giftBoxImage: string;
    mascotNeutralImage: string;
    blueCutoutImage: string;
    pinkCutoutImage: string;
    pinkSurprisedCutoutImage: string;
    pinkHappyCutoutImage: string;
    cutouts: {
      pink: {
        wave: string;
        shy: string;
        heart_reach: string;
        hug_heart: string;
        excited_halo: string;
        hop: string;
        surprised: string;
      };
      blue: {
        happy: string;
        wave: string;
        loving: string;
        celebrating: string;
        shocked: string;
      };
    };
    pinkMascotVideos: PinkMascotVideos;
    mascotVideos: {
      waving: string;
      celebrating: string;
      shocked: string;
      sleepy: string;
      dramatic_crying: string;
      loving: string;
    };
    audio: {
      backgroundMusicUrl: string;
      celebrationSfxUrl: string;
    };
    customStickers: {
      aadvika: {
        smile: string;
        excited: string;
        sleepy: string;
        peace: string;
        grumpy: string;
        cheer: string;
        thinking: string;
        blush: string;
        peek: string;
      };
      rudransh: {
        smile: string;
        point: string;
        sleepy: string;
        cool: string;
        grumpy: string;
        cheer: string;
        thinking: string;
        blush: string;
        peek: string;
      };
      couple: {
        admire: string;
        kiss: string;
        heartHands: string;
        peace: string;
        fight: string;
        backHug: string;
        pillowPeek: string;
        hug: string;
        pout: string;
        softGaze: string;
        kiss2: string;
        forever: string;
      };
    };
  };
}

export const DEFAULT_BIRTHDAY_CONFIG: BirthdayConfig = {
  recipientName: 'Aadvika',
  senderName: 'Rudransh',
  siteTitle: 'For Aadvika · 3rd January',
  intro: {
    kicker: '3rd January',
    greeting: 'Hey {{name}}!',
    subtitle:
      'I put together a little surprise world just for you—a few honest words, our favorite memories, and a couple of funny jokes. Ready to look inside?',
    ctaLabel: 'OPEN MY SURPRISE',
  },
  choice: {
    headline: 'Ek Quick Sawal Pehle!',
    question:
      'Ready ho thode surprises, inside jokes aur halki si taang-kheechni ke liye?',
    yesLabel: 'YES, SHOW ME!',
    noLabel: 'Not Yet',
  },
  envelope: {
    prompt: 'Badi mushkil aur shiddat se likha hai—wax seal pe tap karke kholo!',
    message: '3rd January feels even brighter knowing you are smiling while reading this.',
    signature: 'For {{name}}, from me',
    continueLabel: 'ENTER SURPRISE WORLD',
  },
  world: {
    welcomeTitle: 'Welcome, {{name}}!',
    welcomeSubtitle:
      'Explore all six chapters: open my wax-sealed letter, match stickers to fill the Golden Key, unlock our Memory Book, unwrap your VIP Pass, make a wish, and open one last funny prank!',
  },
  letter: {
    heading: 'A Letter For {{name}}',
    salutation: 'Dear {{name}},',
    paragraphs: [
      'Pata hai, ye letter likhne baithne se pehle maine bahut socha tha ki aakhir shuruaat kahan se karun. Tumhari tareef karna bhi koi aasaan kaam thodi hai, Madam Ji! Itni saari baatein hain ki samajh hi nahi aa raha tha pehle kya likhun aur kya chhodun. Khair, bhool-chook maaf. Let\'s start!',
      'Dekho, tumhari baat ho aur khubsurti ki nahi, ye nahi ho sakta! Toh wahi se maine bhi start kar diya. Sabse pehle tumhari aankhein! Seriously, itni pyaari aankhein hain tumhari ki kabhi-kabhi bas dekhta hi reh jaata hoon. Tum khud dekh lo, Chanda Mama mein bhi daag hai, lekin tum mein toh woh bhi nahi. Aur tumhari smile toh alag hi level hai. Tumne Bhagwan ko bhi daanta hoga, pakka likhwa lo, tabhi itne aaram se tumko banaya hai!',
      'Waise, Madam Ji, kuch complaints bhi hain! Snapchat delete karke baithi ho, messages dekhkar kabhi-kabhi gayab ho jaati ho. Ab main kya samjhun? Naya boyfriend mil gaya hai ya Naman ka call aa raha hai? Inhi mein se kuch hoga, varna... let me guess, shaadi toh nahi ho rahi aapki? 😂',
      'Aur ek baat, tumhare aur Naman ke naam ko mila kar ek naam socha hai — AAV-MAN!',
      'Well, back on the topic!',
      'Ek memory jo main shayad kabhi nahi bhoolunga, woh hai 22 August 2026, 9:26 PM. Tumhara woh "I HATE U" wala jhooth! Itna ajeeb idea tha, like seedha-seedha nahi bola gaya, toh jhooth bol rahi ho? Wahh! Aur sach bataun, us waqt jitni khushi hui thi, woh words mein explain karna mushkil hai.',
      'Kabhi-kabhi sochta hoon ki tum saamne hoti ho toh main itna chup kyun ho jaata hoon. Ghar par toh poori planning hoti hai ki aaj ye bolunga, woh bolunga, lekin tumhare aate hi sab gayab! Bas ek din, {{name}}, sirf ek din tumhare saath spend karna hai, masti karni hai, ghoomna hai!',
      'Aur haan, Snapchat ke liye genuinely sorry. Meri wajah se tumhe itni problem hui. Aur meri taraf se ek bada sa THANK YOU — meri life mein aane aur itni saari achhi memories dene ke liye.',
      'Mushkil se mere paas 2 saal bache hain, ismein toh khone wala hoon tumko... Par college ke baad bhool toh nahi jaogi na? Aur haan, ek promise yaad hai? Maine kaha tha na, chahe kuch bhi ho jaaye, main tumhe kabhi nahi bhoolunga. I meant every word of it.',
      'Bas hamesha aise hi rehna — thodi funny, thodi pagal aur meri favourite!',
      'Aur haan, birthday hai toh aaj ke din gussa thoda kam karna. Baaki Naman se bol dunga, bacha karwa dena! (IS WALE KE LIYE SACCHI SORRY!) 😂',
    ],
    shayari: [
      'Dimaag thoda chhota hai, par gussa full toofan hai,',
      'Aankhein itni qatil hain ki mushkil meri jaan hai!',
      'Naman-Aarav ke naam se seedha jal jaati ho,',
      'Phir bhi pata nahi kyun—yaad sabse zyada tumhi aati ho! 😂💖',
    ],
    psSecret:
      'P.S. Zyada blush mat karo—abhi aage aur bhi surprises hain! 😂',
    closing: 'Happy Birthday, {{name}}! ❤️',
  },
  memoryBook: DEFAULT_MEMORY_BOOK_ENTRIES,
  memories: [],
  quiz: [
    {
      id: 'q1',
      prompt: 'What is {{name}}’s Official 14th Birthday Rule #1?',
      options: [
        'Cake and smiles first, rules tomorrow!',
        'Wake up at 6 AM sharp',
        'Wait quietly until evening',
      ],
      correctIndex: 0,
      reactionCorrect: '100% right! Extra frosting approved!',
      reactionFun: 'Nice try—I’m on team cake-for-breakfast too!',
    },
  ],
  fortunes: [
    '3rd January forecast: good vibes, great laughs, and zero boring moments.',
    'Plot twist: your 14th year is going to be ridiculously bright and lucky.',
  ],
  customStickerImages: {},
  gift: {
    eyebrow: 'Rudransh Special Edition',
    title: 'Mystery 3D Gift Box',
    revealTitle: 'One-Time Valid VIP Pass',
    revealMessage:
      'One-time valid pass—Rudransh Special Edition! Isme sirf kuch khaas logon ko mere se direct eye-contact karne ka chance milta hai, aur bagal wali bottle peene ka bhi (well… yeh special Desi Omendra Edition dudu hai! 😂). Valid sirf {{name}} ke liye—hehehehe!',
    voucherLabel: '3rd Jan Special · No refunds, zero exchanges!',
  },
  cake: {
    introLabel: 'Take a deep breath, smile wide, and see what I brought for you...',
    celebrationHeadline: 'MAKE A WISH, {{name}}!',
    wishPrompt:
      'Close your eyes for two seconds, think of your best wish for the year ahead, and tap below to lock it in the stars!',
    wishGrantedMessage:
      'Your wish is officially locked in! Now go enjoy every single moment of today! 🎉',
  },
  finale: {
    eyebrow: '3rd January · Made just for you',
    headline: 'JUST FOR YOU, {{name}}!',
    message:
      'Thank you for being so genuinely sweet, funny, and impossible not to smile around. Hope this made your day feel extra special!',
    replayLabel: 'REPLAY',
  },
  media: {
    backgroundVideo:
      '/assets/aistudio/Animated_birthday_background_video_20c2a6fa_cffae0be.mp4',
    cakeVideo:
      '/assets/aistudio/3D_animated_birthday_cake_reveal_f952f0e4_98fd1d7e.mp4',
    cakePrankVideo: '/assets/mascot/cake_throw_prank.mp4',
    carrySequenceVideo: '/assets/mascot/carry_sequence.mp4',
    carryPosterImage: '/assets/mascot/carry_poster.jpg',
    envelopeImage: envelopeImg,
    giftBoxImage: giftBoxImg,
    mascotNeutralImage: mascotNeutralImg,
    blueCutoutImage: '/assets/mascot/blue_cutout.png',
    pinkCutoutImage: '/assets/mascot/pink_cutout.png',
    pinkSurprisedCutoutImage: '/assets/mascot/pink_surprised_cutout.png',
    pinkHappyCutoutImage: '/assets/mascot/pink_happy_cutout.png',
    cutouts: {
      pink: {
        wave: '/assets/mascot/cutouts/pink_winter.png',
        shy: '/assets/mascot/cutouts/pink_winter.png',
        heart_reach: '/assets/mascot/cutouts/pink_winter.png',
        hug_heart: '/assets/mascot/cutouts/pink_winter.png',
        excited_halo: '/assets/mascot/cutouts/pink_winter.png',
        hop: '/assets/mascot/cutouts/pink_winter.png',
        surprised: '/assets/mascot/pink_surprised_cutout.png',
      },
      blue: {
        happy: '/assets/mascot/cutouts/blue_winter.png',
        wave: '/assets/mascot/cutouts/blue_winter.png',
        loving: '/assets/mascot/cutouts/blue_winter.png',
        celebrating: '/assets/mascot/cutouts/blue_winter.png',
        shocked: '/assets/mascot/cutouts/blue_shocked.png',
      },
    },
    pinkMascotVideos: {
      angry: '/assets/mascot/pink/pink_angry.mp4',
      side_hm: '/assets/mascot/pink/pink_side_hm.mp4',
      pout_side: '/assets/mascot/pink/pink_pout_side.mp4',
      hop: '/assets/mascot/pink/pink_hop.mp4',
      heart_reach: '/assets/mascot/pink/pink_heart_reach.mp4',
      shy: '/assets/mascot/pink/pink_shy.mp4',
      excited_halo: '/assets/mascot/pink/pink_excited_halo.mp4',
      wave: '/assets/mascot/pink/pink_wave.mp4',
      hug_heart: '/assets/mascot/pink/pink_hug_heart.mp4',
      shocked: '/assets/mascot/pink/pink_shocked.mp4',
    },
    mascotVideos: {
      waving: '/assets/mascot/waving.mp4',
      celebrating: '/assets/mascot/celebrating.mp4',
      shocked: '/assets/mascot/shocked.mp4',
      sleepy: '/assets/mascot/sleepy.mp4',
      dramatic_crying: '/assets/mascot/dramatic_crying.mp4',
      loving: '/assets/mascot/loving.mp4',
    },
    audio: {
      backgroundMusicUrl: '',
      celebrationSfxUrl: '',
    },
    customStickers: {
      aadvika: {
        smile: '/assets/custom/aadvika_smile.png',
        excited: '/assets/custom/aadvika_excited.png',
        sleepy: '/assets/custom/aadvika_sleepy.png',
        peace: '/assets/custom/aadvika_peace.png',
        grumpy: '/assets/custom/aadvika_grumpy.png',
        cheer: '/assets/custom/aadvika_cheer.png',
        thinking: '/assets/custom/aadvika_thinking.png',
        blush: '/assets/custom/aadvika_blush.png',
        peek: '/assets/custom/aadvika_peek.png',
      },
      rudransh: {
        smile: '/assets/custom/rudransh_smile.png',
        point: '/assets/custom/rudransh_point.png',
        sleepy: '/assets/custom/rudransh_sleepy.png',
        cool: '/assets/custom/rudransh_cool.png',
        grumpy: '/assets/custom/rudransh_grumpy.png',
        cheer: '/assets/custom/rudransh_cheer.png',
        thinking: '/assets/custom/rudransh_thinking.png',
        blush: '/assets/custom/rudransh_blush.png',
        peek: '/assets/custom/rudransh_peek.png',
      },
      couple: {
        admire: '/assets/custom/couple_admire.png',
        kiss: '/assets/custom/couple_kiss.png',
        heartHands: '/assets/custom/couple_heart_hands.png',
        peace: '/assets/custom/couple_peace.png',
        fight: '/assets/custom/couple_fight.png',
        backHug: '/assets/custom/couple_back_hug.png',
        pillowPeek: '/assets/custom/couple_pillow_peek.png',
        hug: '/assets/custom/couple_hug.png',
        pout: '/assets/custom/couple_pout.png',
        softGaze: '/assets/custom/couple_soft_gaze.png',
        kiss2: '/assets/custom/couple_kiss_2.png',
        forever: '/assets/custom/couple_forever.png',
      },
    },
  },
};

export const CONFIG_STORAGE_KEY = 'birthday-surprises-config-v16';

export function loadStoredConfig(): BirthdayConfig {
  if (typeof window === 'undefined') {
    return DEFAULT_BIRTHDAY_CONFIG;
  }
  try {
    const raw = window.localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return DEFAULT_BIRTHDAY_CONFIG;
    const parsed = JSON.parse(raw) as Partial<BirthdayConfig>;
    return mergeBirthdayConfig(DEFAULT_BIRTHDAY_CONFIG, parsed);
  } catch {
    return DEFAULT_BIRTHDAY_CONFIG;
  }
}

export function saveStoredConfig(config: BirthdayConfig): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore quota errors gracefully when photos are large
  }
}

export function mergeBirthdayConfig(
  base: BirthdayConfig,
  override: Partial<BirthdayConfig>
): BirthdayConfig {
  return {
    ...base,
    ...override,
    intro: { ...base.intro, ...(override.intro ?? {}) },
    choice: { ...base.choice, ...(override.choice ?? {}) },
    envelope: { ...base.envelope, ...(override.envelope ?? {}) },
    world: { ...base.world, ...(override.world ?? {}) },
    letter: {
      ...base.letter,
      ...(override.letter ?? {}),
      paragraphs:
        Array.isArray(override.letter?.paragraphs) && override.letter.paragraphs.length > 0
          ? override.letter.paragraphs
          : base.letter.paragraphs,
    },
    memoryBook:
      Array.isArray(override.memoryBook) && override.memoryBook.length > 0
        ? override.memoryBook
        : base.memoryBook,
    memories: Array.isArray(override.memories) ? override.memories : base.memories,
    quiz:
      Array.isArray(override.quiz) && override.quiz.length > 0 ? override.quiz : base.quiz,
    fortunes:
      Array.isArray(override.fortunes) && override.fortunes.length > 0
        ? override.fortunes
        : base.fortunes,
    customStickerImages:
      override.customStickerImages && typeof override.customStickerImages === 'object'
        ? override.customStickerImages
        : base.customStickerImages,
    gift: { ...base.gift, ...(override.gift ?? {}) },
    cake: { ...base.cake, ...(override.cake ?? {}) },
    finale: { ...base.finale, ...(override.finale ?? {}) },
    media: base.media,
  };
}
