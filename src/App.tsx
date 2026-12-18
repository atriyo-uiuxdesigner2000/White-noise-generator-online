import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { ambientEngine } from './audio/ambientEngine';
import {
  DEFAULT_EMPTY_MIX,
  INITIAL_WELCOME_MIX,
  MixValues,
  SavedMix,
  SleepTimerMinutes,
  SOUND_CHANNELS,
  SoundChannelId,
} from './audio/types';
import { GENERAL_FAQS, getPresetBySlug, SeoPresetPage } from './data/seoPresets';
import { buildMixShareUrl, parseMixFromSearch } from './utils/urlMix';
import { applyRouteSeoMetadata } from './utils/seo';
import { TopBar } from './components/TopBar';
import { MasterTransport } from './components/MasterTransport';
import { SoundChannelCard } from './components/SoundChannelCard';
import { SavedMixesPanel } from './components/SavedMixesPanel';
import { PseoDirectory } from './components/PseoDirectory';
import { FaqAccordion, PseoDetailSection } from './components/PseoDetailSection';
import { FooterDirectory } from './components/FooterDirectory';

const STORAGE_SAVED_MIXES = 'calmdrift_saved_mixes_v1';
const STORAGE_THEME = 'calmdrift_theme_v1';

const INITIAL_MUTED: Record<SoundChannelId, boolean> = {
  white: false,
  pink: false,
  brown: false,
  rain: false,
  thunder: false,
  wind: false,
  waves: false,
  fireplace: false,
};

function extractSlugFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/mix\/([a-z0-9-]+)\/?$/i);
  return match ? match[1].toLowerCase() : null;
}

function loadSavedMixesFromStorage(): SavedMix[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_SAVED_MIXES);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is SavedMix =>
        typeof item?.id === 'string' &&
        typeof item?.name === 'string' &&
        typeof item?.values === 'object' &&
        item.values !== null,
    );
  } catch {
    return [];
  }
}

