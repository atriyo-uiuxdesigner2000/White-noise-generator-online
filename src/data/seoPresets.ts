import { MixValues, SleepTimerMinutes } from '../audio/types';

export type PresetGroup = 'By Use Case' | 'By Sound Mix';

export interface SeoFaqItem {
  question: string;
  answer: string;
}

export interface SeoPresetPage {
  slug: string;
  group: PresetGroup;
  linkLabel: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  shortSummary: string;
  whyTitle: string;
  whyItWorks: string;
  listeningTips: string[];
  faqs: SeoFaqItem[];
  recommendedTimerMinutes: SleepTimerMinutes;
  values: MixValues;
  relatedSlugs: string[];
}

export const GENERAL_FAQS: SeoFaqItem[] = [
  {
    question: 'Does this white noise and rain mixer use audio files or MP3 loops?',
    answer:
      'No. Every sound is synthesized live inside your browser using the Web Audio API, so there are zero downloads, zero bandwidth costs, and no audible loop seams.',
  },
  {
    question: 'How does the Sleep Timer fade out?',
    answer:
      'When you set a timer (15 to 90 minutes), playback stays steady until the final 30 seconds, when master volume fades smoothly to silence so you do not wake up suddenly.',
  },
  {
    question: 'Can I save or share a custom sound mix without an account?',
    answer:
      'Yes. You can save unlimited mixes locally in your browser under Saved Custom Mixes or click Copy Mix Link to share your exact slider levels in a URL.',
  },
];

