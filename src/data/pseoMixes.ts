import { MixValues, SleepTimerMinutes } from '../audio/types';

export type MixCategory = 'Deep Focus' | 'Sleep' | 'Masking' | 'Relaxation';

export interface PseoMixPage {
  slug: string;
  category: MixCategory;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  shortSummary: string;
  whyItWorks: string;
  listeningTips: string[];
  recommendedTimerMinutes: SleepTimerMinutes;
  values: MixValues;
  relatedSlugs: string[];
}

export const PSEO_MIXES: PseoMixPage[] = [
  {
    slug: 'brown-noise-for-adhd-focus',
    category: 'Deep Focus',
    seoTitle: 'Brown Noise for ADHD & Focus – CalmDrift',
    metaDescription:
      'Listen to smooth brown noise blended with gentle rain to quiet racing thoughts, support ADHD focus, and stay on task without distracting audio loops.',
    h1: 'Brown Noise for ADHD & Focus',
    shortSummary: 'Deep low rumble that quiets racing thoughts and anchors focus.',
    whyItWorks:
      'Brown noise softens sharp highs into a warm, waterfall-like bass sound. It gives a restless mind something steady to rest on without fatiguing your ears during long work blocks.',
    listeningTips: [
      'Keep volume around 45–60% for a soft background blanket.',
      'Pair with headphones or speakers during 45-minute focus blocks.',
      'Keep Gentle Rain at 20% for a slightly lighter top texture.',
    ],
    recommendedTimerMinutes: 0,
    values: {
      white: 0,
      pink: 15,
      brown: 75,
      rain: 20,
      thunder: 0,
      wind: 0,
      waves: 0,
      fireplace: 0,
    },
    relatedSlugs: [
      'deep-work-programming-soundscape',
      'white-noise-for-studying',
      'open-office-distraction-masking',
    ],
  },
  {
    slug: 'rain-and-thunder-for-sleeping',
    category: 'Sleep',
    seoTitle: 'Rain & Thunder for Deep Sleep – CalmDrift',
    metaDescription:
      'Fall asleep faster with steady rainfall and soft distant thunder. Built-in 60-minute sleep timer fades gently to silence so you stay asleep.',
    h1: 'Rain & Thunder for Deep Sleep',
    shortSummary: 'Steady evening rain over soft thunder to help you fall asleep faster.',
    whyItWorks:
      'Consistent rain masks sudden house creaks and street traffic that wake light sleepers, while distant thunder adds a calm rhythm before bed.',
    listeningTips: [
      'Turn on Night Mode before setting your phone or laptop by the bed.',
      'Use the 45 or 60-minute timer for a gentle 30-second fade to silence.',
      'Lower Distant Thunder to 20% if your speakers have heavy bass.',
    ],
    recommendedTimerMinutes: 60,
    values: {
      white: 0,
      pink: 0,
      brown: 20,
      rain: 75,
      thunder: 38,
      wind: 12,
      waves: 0,
      fireplace: 0,
    },
    relatedSlugs: [
      'midnight-storm-cabin-shelter',
      'ocean-waves-for-insomnia',
      'cozy-rain-and-fireplace',
    ],
  },
  {
    slug: 'white-noise-for-studying',
    category: 'Deep Focus',
    seoTitle: 'White Noise for Studying – CalmDrift',
    metaDescription:
      'Block out dorm hallways, library whispers, and street noise with balanced white and pink noise made for long study sessions and exam prep.',
    h1: 'White Noise for Studying',
    shortSummary: 'Steady static blend that softens background chatter while you study.',
    whyItWorks:
      'White noise fills the room with an even blanket of sound, making sudden bursts of nearby conversation less noticeable so you stay focused on your notes.',
    listeningTips: [
      '50% White + 30% Pink Noise masks voices without sounding harsh.',
      'Use the 45-minute timer as a quiet study block marker.',
      'Keep volume comfortable so your ears stay fresh.',
    ],
    recommendedTimerMinutes: 45,
    values: {
      white: 50,
      pink: 30,
      brown: 15,
      rain: 0,
      thunder: 0,
      wind: 0,
      waves: 0,
      fireplace: 0,
    },
    relatedSlugs: [
      'brown-noise-for-adhd-focus',
      'open-office-distraction-masking',
      'deep-work-programming-soundscape',
    ],
  },
  {
    slug: 'pink-noise-for-tinnitus-relief',
    category: 'Masking',
    seoTitle: 'Pink Noise for Tinnitus Relief – CalmDrift',
    metaDescription:
      'Soothing pink noise and gentle rain crafted to soften high-pitched ringing in quiet rooms without harsh static.',
    h1: 'Pink Noise for Tinnitus Relief',
    shortSummary: 'Warm pink noise and light rain to soften ringing in quiet rooms.',
    whyItWorks:
      'Total silence makes ear ringing stand out. Pink noise softens sharp high tones into a natural rain-like sound that blends smoothly with ringing.',
    listeningTips: [
      'Set volume just below your ringing so it blends gently instead of overpowering.',
      'Adjust Gentle Rain between 30–50% to match higher tones.',
      'Use a quiet bedside speaker rather than earbuds at bedtime.',
    ],
    recommendedTimerMinutes: 90,
    values: {
      white: 0,
      pink: 68,
      brown: 18,
      rain: 36,
      thunder: 0,
      wind: 0,
      waves: 0,
      fireplace: 0,
    },
    relatedSlugs: [
      'ocean-waves-for-insomnia',
      'rain-and-thunder-for-sleeping',
      'soft-wind-and-rain-for-reading',
    ],
  },
  {
    slug: 'ocean-waves-for-insomnia',
    category: 'Sleep',
    seoTitle: 'Ocean Waves for Insomnia – CalmDrift',
    metaDescription:
      'Slow, rolling ocean waves and soft coastal breeze designed to calm restless nights with a gentle 30-second sleep fade.',
    h1: 'Ocean Waves for Insomnia',
    shortSummary: 'Slow rolling surf that paces calm breathing on restless nights.',
    whyItWorks:
      'The unhurried rise and wash of ocean waves mirrors relaxed breathing, with continuous live sound so you never hear a repeating audio cut.',
    listeningTips: [
      'Match your slow exhales to each receding wave for a few minutes.',
      'Raise Pink Noise slightly if you need extra street-noise masking.',
      'Set the 60-minute Sleep Timer before turning off your lamp.',
    ],
    recommendedTimerMinutes: 60,
    values: {
      white: 0,
      pink: 15,
      brown: 0,
      rain: 0,
      thunder: 0,
      wind: 28,
      waves: 78,
      fireplace: 0,
    },
    relatedSlugs: [
      'meditation-ocean-breeze',
      'rain-and-thunder-for-sleeping',
      'pink-noise-for-tinnitus-relief',
    ],
  },
  {
    slug: 'cozy-rain-and-fireplace',
    category: 'Relaxation',
    seoTitle: 'Cozy Rain & Fireplace – CalmDrift',
    metaDescription:
      'Unwind beside a warm crackling fireplace while soft rain falls outside. Free browser sound mixer with custom volume sliders.',
    h1: 'Cozy Rain & Fireplace',
    shortSummary: 'Warm crackling fireplace sheltered beneath steady evening rain.',
    whyItWorks:
      'Pairing a crackling hearth with steady rain creates an indoor shelter feel that helps you unwind at the end of the day.',
    listeningTips: [
      'Slide Cozy Fireplace to 70% for louder crackles, or 45% for gentle warmth.',
      'Great while reading, journaling, or drinking tea before sleep.',
      'Save your custom ratio under Saved Mixes for one-click recall.',
    ],
    recommendedTimerMinutes: 45,
    values: {
      white: 0,
      pink: 0,
      brown: 15,
      rain: 55,
      thunder: 0,
      wind: 10,
      waves: 0,
      fireplace: 65,
    },
    relatedSlugs: [
      'midnight-storm-cabin-shelter',
      'soft-wind-and-rain-for-reading',
      'rain-and-thunder-for-sleeping',
    ],
  },
  {
    slug: 'soft-wind-and-rain-for-reading',
    category: 'Relaxation',
    seoTitle: 'Soft Wind & Rain for Reading – CalmDrift',
    metaDescription:
      'An airy blend of gentle breeze and light rainfall made for quiet reading, writing, and calm evenings.',
    h1: 'Soft Wind & Rain for Reading',
    shortSummary: 'Light breeze and soft rain that keep reading calm and clear.',
    whyItWorks:
      'Keeping Soft Wind and light Gentle Rain at the center clears away sharp room noises without feeling heavy while you read.',
    listeningTips: [
      'Keep overall volume gentle around 30–45%.',
      'Add 15% Cozy Fireplace on cold evenings.',
      'Copy the mix link to bookmark your reading setup.',
    ],
    recommendedTimerMinutes: 30,
    values: {
      white: 0,
      pink: 10,
      brown: 0,
      rain: 48,
      thunder: 0,
      wind: 58,
      waves: 0,
      fireplace: 0,
    },
    relatedSlugs: [
      'cozy-rain-and-fireplace',
      'meditation-ocean-breeze',
      'brown-noise-for-adhd-focus',
    ],
  },
  {
    slug: 'deep-work-programming-soundscape',
    category: 'Deep Focus',
    seoTitle: 'Deep Work & Coding Focus – CalmDrift',
    metaDescription:
      'Steady brown noise, soft rain, and light wind built for developers, writers, and deep focus sessions without distracting lyrics.',
    h1: 'Deep Work & Coding Focus',
    shortSummary: 'Steady, lyric-free brown noise and rain for uninterrupted work blocks.',
    whyItWorks:
      'Music with vocals competes with reading and writing. This steady blend keeps your workspace calm and predictable for hours.',
    listeningTips: [
      'Press Spacebar anytime to pause or resume before quick calls.',
      'Keep Brown Noise around 60% to soften keyboard clicks.',
      'Keep CalmDrift in a pinned tab—it runs offline with zero downloads.',
    ],
    recommendedTimerMinutes: 0,
    values: {
      white: 0,
      pink: 20,
      brown: 60,
      rain: 40,
      thunder: 0,
      wind: 15,
      waves: 0,
      fireplace: 0,
    },
    relatedSlugs: [
      'brown-noise-for-adhd-focus',
      'open-office-distraction-masking',
      'white-noise-for-studying',
    ],
  },
  {
    slug: 'baby-sleep-shushing-white-noise',
    category: 'Sleep',
    seoTitle: 'Gentle Noise for Baby Sleep – CalmDrift',
    metaDescription:
      'Soft pink and brown noise mixed with gentle rain to help babies settle calmly and sleep through everyday household sounds.',
    h1: 'Gentle Noise for Baby Sleep',
    shortSummary: 'Soft shushing pink and brown warmth for calm baby naps and sleep.',
    whyItWorks:
      'Soft low tones feel comforting for babies while gently covering sudden household sounds like doors or footsteps.',
    listeningTips: [
      'Place the speaker a few feet from the crib at a soft whisper volume.',
      'Keep White Noise low; Pink and Brown Noise sound much gentler.',
      'Use the 90-minute timer for naps or leave steady overnight.',
    ],
    recommendedTimerMinutes: 90,
    values: {
      white: 18,
      pink: 55,
      brown: 45,
      rain: 20,
      thunder: 0,
      wind: 0,
      waves: 0,
      fireplace: 0,
    },
    relatedSlugs: [
      'rain-and-thunder-for-sleeping',
      'ocean-waves-for-insomnia',
      'pink-noise-for-tinnitus-relief',
    ],
  },
  {
    slug: 'meditation-ocean-breeze',
    category: 'Relaxation',
    seoTitle: 'Ocean Waves for Meditation – CalmDrift',
    metaDescription:
      'Uncluttered ocean waves and gentle breeze for breathwork, mindfulness, and quiet afternoon resets.',
    h1: 'Ocean Waves for Meditation',
    shortSummary: 'Spacious coastal waves and soft wind for breathwork and stillness.',
    whyItWorks:
      'With no chimes or voices, slow ocean surf gives your attention one simple natural rhythm to return to.',
    listeningTips: [
      'Set the 15-minute timer to end softly without a loud alarm.',
      'Breathe in slowly as each wave builds, and exhale as it washes out.',
      'Switch to Night Mode for low-light evening sessions.',
    ],
    recommendedTimerMinutes: 15,
    values: {
      white: 0,
      pink: 0,
      brown: 10,
      rain: 0,
      thunder: 0,
      wind: 42,
      waves: 72,
      fireplace: 0,
    },
    relatedSlugs: [
      'ocean-waves-for-insomnia',
      'soft-wind-and-rain-for-reading',
      'cozy-rain-and-fireplace',
    ],
  },
  {
    slug: 'open-office-distraction-masking',
    category: 'Masking',
    seoTitle: 'Open Office Noise Masking – CalmDrift',
    metaDescription:
      'Mask nearby conversations, cafe chatter, and open-plan office distractions using balanced rain, pink, and white noise.',
    h1: 'Open Office Noise Masking',
    shortSummary: 'Balanced rain and static tuned to blur nearby speech in busy spaces.',
    whyItWorks:
      'Layering Gentle Rain with Pink and White Noise fills the same sound range as human voices, turning nearby chatter into soft background texture.',
    listeningTips: [
      'Closed-back headphones or earbuds block chatter best at moderate volume.',
      'Raise White Noise up to 45% if loud voices still cut through.',
      'Click Copy Mix Link to share this setup with teammates.',
    ],
    recommendedTimerMinutes: 0,
    values: {
      white: 35,
      pink: 48,
      brown: 28,
      rain: 45,
      thunder: 0,
      wind: 0,
      waves: 0,
      fireplace: 0,
    },
    relatedSlugs: [
      'white-noise-for-studying',
      'deep-work-programming-soundscape',
      'brown-noise-for-adhd-focus',
    ],
  },
  {
    slug: 'midnight-storm-cabin-shelter',
    category: 'Sleep',
    seoTitle: 'Midnight Storm & Cabin Hearth – CalmDrift',
    metaDescription:
      'Steady rainstorm, distant rolling thunder, soft wind, and a warm crackling cabin fireplace—synthesized live with zero downloads.',
    h1: 'Midnight Storm & Cabin Hearth',
    shortSummary: 'Night rainstorm and distant thunder paired with a warm cabin fireplace.',
    whyItWorks:
      'Thunder and fireplace warmth create a rich low rumble while rain covers outside noise, giving you a cozy indoor shelter feel.',
    listeningTips: [
      'Start playback 15 minutes before bed while winding down.',
      'Set the 60-minute Sleep Timer to fade smoothly to silence.',
      'Lower Soft Wind to 10% for calmer rain without gusts.',
    ],
    recommendedTimerMinutes: 60,
    values: {
      white: 0,
      pink: 0,
      brown: 18,
      rain: 70,
      thunder: 45,
      wind: 32,
      waves: 0,
      fireplace: 55,
    },
    relatedSlugs: [
      'cozy-rain-and-fireplace',
      'rain-and-thunder-for-sleeping',
      'ocean-waves-for-insomnia',
    ],
  },
];

export function getMixBySlug(slug: string): PseoMixPage | undefined {
  return PSEO_MIXES.find((mix) => mix.slug === slug);
}
