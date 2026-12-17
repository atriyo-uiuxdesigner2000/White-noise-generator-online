export type SoundChannelId =
  | 'white'
  | 'pink'
  | 'brown'
  | 'rain'
  | 'thunder'
  | 'wind'
  | 'waves'
  | 'fireplace';

export type MixValues = Record<SoundChannelId, number>;

export interface SoundChannelMeta {
  id: SoundChannelId;
  name: string;
  subtitle: string;
  acousticProfile: string;
}

export interface SavedMix {
  id: string;
  name: string;
  values: MixValues;
  createdAt: number;
}

export type SleepTimerMinutes = 0 | 15 | 30 | 45 | 60 | 90;

export const SOUND_CHANNELS: SoundChannelMeta[] = [
  {
    id: 'white',
    name: 'White Noise',
    subtitle: 'Steady static masking',
    acousticProfile: '',
  },
  {
    id: 'pink',
    name: 'Pink Noise',
    subtitle: 'Softer, warm static',
    acousticProfile: '',
  },
  {
    id: 'brown',
    name: 'Brown Noise',
    subtitle: 'Deep bass rumble',
    acousticProfile: '',
  },
  {
    id: 'rain',
    name: 'Gentle Rain',
    subtitle: 'Steady rain & drops',
    acousticProfile: '',
  },
  {
    id: 'thunder',
    name: 'Distant Thunder',
    subtitle: 'Low rolling thunder',
    acousticProfile: '',
  },
  {
    id: 'wind',
    name: 'Soft Wind',
    subtitle: 'Gentle breeze sweep',
    acousticProfile: '',
  },
  {
    id: 'waves',
    name: 'Ocean Waves',
    subtitle: 'Slow coastal surf',
    acousticProfile: '',
  },
  {
    id: 'fireplace',
    name: 'Cozy Fireplace',
    subtitle: 'Warm hearth & crackles',
    acousticProfile: '',
  },
];

export const DEFAULT_EMPTY_MIX: MixValues = {
  white: 0,
  pink: 0,
  brown: 0,
  rain: 0,
  thunder: 0,
  wind: 0,
  waves: 0,
  fireplace: 0,
};

export const INITIAL_WELCOME_MIX: MixValues = {
  white: 0,
  pink: 0,
  brown: 45,
  rain: 60,
  thunder: 15,
  wind: 0,
  waves: 0,
  fireplace: 0,
};

export const SLEEP_TIMER_OPTIONS: { label: string; minutes: SleepTimerMinutes }[] = [
  { label: 'Off', minutes: 0 },
  { label: '15 min', minutes: 15 },
  { label: '30 min', minutes: 30 },
  { label: '45 min', minutes: 45 },
  { label: '60 min', minutes: 60 },
  { label: '90 min', minutes: 90 },
];