function loadInitialTheme(): boolean {
  try {
    const saved = window.localStorage.getItem(STORAGE_THEME);
    if (saved === 'night') return true;
    if (saved === 'day') return false;
  } catch {
    // ignore storage errors
  }
  return false;
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() => {
    const initialPath = window.location.pathname;
    if (initialPath === '/' || initialPath === '') {
      return '/';
    }
    const slug = extractSlugFromPath(initialPath);
    if (slug && getPresetBySlug(slug)) {
      return `/mix/${slug}`;
    }
    window.history.replaceState({}, '', '/');
    return '/';
  });

  const [isNightMode, setIsNightMode] = useState<boolean>(() => loadInitialTheme());

  const activePreset: SeoPresetPage | null = useMemo(() => {
    const slug = extractSlugFromPath(pathname);
    return slug ? getPresetBySlug(slug) ?? null : null;
  }, [pathname]);

  const [mixValues, setMixValues] = useState<MixValues>(() => {
    const fromQuery = parseMixFromSearch(window.location.search);
    if (fromQuery) return fromQuery;
    const slug = extractSlugFromPath(window.location.pathname);
    const preset = slug ? getPresetBySlug(slug) : undefined;
    if (preset) return { ...preset.values };
    return { ...INITIAL_WELCOME_MIX };
  });

  const [mutedChannels, setMutedChannels] = useState<Record<SoundChannelId, boolean>>({
    ...INITIAL_MUTED,
  });
  const [masterVolume, setMasterVolume] = useState<number>(75);
  const [isMasterMuted, setIsMasterMuted] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const [sleepTimerMinutes, setSleepTimerMinutes] = useState<SleepTimerMinutes>(() => {
    const slug = extractSlugFromPath(window.location.pathname);
    const preset = slug ? getPresetBySlug(slug) : undefined;
    return preset ? preset.recommendedTimerMinutes : 0;
  });
  const [remainingSeconds, setRemainingSeconds] = useState<number | null>(() => {
    const slug = extractSlugFromPath(window.location.pathname);
    const preset = slug ? getPresetBySlug(slug) : undefined;
    return preset && preset.recommendedTimerMinutes > 0
      ? preset.recommendedTimerMinutes * 60
      : null;
  });

  const [savedMixes, setSavedMixes] = useState<SavedMix[]>(() => loadSavedMixesFromStorage());
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  const stateRef = useRef({
    isPlaying,
    mixValues,
    mutedChannels,
    masterVolume,
    isMasterMuted,
  });
  stateRef.current = {
    isPlaying,
    mixValues,
    mutedChannels,
    masterVolume,
    isMasterMuted,
  };

  // Sync Day/Night class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isNightMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(STORAGE_THEME, isNightMode ? 'night' : 'day');
    } catch {
      // ignore storage errors
    }
  }, [isNightMode]);

  // Sync dynamic SEO meta tags, canonical URL, and JSON-LD schema
  useEffect(() => {
    applyRouteSeoMetadata(activePreset);
  }, [activePreset]);

  // Persist saved mixes
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_SAVED_MIXES, JSON.stringify(savedMixes));
    } catch {
      // ignore storage errors
    }
  }, [savedMixes]);

  // Sync audio engine whenever mix values, mutes, or master volume change
  useEffect(() => {
    ambientEngine.syncAllChannels(mixValues, mutedChannels);
  }, [mixValues, mutedChannels]);

  useEffect(() => {
    const effectiveVol = isMasterMuted ? 0 : masterVolume / 100;
    ambientEngine.setMasterVolume(effectiveVol);
  }, [masterVolume, isMasterMuted]);

  const handleTogglePlay = useCallback(async () => {
    const {
      isPlaying: currentlyPlaying,
      mixValues: mv,
      mutedChannels: mc,
      masterVolume: vol,
      isMasterMuted: mm,
    } = stateRef.current;

    if (currentlyPlaying) {
      ambientEngine.pause();
      setIsPlaying(false);
    } else {
      const anyActive = SOUND_CHANNELS.some((ch) => mv[ch.id] > 0 && !mc[ch.id]);
      if (!anyActive) {
        const fallback = { ...INITIAL_WELCOME_MIX };
        setMixValues(fallback);
        setMutedChannels({ ...INITIAL_MUTED });
        ambientEngine.setSleepFadeFactor(1.0);
        await ambientEngine.play(fallback, INITIAL_MUTED, mm ? 0 : vol / 100);
      } else {
        ambientEngine.setSleepFadeFactor(1.0);
        await ambientEngine.play(mv, mc, mm ? 0 : vol / 100);
      }
      setIsPlaying(true);
    }
  }, []);

  // Spacebar shortcut for Master Play/Pause
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code !== 'Space') return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const tag = target.tagName;
      if (tag === 'INPUT' && (target as HTMLInputElement).type !== 'range') {
        return;
      }
      if (tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON' || tag === 'A') {
        return;
      }
      e.preventDefault();
      void handleTogglePlay();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleTogglePlay]);

  // Sleep Timer Countdown & 30-second gentle fade-out
  useEffect(() => {
    if (!isPlaying || sleepTimerMinutes === 0) {
      return;
    }

    const interval = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev === null) return null;
        const next = prev - 1;

        if (next <= 0) {
          ambientEngine.setSleepFadeFactor(0);
          ambientEngine.pause();
          setIsPlaying(false);
          setSleepTimerMinutes(0);
          window.setTimeout(() => {
            ambientEngine.setSleepFadeFactor(1.0);
          }, 300);
          return null;
        }

        if (next <= 30) {
          ambientEngine.setSleepFadeFactor(next / 30);
        } else {
          ambientEngine.setSleepFadeFactor(1.0);
        }

        return next;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isPlaying, sleepTimerMinutes]);

  // Browser back/forward navigation with fallback to '/'
  useEffect(() => {
    const handlePopState = () => {
      const nextPath = window.location.pathname;
      const slug = extractSlugFromPath(nextPath);
      const preset = slug ? getPresetBySlug(slug) : undefined;

      if (nextPath !== '/' && !preset) {
        window.history.replaceState({}, '', '/');
        setPathname('/');
        return;
      }

      setPathname(preset ? `/mix/${preset.slug}` : '/');

      const fromQuery = parseMixFromSearch(window.location.search);
      if (fromQuery) {
        setMixValues(fromQuery);
        return;
      }

      if (preset) {
        setMixValues({ ...preset.values });
        setMutedChannels({ ...INITIAL_MUTED });
        setSleepTimerMinutes(preset.recommendedTimerMinutes);
        setRemainingSeconds(
          preset.recommendedTimerMinutes > 0 ? preset.recommendedTimerMinutes * 60 : null,
        );
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleSelectSleepTimer = (minutes: SleepTimerMinutes) => {
    setSleepTimerMinutes(minutes);
    ambientEngine.setSleepFadeFactor(1.0);
    if (minutes === 0) {
      setRemainingSeconds(null);
    } else {
      setRemainingSeconds(minutes * 60);
    }
  };

  const handleChannelChange = (id: SoundChannelId, val: number) => {
    setMixValues((prev) => ({ ...prev, [id]: val }));
    if (val > 0 && mutedChannels[id]) {
      setMutedChannels((prev) => ({ ...prev, [id]: false }));
    }
  };

  const handleToggleChannelMute = (id: SoundChannelId) => {
    if ((mixValues[id] ?? 0) === 0) {
      setMixValues((prev) => ({ ...prev, [id]: 50 }));
      setMutedChannels((prev) => ({ ...prev, [id]: false }));
      return;
    }
    setMutedChannels((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleResetMix = () => {
    setMixValues({ ...DEFAULT_EMPTY_MIX });
    setMutedChannels({ ...INITIAL_MUTED });
  };

  const handleRestorePreset = () => {
    if (!activePreset) return;
    setMixValues({ ...activePreset.values });
    setMutedChannels({ ...INITIAL_MUTED });
  };

  const copyShareUrlToClipboard = async (values: MixValues, path: string) => {
    const url = buildMixShareUrl(values, path);
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = url;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
  };

  const handleCopyCurrentLink = async () => {
    await copyShareUrlToClipboard(mixValues, pathname);
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleSaveCustomMix = (name: string) => {
    const newMix: SavedMix = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name,
      values: { ...mixValues },
      createdAt: Date.now(),
    };
    setSavedMixes((prev) => [newMix, ...prev]);
  };

  const handleLoadSavedMix = async (mix: SavedMix) => {
    setMixValues({ ...mix.values });
    setMutedChannels({ ...INITIAL_MUTED });
    ambientEngine.setSleepFadeFactor(1.0);
    if (!isPlaying) {
      await ambientEngine.play(
        mix.values,
        INITIAL_MUTED,
        isMasterMuted ? 0 : masterVolume / 100,
      );
      setIsPlaying(true);
    }
  };

  const handleDeleteSavedMix = (id: string) => {
    setSavedMixes((prev) => prev.filter((m) => m.id !== id));
  };

  const handleSelectPseoPage = (slug: string) => {
    const preset = getPresetBySlug(slug);
    if (!preset) return;

    const targetPath = `/mix/${preset.slug}`;
    window.history.pushState({}, '', targetPath);
    setPathname(targetPath);
    setMixValues({ ...preset.values });
    setMutedChannels({ ...INITIAL_MUTED });
    ambientEngine.setSleepFadeFactor(1.0);

    setSleepTimerMinutes(preset.recommendedTimerMinutes);
    setRemainingSeconds(
      preset.recommendedTimerMinutes > 0 ? preset.recommendedTimerMinutes * 60 : null,
    );

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHome = (hash?: string) => {
    if (pathname !== '/') {
      window.history.pushState({}, '', '/');
      setPathname('/');
    }
    if (hash) {
      window.setTimeout(() => {
        const target = document.querySelector(hash);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const activeChannelsCount = SOUND_CHANNELS.filter(
    (ch) => (mixValues[ch.id] ?? 0) > 0 && !mutedChannels[ch.id],
  ).length;

  const isFadingOut =
    isPlaying && remainingSeconds !== null && remainingSeconds > 0 && remainingSeconds <= 30;

  const isPresetModified = useMemo(() => {
    if (!activePreset) return false;
    return SOUND_CHANNELS.some(
      (ch) => (mixValues[ch.id] ?? 0) !== (activePreset.values[ch.id] ?? 0),
    );
  }, [activePreset, mixValues]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900 transition-colors duration-200 dark:bg-[#0F172A] dark:text-slate-100">
      <TopBar
        isNightMode={isNightMode}
        onToggleNightMode={() => setIsNightMode((prev) => !prev)}
        onNavigateHome={handleNavigateHome}
      />

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-4 sm:px-6 sm:py-5">
        {/* Hero / Contextual pSEO Page Header */}
        <section id="mixer" className="space-y-1.5">
          {activePreset ? (
            <>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigateHome();
                  }}
                  className="inline-flex items-center gap-1 font-semibold text-slate-700 hover:text-[#5B5CE6] dark:text-slate-200 dark:hover:text-[#818CF8]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>All Soundscapes</span>
                </a>
                <span aria-hidden="true">/</span>
                <span>{activePreset.group}</span>
                <span aria-hidden="true">/</span>
                <span className="text-slate-800 dark:text-slate-100">
                  {activePreset.linkLabel}
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 [text-wrap:balance]">
                {activePreset.h1}
              </h1>
              <p className="max-w-3xl text-sm sm:text-[15px] leading-relaxed text-[#475569] dark:text-slate-300">
                {activePreset.shortSummary}
              </p>
            </>
          ) : (
            <>
              <p className="text-[13px] font-medium text-[#475569] dark:text-[#94A3B8]">
                No Login · No Audio Loops · Works Offline
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 [text-wrap:balance]">
                Free White Noise &amp; Rain Sound Mixer
              </h1>
              <p className="max-w-3xl text-sm sm:text-[15px] leading-relaxed text-[#475569] dark:text-slate-300">
                Blend rain, thunder, brown noise, and cozy nature sounds for sleep, focus, and studying—with seamless endless playback and a gentle sleep timer.
              </p>
            </>
          )}
        </section>

        {/* Master Playback & Sleep Timer Control Bar */}
        <MasterTransport
          isPlaying={isPlaying}
          onTogglePlay={() => void handleTogglePlay()}
          masterVolume={masterVolume}
          onMasterVolumeChange={(val) => {
            setMasterVolume(val);
            if (val > 0 && isMasterMuted) setIsMasterMuted(false);
          }}
          isMasterMuted={isMasterMuted}
          onToggleMasterMute={() => setIsMasterMuted((prev) => !prev)}
          sleepTimerMinutes={sleepTimerMinutes}
          remainingSeconds={remainingSeconds}
          isFadingOut={isFadingOut}
          onSelectSleepTimer={handleSelectSleepTimer}
          onResetMix={handleResetMix}
          onRestorePreset={handleRestorePreset}
          showRestorePreset={Boolean(activePreset && isPresetModified)}
          onCopyLink={() => void handleCopyCurrentLink()}
          copiedLink={copiedLink}
          activeChannelsCount={activeChannelsCount}
        />

        {/* 8-Channel Procedural Sound Mixer Grid */}
        <section aria-label="Ambient sound channels">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {SOUND_CHANNELS.map((channel) => (
              <SoundChannelCard
                key={channel.id}
                channel={channel}
                value={mixValues[channel.id] ?? 0}
                isMuted={mutedChannels[channel.id] ?? false}
                isPlaying={isPlaying}
                onChange={handleChannelChange}
                onToggleMute={handleToggleChannelMute}
              />
            ))}
          </div>
        </section>

        {/*
          AdSense-Safe Zone (Zero CLS):
          Hidden by default ('hidden' = display: none). After Google AdSense approval,
          replace 'hidden' with 'flex' and paste your responsive <ins className="adsbygoogle"> unit inside.
          Reserved height prevents layout shift (min-h-[100px] mobile, sm:min-h-[90px] desktop).
        */}
        <aside
          id="adsense-slot-below-mixer"
          aria-label="Sponsored placement"
          data-adsense-enable="Replace 'hidden' class with 'flex' and insert AdSense snippet after approval"
          className="hidden min-h-[100px] sm:min-h-[90px] w-full items-center justify-center rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#1E293B]"
        />

        {/* Below-the-Fold Unique SEO Content Section (Niche Guide + Listening Tips + FAQs) */}
        {activePreset && (
          <div className="pt-4">
            <PseoDetailSection
              preset={activePreset}
              onSelectPreset={handleSelectPseoPage}
            />
          </div>
        )}

        {/* No-Login Local Saved Mixes */}
        <div className="pt-4">
          <SavedMixesPanel
            savedMixes={savedMixes}
            currentMix={mixValues}
            onSaveMix={handleSaveCustomMix}
            onLoadMix={(mix) => void handleLoadSavedMix(mix)}
            onDeleteMix={handleDeleteSavedMix}
            onCopyMixUrl={(vals) => void copyShareUrlToClipboard(vals, '/')}
          />
        </div>

        {/* 12 Curated Programmatic SEO Landing Pages Directory */}
        <div className="pt-4">
          <PseoDirectory
            activeSlug={activePreset?.slug ?? null}
            onSelectMixPage={handleSelectPseoPage}
          />
        </div>

        {/* Lightweight Plain-English Overview & General FAQs on Home */}
        <section
          id="acoustic-engine"
          aria-labelledby="acoustic-engine-heading"
          className="border-t border-slate-300/80 pt-8 dark:border-slate-800"
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div>
              <h2
                id="acoustic-engine-heading"
                className="font-display text-base font-semibold text-slate-900 dark:text-slate-100"
              >
                01. Zero Audio Files
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                Created live in your browser with no MP3 downloads and zero loop seams.
              </p>
            </div>

            <div>
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                02. Gentle Sleep Fade
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                Smoothly lowers volume to silence over the final 30 seconds of your timer.
              </p>
            </div>

            <div>
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                03. Private &amp; Battery Light
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                No accounts or tracking, and pausing stops audio processing to save battery.
              </p>
            </div>
          </div>

          {!activePreset && (
            <div className="mt-6 rounded-xl border border-slate-300 bg-white px-6 py-5 dark:border-slate-700/80 dark:bg-[#1E293B]">
              <FaqAccordion faqs={GENERAL_FAQS} noTopDivider />
            </div>
          )}
        </section>
      </main>

      <FooterDirectory
        activeSlug={activePreset?.slug ?? null}
        onSelectMixPage={handleSelectPseoPage}
        onNavigateHome={() => handleNavigateHome()}
      />
    </div>
  );
}
