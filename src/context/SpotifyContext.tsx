import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { SPOTIFY_TRACKS, SpotifyTrack } from '../data/krishna';

interface EmbedController {
  loadUri: (uri: string) => void;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  addListener: (
    event: string,
    cb: (e: { data?: { isPaused?: boolean; position?: number; duration?: number } }) => void
  ) => void;
}

interface SpotifyIFrameAPI {
  createController: (
    element: HTMLElement,
    options: { width?: string | number; height?: string | number; uri: string },
    callback: (controller: EmbedController) => void
  ) => void;
}

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyIFrameAPI) => void;
    SpotifyIframeApi?: SpotifyIFrameAPI;
  }
}

interface SpotifyContextValue {
  tracks: SpotifyTrack[];
  trackIndex: number;
  currentTrack: SpotifyTrack;
  isPlaying: boolean;
  isLoading: boolean;
  embedReady: boolean;
  covers: Record<string, string>;
  embedOpen: boolean;
  setEmbedOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
  togglePlay: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  selectTrack: (idx: number, autoPlay?: boolean) => void;
  attachHostRef: (el: HTMLDivElement | null) => void;
}

const SpotifyContext = createContext<SpotifyContextValue | null>(null);

export function SpotifyProvider({ children }: { children: React.ReactNode }) {
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [embedReady, setEmbedReady] = useState(false);
  const [embedOpen, setEmbedOpen] = useState(false);
  const [covers, setCovers] = useState<Record<string, string>>({});

  const controllerRef = useRef<EmbedController | null>(null);
  const readyRef = useRef(false);
  const creatingRef = useRef(false);
  const hostElRef = useRef<HTMLDivElement | null>(null);
  const apiRef = useRef<SpotifyIFrameAPI | null>(null);
  const trackIndexRef = useRef(0);
  const isPlayingRef = useRef(false);
  const pendingPlayRef = useRef(false);

  useEffect(() => {
    trackIndexRef.current = trackIndex;
  }, [trackIndex]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  const initController = useCallback((el: HTMLDivElement, api: SpotifyIFrameAPI) => {
    if (controllerRef.current || creatingRef.current) return;
    creatingRef.current = true;

    // Create dedicated inner mount target so Spotify's replaceChild never touches React siblings
    el.innerHTML = '';
    const mountTarget = document.createElement('div');
    el.appendChild(mountTarget);

    api.createController(
      mountTarget,
      {
        width: '100%',
        height: 80,
        uri: SPOTIFY_TRACKS[trackIndexRef.current].uri,
      },
      (controller) => {
        controllerRef.current = controller;
        creatingRef.current = false;

        controller.addListener('ready', () => {
          readyRef.current = true;
          setEmbedReady(true);
          setIsLoading(false);

          if (pendingPlayRef.current) {
            pendingPlayRef.current = false;
            setTimeout(() => {
              controller.play();
              setIsPlaying(true);
            }, 90);
          }
        });

        controller.addListener('playback_update', (e) => {
          if (typeof e?.data?.isPaused === 'boolean') {
            setIsPlaying(!e.data.isPaused);
          }
        });
      }
    );
  }, []);

  const attachHostRef = useCallback(
    (el: HTMLDivElement | null) => {
      hostElRef.current = el;
      if (el && apiRef.current && !controllerRef.current && !creatingRef.current) {
        initController(el, apiRef.current);
      }
    },
    [initController]
  );

  const spotifyLoadedRef = useRef(false);

  const ensureSpotifyLoaded = useCallback(() => {
    if (spotifyLoadedRef.current) return;
    spotifyLoadedRef.current = true;

    SPOTIFY_TRACKS.forEach(async (t) => {
      try {
        const res = await fetch(
          `https://open.spotify.com/oembed?url=${encodeURIComponent(t.url)}`
        );
        if (!res.ok) return;
        const json = (await res.json()) as { thumbnail_url?: string };
        if (json.thumbnail_url) {
          setCovers((prev) => ({ ...prev, [t.id]: json.thumbnail_url! }));
        }
      } catch {
        // Fallback SVG cover remains active
      }
    });

    if (!document.querySelector('script[data-spotify-iframe-api]')) {
      const script = document.createElement('script');
      script.src = 'https://open.spotify.com/embed/iframe-api/v1';
      script.async = true;
      script.setAttribute('data-spotify-iframe-api', 'true');
      document.body.appendChild(script);
    } else if (window.SpotifyIframeApi && hostElRef.current && !controllerRef.current && !creatingRef.current) {
      apiRef.current = window.SpotifyIframeApi;
      initController(hostElRef.current, window.SpotifyIframeApi);
    }
  }, [initController]);

  // Register Spotify callback immediately, but defer 3rd-party network loads until idle
  useEffect(() => {
    window.onSpotifyIframeApiReady = (IFrameAPI) => {
      apiRef.current = IFrameAPI;
      window.SpotifyIframeApi = IFrameAPI;
      if (hostElRef.current && !controllerRef.current && !creatingRef.current) {
        initController(hostElRef.current, IFrameAPI);
      }
    };

    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let idleId = 0;
    const timer = window.setTimeout(() => {
      if (typeof w.requestIdleCallback === 'function') {
        idleId = w.requestIdleCallback(() => ensureSpotifyLoaded(), { timeout: 1400 });
      } else {
        ensureSpotifyLoaded();
      }
    }, 550);

    return () => {
      clearTimeout(timer);
      if (idleId && typeof w.cancelIdleCallback === 'function') {
        w.cancelIdleCallback(idleId);
      }
    };
  }, [ensureSpotifyLoaded, initController]);

  const selectTrack = useCallback((idx: number, autoPlay = false) => {
    ensureSpotifyLoaded();
    const normalized = ((idx % SPOTIFY_TRACKS.length) + SPOTIFY_TRACKS.length) % SPOTIFY_TRACKS.length;
    setTrackIndex(normalized);
    const targetTrack = SPOTIFY_TRACKS[normalized];

    if (autoPlay) {
      setEmbedOpen(true);
    }

    if (controllerRef.current && readyRef.current) {
      controllerRef.current.loadUri(targetTrack.uri);
      if (autoPlay || isPlayingRef.current) {
        setTimeout(() => {
          controllerRef.current?.play();
          setIsPlaying(true);
        }, 140);
      }
    } else if (autoPlay) {
      pendingPlayRef.current = true;
      setIsLoading(true);
    }
  }, [ensureSpotifyLoaded]);

  const togglePlay = useCallback(() => {
    ensureSpotifyLoaded();
    // Ensure the Spotify embed is visibly mounted in-viewport so browsers allow playback
    setEmbedOpen(true);

    if (controllerRef.current && readyRef.current) {
      if (isPlayingRef.current) {
        controllerRef.current.pause();
        setIsPlaying(false);
      } else {
        controllerRef.current.play();
        setIsPlaying(true);
      }
      return;
    }

    // Controller not ready yet: queue playback as soon as 'ready' fires
    pendingPlayRef.current = !isPlayingRef.current;
    setIsLoading(true);
  }, [ensureSpotifyLoaded]);

  const nextTrack = useCallback(() => {
    selectTrack(trackIndexRef.current + 1, isPlayingRef.current);
  }, [selectTrack]);

  const prevTrack = useCallback(() => {
    selectTrack(trackIndexRef.current - 1, isPlayingRef.current);
  }, [selectTrack]);

  return (
    <SpotifyContext.Provider
      value={{
        tracks: SPOTIFY_TRACKS,
        trackIndex,
        currentTrack: SPOTIFY_TRACKS[trackIndex],
        isPlaying,
        isLoading,
        embedReady,
        covers,
        embedOpen,
        setEmbedOpen,
        togglePlay,
        nextTrack,
        prevTrack,
        selectTrack,
        attachHostRef,
      }}
    >
      {children}
    </SpotifyContext.Provider>
  );
}

export function useSpotify() {
  const ctx = useContext(SpotifyContext);
  if (!ctx) throw new Error('useSpotify must be used inside SpotifyProvider');
  return ctx;
}