export const SEO_PRESETS: SeoPresetPage[] = [
  {
    slug: 'white-noise-for-sleeping',
    group: 'By Use Case',
    linkLabel: 'White Noise for Sleeping',
    seoTitle: 'Free White Noise & Rain for Deep Sleep Online',
    metaDescription:
      'Fall asleep faster with free online white noise and gentle rain. Includes a 60-minute sleep timer that fades smoothly to silence with zero audio loops.',
    h1: 'Free White Noise & Rain for Deep Sleep Online',
    shortSummary:
      'Gentle rain paired with soft white noise to block sudden nighttime sounds and help you stay asleep.',
    whyTitle: 'Why this sound mix works for deep sleep',
    whyItWorks:
      'Sudden noises like street traffic, creaking floorboards, or hallway footsteps trigger light awakenings even when you feel tired. Blending 60% Gentle Rain with 35% White Noise raises your room’s background floor evenly so abrupt sounds blend away.',
    listeningTips: [
      'Set the Sleep Timer to 60 minutes so playback fades smoothly over the final 30 seconds.',
      'Turn on Night Mode in the top bar to dim the screen in a dark bedroom.',
      'Keep volume at a soft conversational level rather than full blast.',
    ],
    faqs: [
      {
        question: 'Is it safe to play white noise and rain all night?',
        answer:
          'Yes, as long as the volume stays at a comfortable room level (around 45–55 dB). You can also set the 60-minute or 90-minute Sleep Timer if you prefer silence after falling asleep.',
      },
      {
        question: 'Why combine rain with white noise instead of using rain alone?',
        answer:
          'Gentle rain adds pleasant natural texture, while white noise fills in higher frequencies so sharp clicks or voices from outside are masked more reliably.',
      },
      {
        question: 'Will the sound cut off abruptly when the timer ends?',
        answer:
          'No. During the last 30 seconds of the Sleep Timer, the mixer smoothly fades master volume down to zero so you are never startled awake.',
      },
    ],
    recommendedTimerMinutes: 60,
    values: {
      white: 35,
      pink: 0,
      brown: 0,
      rain: 60,
      thunder: 0,
      wind: 0,
      waves: 0,
      fireplace: 0,
    },
    relatedSlugs: [
      'heavy-rain-sounds-for-sleep',
      'rain-and-white-noise-mixer',
      'white-noise-for-babies',
    ],
  },
  {
    slug: 'white-noise-for-studying',
    group: 'By Use Case',
    linkLabel: 'White Noise for Studying',
    seoTitle: 'White Noise & Rain Sounds for Studying & Exam Focus',
    metaDescription:
      'Block dorm noise, cafe chatter, and library distractions with balanced white noise and rain tuned for studying and exam preparation.',
    h1: 'White Noise & Rain Sounds for Studying & Exam Focus',
    shortSummary:
      'Balanced white noise and steady rainfall tuned to block nearby chatter during long study sessions.',
    whyTitle: 'Why this sound mix works for studying',
    whyItWorks:
      'Human speech pulls attention away from reading comprehension and memorization. Mixing 45% White Noise with 40% Gentle Rain covers the frequency range where voices stand out, turning busy study spaces into a steady, distraction-free backdrop.',
    listeningTips: [
      'Use closed-back headphones in noisy libraries, dorms, or coffee shops.',
      'Set the 45-minute timer as an unobtrusive reminder to take a short study break.',
      'Press Spacebar anytime to pause immediately without switching browser tabs.',
    ],
    faqs: [
      {
        question: 'Is white noise better than music for studying?',
        answer:
          'For reading, writing, and memorization, steady white noise and rain often outperform music because lyrics and changing melodies compete with verbal memory.',
      },
      {
        question: 'Does this study mixer work offline after loading?',
        answer:
          'Yes. Once the page loads, all audio is generated directly inside your browser with zero streaming or ongoing data usage.',
      },
      {
        question: 'Can I save my own adjusted study mix?',
        answer:
          'Yes. Tweak any slider and save it under Saved Custom Mixes—your browser stores it privately with no login required.',
      },
    ],
    recommendedTimerMinutes: 45,
    values: {
      white: 45,
      pink: 0,
      brown: 0,
      rain: 40,
      thunder: 0,
      wind: 0,
      waves: 0,
      fireplace: 0,
    },
    relatedSlugs: [
      'white-noise-for-adhd-focus',
      'white-noise-for-office',
      'rainy-day-ambience',
    ],
  },
  {
    slug: 'white-noise-for-adhd-focus',
    group: 'By Use Case',
    linkLabel: 'Calming Noise for ADHD Focus',
    seoTitle: 'Calming Noise Mixer for ADHD Focus & Deep Work',
    metaDescription:
      'Quiet racing thoughts and boost ADHD focus with deep brown noise and soft rain synthesized live in your browser with zero loop seams.',
    h1: 'Calming Noise Mixer for ADHD Focus & Deep Work',
    shortSummary:
      'Deep, low-rumble brown noise blended with light rain to quiet racing thoughts and anchor attention.',
    whyTitle: 'Why this sound mix works for ADHD focus',
    whyItWorks:
      'High-pitched static can feel grating when you are already overstimulated. Brown noise leans into warm, deep bass tones (65%) paired with light Gentle Rain (25%), giving restless attention a steady, soothing anchor for deep single-task work.',
    listeningTips: [
      'Keep master volume moderate (45–60%) so the bass feels like a soft hum rather than heavy engine noise.',
      'Add 10–15% Pink Noise if you want slightly brighter masking against nearby voices.',
      'Use Copy Mix Link to bookmark your ideal focus ratio in one click.',
    ],
    faqs: [
      {
        question: 'Why do many people with ADHD prefer brown noise over white noise?',
        answer:
          'Brown noise emphasizes lower frequencies and softens sharp treble, which many neurodivergent listeners find warmer, less fatiguing, and better at quieting mental chatter.',
      },
      {
        question: 'Are there any sudden volume spikes or loop gaps?',
        answer:
          'No. Because the sound is synthesized continuously by your browser, there are zero repeating MP3 cuts or sudden drops.',
      },
      {
        question: 'Can I toggle playback quickly while working?',
        answer:
          'Yes—press Spacebar anywhere outside text inputs to pause or resume audio smoothly.',
      },
    ],
    recommendedTimerMinutes: 0,
    values: {
      white: 0,
      pink: 0,
      brown: 65,
      rain: 25,
      thunder: 0,
      wind: 0,
      waves: 0,
      fireplace: 0,
    },
    relatedSlugs: [
      'brown-noise-generator',
      'white-noise-for-studying',
      'rainy-day-ambience',
    ],
  },
  {
    slug: 'white-noise-for-babies',
    group: 'By Use Case',
    linkLabel: 'Gentle White Noise for Babies',
    seoTitle: 'Gentle White Noise for Babies & Newborns Online',
    metaDescription:
      'Soothing low-level white noise and soft rain designed for baby naps and bedtime, with safe-volume reminders and a gentle fade-out timer.',
    h1: 'Gentle White Noise for Babies & Newborns',
    shortSummary:
      'Soft white noise and light rain tuned to help babies settle while shielding naps from household noise.',
    whyTitle: 'Why this sound mix works for babies & newborns',
    whyItWorks:
      'Soft, steady sound reminds newborns of familiar muffled ambient sounds while gently covering sudden household noises like closing doors or footsteps. Keeping White Noise at 40% and Gentle Rain at 15% delivers a calm shushing tone without harsh static.',
    listeningTips: [
      'Safe-volume reminder: keep your speaker several feet away from the crib and no louder than a quiet shower (~50 dB).',
      'Lower White Noise slightly and raise Pink or Brown Noise if you prefer an even warmer shushing tone.',
      'Use the 60-minute or 90-minute Sleep Timer for daytime naps.',
    ],
    faqs: [
      {
        question: 'How loud should white noise be near a baby?',
        answer:
          'Pediatricians recommend placing the speaker at least 6–7 feet away from the crib and keeping volume around 50 decibels—roughly the level of a quiet conversation or soft shower.',
      },
      {
        question: 'Why is Gentle Rain included alongside White Noise?',
        answer:
          'Adding light rain softens the crisp edge of pure white noise so the overall sound feels gentler on sensitive ears.',
      },
      {
        question: 'Can I turn down screen brightness if using a phone in the nursery?',
        answer:
          'Yes. Click Night Mode in the header to switch the interface to a dim deep-slate theme.',
      },
    ],
    recommendedTimerMinutes: 90,
    values: {
      white: 40,
      pink: 0,
      brown: 0,
      rain: 15,
      thunder: 0,
      wind: 0,
      waves: 0,
      fireplace: 0,
    },
    relatedSlugs: [
      'white-noise-for-sleeping',
      'pink-noise-generator',
      'heavy-rain-sounds-for-sleep',
    ],
  },
  {
    slug: 'white-noise-for-tinnitus',
    group: 'By Use Case',
    linkLabel: 'White & Pink Noise for Tinnitus',
    seoTitle: 'Soothing White & Pink Noise for Tinnitus Masking',
    metaDescription:
      'Ease quiet-room ringing with balanced pink noise, white noise, and soft rain generated live in your browser with no harsh treble spikes.',
    h1: 'Soothing White & Pink Noise for Tinnitus Masking',
    shortSummary:
      'Warm pink and white noise layered with light rain to soften high-pitched ringing in quiet rooms.',
    whyTitle: 'Why this sound mix works for tinnitus masking',
    whyItWorks:
      'Complete silence often makes ear ringing stand out much more noticeably. Balancing Pink Noise (50%) with White Noise (25%) and light Gentle Rain (20%) softens the contrast between silence and ringing without adding harsh high-frequency hiss.',
    listeningTips: [
      'Aim for partial masking—keep the mixer just below the volume of your ringing so it blends calmly.',
      'Use a bedside speaker at low volume at night rather than tight in-ear earbuds.',
      'Adjust Gentle Rain up or down to match the pitch of your ringing comfortably.',
    ],
    faqs: [
      {
        question: 'Should tinnitus masking noise be louder than the ringing?',
        answer:
          'Most audiologists suggest setting background sound slightly quieter than your tinnitus (mixing point) rather than trying to drown it out completely.',
      },
      {
        question: 'Why does this preset pair Pink Noise with White Noise?',
        answer:
          'Pink noise softens piercing highs while white noise preserves gentle upper-frequency masking, creating a balanced wash that feels natural for hours.',
      },
      {
        question: 'Is this a medical device?',
        answer:
          'No. CalmDrift is a sound-masking wellness tool; always consult an audiologist or doctor for persistent or sudden tinnitus.',
      },
    ],
    recommendedTimerMinutes: 90,
    values: {
      white: 25,
      pink: 50,
      brown: 0,
      rain: 20,
      thunder: 0,
      wind: 0,
      waves: 0,
      fireplace: 0,
    },
    relatedSlugs: [
      'pink-noise-generator',
      'white-noise-for-sleeping',
      'white-noise-for-reading',
    ],
  },
  {
    slug: 'white-noise-for-office',
    group: 'By Use Case',
    linkLabel: 'Noise Masker for Offices & WFH',
    seoTitle: 'Background Noise Masker for Open Offices & WFH',
    metaDescription:
      'Block open-office chatter, mechanical keyboards, and home-office distractions with a crisp 55% white noise and 30% rain masking preset.',
    h1: 'Background Noise Masker for Open Offices & WFH',
    shortSummary:
      'Broad-spectrum white noise and steady rain tuned to blur nearby speech in busy offices and WFH spaces.',
    whyTitle: 'Why this sound mix works for open offices & WFH',
    whyItWorks:
      'Hearing half of a coworker’s phone call or kitchen noise disrupts concentration far more than steady ambient sound. Mixing 55% White Noise with 30% Gentle Rain fills the mid-to-high speech band so nearby words fade into harmless texture.',
    listeningTips: [
      'Pair with over-ear headphones or earbuds to maximize voice isolation.',
      'Press Spacebar to pause immediately whenever someone walks up or a meeting starts.',
      'Share the URL with teammates using Copy Mix Link.',
    ],
    faqs: [
      {
        question: 'Why does white noise help block office conversations?',
        answer:
          'White noise raises the steady sound floor across speech frequencies, reducing the contrast of sudden spoken syllables so your brain stops tracking nearby words.',
      },
      {
        question: 'Will running this all workday slow down my laptop?',
        answer:
          'No. The Web Audio sound generator uses minimal CPU and zero background video, and pausing suspends audio processing completely.',
      },
      {
        question: 'Can I add Brown Noise for extra bass warmth?',
        answer:
          'Yes—every slider stays unlocked so you can blend in Brown Noise or Soft Wind anytime.',
      },
    ],
    recommendedTimerMinutes: 0,
    values: {
      white: 55,
      pink: 0,
      brown: 0,
      rain: 30,
      thunder: 0,
      wind: 0,
      waves: 0,
      fireplace: 0,
    },
    relatedSlugs: [
      'white-noise-for-studying',
      'white-noise-for-adhd-focus',
      'rain-and-white-noise-mixer',
    ],
  },
  {
    slug: 'white-noise-for-reading',
    group: 'By Use Case',
    linkLabel: 'Calm Rain & Noise for Reading',
    seoTitle: 'Calm Rain & Soft Noise for Reading & Relaxation',
    metaDescription:
      'Unwind with a book using 65% gentle rain and 15% soft white noise. Lightweight browser soundscape with zero downloads or jarring loops.',
    h1: 'Calm Rain & Soft Noise for Reading & Relaxation',
    shortSummary:
      'Gentle rainfall with a whisper of white noise to make reading and evening relaxation effortless.',
    whyTitle: 'Why this sound mix works for reading & relaxation',
    whyItWorks:
      'Heavy static can feel distracting while reading fiction or long articles. Keeping Gentle Rain forward (65%) with just 15% White Noise clears away sharp room sounds while leaving plenty of quiet mental room for reading.',
    listeningTips: [
      'Keep Master Volume low (35–50%) so the rainfall feels like rain outside a window.',
      'Try adding 20–30% Cozy Fireplace on rainy evenings for extra warmth.',
      'Set a 30 or 45-minute Sleep Timer if you read in bed before sleep.',
    ],
    faqs: [
      {
        question: 'Can I customize this preset with fireplace or wind sounds?',
        answer:
          'Yes. Raise Cozy Fireplace or Soft Wind right on this page and save the mix locally under Saved Custom Mixes.',
      },
      {
        question: 'Does this page require an account or app install?',
        answer:
          'No. Everything runs right in your browser with zero sign-up.',
      },
      {
        question: 'Why is White Noise set to just 15% here?',
        answer:
          'A light touch of white noise smooths out room silence without overpowering the natural, relaxing texture of rain.',
      },
    ],
    recommendedTimerMinutes: 45,
    values: {
      white: 15,
      pink: 0,
      brown: 0,
      rain: 65,
      thunder: 0,
      wind: 0,
      waves: 0,
      fireplace: 0,
    },
    relatedSlugs: [
      'rainy-day-ambience',
      'rain-and-white-noise-mixer',
      'white-noise-for-sleeping',
    ],
  },
  {
    slug: 'rain-and-white-noise-mixer',
    group: 'By Sound Mix',
    linkLabel: 'Rain & White Noise Mixer',
    seoTitle: 'Custom Rain & White Noise Sound Mixer Online',
    metaDescription:
      'Blend 50% gentle rain and 50% clean white noise—or fine-tune all 8 ambient channels—with our free online rain and white noise mixer.',
    h1: 'Custom Rain & White Noise Sound Mixer Online',
    shortSummary:
      'An even 50/50 balance of crisp white noise and steady rain—ready to customize for sleep or focus.',
    whyTitle: 'Why this sound mix works for sleep and focus',
    whyItWorks:
      'A balanced 50% Gentle Rain and 50% White Noise mix bridges the gap between pure nature ambience and functional noise masking. It softens harsh static while keeping enough steady density to mask distractions day or night.',
    listeningTips: [
      'Slide White Noise higher for noisy offices, or push Gentle Rain higher for evening calm.',
      'Use Copy Mix Link to save or share your exact custom percentage balance.',
      'Layer Distant Thunder at 20–30% if you enjoy a richer storm mood.',
    ],
    faqs: [
      {
        question: 'How does an online mixer differ from a YouTube white noise video?',
        answer:
          'You get independent volume sliders for every sound, zero mid-roll ads, zero video battery drain, and seamless endless sound with no loop cuts.',
      },
      {
        question: 'Are my slider settings preserved if I share the link?',
        answer:
          'Yes. Clicking Copy Mix Link encodes your active slider values into URL parameters so anyone opening the link hears the same balance.',
      },
      {
        question: 'Can I use this mixer on mobile phones?',
        answer:
          'Yes. Every slider, mute button, and Night Mode toggle works cleanly on mobile and desktop browsers.',
      },
    ],
    recommendedTimerMinutes: 0,
    values: {
      white: 50,
      pink: 0,
      brown: 0,
      rain: 50,
      thunder: 0,
      wind: 0,
      waves: 0,
      fireplace: 0,
    },
    relatedSlugs: [
      'white-noise-for-sleeping',
      'heavy-rain-sounds-for-sleep',
      'rainy-day-ambience',
    ],
  },
  {
    slug: 'heavy-rain-sounds-for-sleep',
    group: 'By Sound Mix',
    linkLabel: 'Heavy Rain Sounds for Sleep',
    seoTitle: 'Heavy Rain Sounds for Sleeping Online (Free)',
    metaDescription:
      'Fall asleep to rich, steady heavy rain sounds (85% Rain, 15% White Noise) synthesized live with a 60-minute gentle fade-out sleep timer.',
    h1: 'Heavy Rain Sounds for Sleeping Online',
    shortSummary:
      'Full, immersive rainfall with subtle white noise depth for deep, uninterrupted sleep.',
    whyTitle: 'Why heavy rain sounds work so well for sleep',
    whyItWorks:
      'Rich rainfall at 85% creates a steady acoustic curtain that softens household noise and traffic outside, while 15% White Noise rounds out the backdrop so there are no quiet gaps between droplets.',
    listeningTips: [
      'Set the Sleep Timer to 60 minutes and switch to Night Mode before bed.',
      'Add 25% Distant Thunder if you enjoy a distant late-night storm.',
      'Place your device across the room at a gentle volume so rain feels ambient.',
    ],
    faqs: [
      {
        question: 'Does the heavy rain sound repeat every few seconds?',
        answer:
          'No. The rain wash and droplet texture are generated with long, seamlessly crossfaded buffers inside the Web Audio API so you never hear a loop point.',
      },
      {
        question: 'Can I add thunder or wind to the heavy rain preset?',
        answer:
          'Yes—simply raise the Distant Thunder or Soft Wind sliders anytime while listening.',
      },
      {
        question: 'Does the Sleep Timer stop audio cleanly?',
        answer:
          'Yes. It gently fades master volume over 30 seconds and pauses the audio engine cleanly at zero.',
      },
    ],
    recommendedTimerMinutes: 60,
    values: {
      white: 15,
      pink: 0,
      brown: 0,
      rain: 85,
      thunder: 0,
      wind: 0,
      waves: 0,
      fireplace: 0,
    },
    relatedSlugs: [
      'white-noise-for-sleeping',
      'rainy-day-ambience',
      'rain-and-white-noise-mixer',
    ],
  },
  {
    slug: 'brown-noise-generator',
    group: 'By Sound Mix',
    linkLabel: 'Brown Noise Generator',
    seoTitle: 'Free Brown Noise Generator Online (Deep Focus)',
    metaDescription:
      'Listen to pure, deep low-frequency brown noise online for free. Built with smooth Web Audio synthesis for ADHD focus, study, and deep rest.',
    h1: 'Free Brown Noise Generator Online',
    shortSummary:
      'Pure, deep low-frequency brown noise for focus, calm concentration, and resting restless minds.',
    whyTitle: 'Why pure brown noise works for deep focus',
    whyItWorks:
      'Brown noise rolls off high treble sharply, leaving a rich, warm rumble similar to distant waterfall thunder. Many listeners find its deep tone far more soothing and easier to keep playing for hours than bright white noise.',
    listeningTips: [
      'Start with Master Volume around 50% and adjust until the low rumble feels comfortable.',
      'Layer 15–20% Gentle Rain if you want a touch of natural crispness.',
      'Keep the tab pinned while coding, reading, or studying.',
    ],
    faqs: [
      {
        question: 'What is the difference between brown noise and white noise?',
        answer:
          'White noise contains equal energy across all frequencies and sounds bright like radio static, while brown noise emphasizes deep bass frequencies and sounds warm and low.',
      },
      {
        question: 'Is this brown noise generator 100% free?',
        answer:
          'Yes—completely free with no sign-up, time limits, or audio downloads.',
      },
      {
        question: 'Why does brown noise sound quieter on phone speakers?',
        answer:
          'Tiny phone speakers reproduce less deep bass than headphones or desktop speakers. Using headphones brings out the full warmth of brown noise.',
      },
    ],
    recommendedTimerMinutes: 0,
    values: {
      white: 0,
      pink: 0,
      brown: 80,
      rain: 0,
      thunder: 0,
      wind: 0,
      waves: 0,
      fireplace: 0,
    },
    relatedSlugs: [
      'white-noise-for-adhd-focus',
      'pink-noise-generator',
      'white-noise-for-studying',
    ],
  },
  {
    slug: 'pink-noise-generator',
    group: 'By Sound Mix',
    linkLabel: 'Pink Noise Generator',
    seoTitle: 'Free Pink Noise Generator Online (Warm Sound)',
    metaDescription:
      'Stream warm, balanced pink noise online with zero downloads. Ideal for tinnitus relief, restful sleep, and softer everyday sound masking.',
    h1: 'Free Pink Noise Generator Online',
    shortSummary:
      'Warm, balanced pink noise that softens harsh treble for sleep, tinnitus masking, and calm focus.',
    whyTitle: 'Why pure pink noise sounds so natural',
    whyItWorks:
      'Pink noise decreases gently in volume as pitch rises, closely matching how human ears perceive natural sounds like steady rain or wind through trees. That makes it softer than white noise while still masking sharp distractions.',
    listeningTips: [
      'Ideal when white noise feels too sharp or hissy on bright headphones.',
      'Set a 60 or 90-minute Sleep Timer if using pink noise to drift off.',
      'Blend in 20% Ocean Waves or Gentle Rain for extra natural texture.',
    ],
    faqs: [
      {
        question: 'Who is pink noise best suited for?',
        answer:
          'Pink noise is popular among light sleepers, people managing tinnitus in quiet rooms, and anyone who finds standard white noise too sharp.',
      },
      {
        question: 'Is this generated in real time?',
        answer:
          'Yes. Our 7-pole pink noise generator runs natively in your browser via the Web Audio API.',
      },
      {
        question: 'Can I mix pink noise with brown noise?',
        answer:
          'Yes—every channel works independently, so you can layer Pink, Brown, and Rain together.',
      },
    ],
    recommendedTimerMinutes: 0,
    values: {
      white: 0,
      pink: 80,
      brown: 0,
      rain: 0,
      thunder: 0,
      wind: 0,
      waves: 0,
      fireplace: 0,
    },
    relatedSlugs: [
      'white-noise-for-tinnitus',
      'brown-noise-generator',
      'white-noise-for-babies',
    ],
  },
  {
    slug: 'rainy-day-ambience',
    group: 'By Sound Mix',
    linkLabel: 'Cozy Rainy Day Ambience',
    seoTitle: 'Cozy Rainy Day Ambience for Coding & Writing',
    metaDescription:
      'Create an instant rainy afternoon atmosphere for coding, writing, and deep work with 75% gentle rain and 20% soft pink noise.',
    h1: 'Cozy Rainy Day Ambience for Coding & Writing',
    shortSummary:
      'Steady rainy afternoon atmosphere paired with soft ambient warmth for writing, coding, and flow.',
    whyTitle: 'Why rainy day ambience works for coding & writing',
    whyItWorks:
      'Steady rain without lyrics or shifting tempos keeps creative and analytical work flowing smoothly. Pairing 75% Gentle Rain with 20% soft Pink Noise creates a warm rainy-window feel that shields you from household noise.',
    listeningTips: [
      'Add 25–35% Cozy Fireplace to turn this into a rainy-day cabin study setup.',
      'Press Spacebar anytime to pause when jumping into a call.',
      'Save your customized rainy-day variation in Saved Custom Mixes.',
    ],
    faqs: [
      {
        question: 'Does this work well alongside instrumental lo-fi or alone?',
        answer:
          'It works great on its own for distraction-free coding, or quietly underneath soft instrumental music in another tab.',
      },
      {
        question: 'How much battery does playing rainy day ambience use?',
        answer:
          'Very little—there are no background videos or heavy animations, and pausing suspends audio processing immediately.',
      },
      {
        question: 'Can I share my rainy day preset with friends?',
        answer:
          'Yes. Click Copy Mix Link to share your exact active sliders.',
      },
    ],
    recommendedTimerMinutes: 0,
    values: {
      white: 0,
      pink: 20,
      brown: 0,
      rain: 75,
      thunder: 0,
      wind: 0,
      waves: 0,
      fireplace: 0,
    },
    relatedSlugs: [
      'white-noise-for-reading',
      'white-noise-for-adhd-focus',
      'heavy-rain-sounds-for-sleep',
    ],
  },
];

export function getPresetBySlug(slug: string): SeoPresetPage | undefined {
  return SEO_PRESETS.find((preset) => preset.slug === slug);
}
