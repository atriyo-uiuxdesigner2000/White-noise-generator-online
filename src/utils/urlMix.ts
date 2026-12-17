import { DEFAULT_EMPTY_MIX, MixValues, SOUND_CHANNELS } from '../audio/types';

export function parseMixFromSearch(search: string): MixValues | null {
  const params = new URLSearchParams(search);
  let hasAnyChannelParam = false;
  const parsed: MixValues = { ...DEFAULT_EMPTY_MIX };

  for (const channel of SOUND_CHANNELS) {
    const raw = params.get(channel.id);
    if (raw !== null) {
      const num = Number(raw);
      if (!Number.isNaN(num) && Number.isFinite(num)) {
        parsed[channel.id] = Math.max(0, Math.min(100, Math.round(num)));
        hasAnyChannelParam = true;
      }
    }
  }

  return hasAnyChannelParam ? parsed : null;
}

export function buildMixShareUrl(values: MixValues, pathname: string): string {
  const params = new URLSearchParams();
  for (const channel of SOUND_CHANNELS) {
    const val = Math.round(values[channel.id] ?? 0);
    if (val > 0) {
      params.set(channel.id, String(val));
    }
  }
  const qs = params.toString();
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  return qs ? `${origin}${pathname}?${qs}` : `${origin}${pathname}`;
}
