import { useCallback, useEffect, useRef, useState } from 'react';

interface UseAudioPlayerOptions {
  src: string;
  readingSrc?: string;
  autoPlay?: boolean;
  targetVolume?: number;
  fadeInSeconds?: number;
  fadeOutSeconds?: number;
}

interface DecodedSfx {
  buffer: AudioBuffer;
  startSec: number;
  durationSec: number;
}

const PAGE_TURN_URLS = [
  '/audio/folha-virando-01.mp3',
  '/audio/folha-virando-02.mp3',
  '/audio/folha-virando-03.mp3',
  '/audio/folha-virando-04.mp3',
] as const;

// Duração máxima ao usar cada som numa virada de página (corta sobras do arquivo maior)
const PAGE_TURN_MAX_DURATIONS = [0.95, 0.95, 0.65, 0.85] as const;

/**
 * Detecta automaticamente onde o áudio real começa e termina dentro do AudioBuffer,
 * removendo silêncio inicial para o som disparar instantaneamente na virada da página.
 */
function analyzeSfxTrim(buffer: AudioBuffer, maxDurationSec: number): DecodedSfx {
  const channel = buffer.getChannelData(0);
  const sampleRate = buffer.sampleRate;
  const threshold = 0.014;

  let firstSample = 0;
  for (let i = 0; i < channel.length; i++) {
    if (Math.abs(channel[i]) > threshold) {
      firstSample = i;
      break;
    }
  }

  let lastSample = channel.length - 1;
  for (let i = channel.length - 1; i >= firstSample; i--) {
    if (Math.abs(channel[i]) > threshold * 0.6) {
      lastSample = i;
      break;
    }
  }

  // Pequena folga antes do ataque (12ms) e depois da cauda (45ms) para não cortar seco
  const startSec = Math.max(0, firstSample / sampleRate - 0.012);
  const activeEndSec = Math.min(buffer.duration, lastSample / sampleRate + 0.045);
  const naturalDuration = Math.max(0.18, activeEndSec - startSec);
  const durationSec = Math.min(naturalDuration, maxDurationSec);

  return { buffer, startSec, durationSec };
}

/**
 * Gerencia a trilha de abertura (`Chuva de Arroz`) e os efeitos sonoros reais de páginas:
 * - Autoplay na abertura com fallback na primeira interação e loop com fade-out/fade-in suave
 * - `fadeOutAndPause`: encerra a música suavemente quando o álbum abre
 * - `playBookOpen`: usa `folha-virando-04.mp3` (encorpado, com corte do silêncio inicial)
 * - `playPageTurn`: alterna de forma humanizada (shuffle sem repetição) entre os 4 MP3s reais
 */
export function useAudioPlayer({
  src,
  readingSrc,
  autoPlay = true,
  targetVolume = 0.45,
  fadeInSeconds = 2.4,
  fadeOutSeconds = 3.2,
}: UseAudioPlayerOptions) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const readingAudioRef = useRef<HTMLAudioElement | null>(null);
  const activeTrackRef = useRef<'intro' | 'reading'>('intro');
  const ctxRef = useRef<AudioContext | null>(null);
  const sfxBuffersRef = useRef<(DecodedSfx | null)[]>([null, null, null, null]);
  const sfxLoadingRef = useRef(false);
  const sfxQueueRef = useRef<number[]>([]);
  const lastSfxIdxRef = useRef<number>(-1);

  const intervalRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const fadeOutRafRef = useRef<number | null>(null);
  const switchTimerRef = useRef<number | null>(null);

  const isPlayingRef = useRef(false);
  const userPausedRef = useRef(false);
  const autoPausedForReadingRef = useRef(false);
  const resumeStartRef = useRef<number | null>(null);
  const resumeDurationRef = useRef<number>(1.2);

  const [isPlaying, setIsPlaying] = useState(false);
  const [hasTrack, setHasTrack] = useState(true);
  const [activeTrack, setActiveTrack] = useState<'intro' | 'reading'>('intro');

  const getActiveAudio = useCallback(() => {
    if (activeTrackRef.current === 'reading' && readingAudioRef.current) {
      return readingAudioRef.current;
    }
    return audioRef.current;
  }, []);

  const getAudioContext = useCallback(() => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!ctxRef.current || ctxRef.current.state === 'closed') {
        ctxRef.current = new AudioCtx();
      }
      const ctx = ctxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      return ctx;
    } catch {
      return null;
    }
  }, []);

  /**
   * Pré-carrega e decodifica os 4 MP3s de folha virando em AudioBuffers com auto-trim
   * para latência zero e corte limpo no `folha-virando-04.mp3`.
   */
  const preloadPageSfx = useCallback(async () => {
    const allLoaded = sfxBuffersRef.current.every((b) => b !== null);
    if (allLoaded || sfxLoadingRef.current) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    sfxLoadingRef.current = true;
    try {
      await Promise.all(
        PAGE_TURN_URLS.map(async (url, idx) => {
          if (sfxBuffersRef.current[idx]) return;
          try {
            const res = await fetch(url);
            if (!res.ok) return;
            const arrayBuf = await res.arrayBuffer();
            if (ctx.state === 'closed') return;
            const decoded = await ctx.decodeAudioData(arrayBuf.slice(0));
            if (ctxRef.current === ctx) {
              sfxBuffersRef.current[idx] = analyzeSfxTrim(decoded, PAGE_TURN_MAX_DURATIONS[idx]);
            }
          } catch {
            // Ignora silenciosamente se algum arquivo falhar
          }
        })
      );
    } finally {
      sfxLoadingRef.current = false;
    }
  }, [getAudioContext]);

  const clearSwitchTimer = useCallback(() => {
    if (switchTimerRef.current !== null) {
      window.clearTimeout(switchTimerRef.current);
      switchTimerRef.current = null;
    }
  }, []);

  const stopFadeOut = useCallback(() => {
    if (fadeOutRafRef.current !== null) {
      cancelAnimationFrame(fadeOutRafRef.current);
      fadeOutRafRef.current = null;
    }
  }, []);

  const stopVolumeLoop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const startVolumeLoop = useCallback(() => {
    stopVolumeLoop();

    const tick = () => {
      const audio = getActiveAudio();
      if (!audio || !isPlayingRef.current || audio.paused) {
        rafRef.current = null;
        return;
      }

      const { currentTime, duration } = audio;
      let vol = targetVolume;

      if (currentTime < fadeInSeconds) {
        const t = Math.max(0, Math.min(1, currentTime / fadeInSeconds));
        vol = Math.min(vol, targetVolume * t * t * (3 - 2 * t));
      }

      if (resumeStartRef.current !== null) {
        const elapsed = (performance.now() - resumeStartRef.current) / 1000;
        const resumeDuration = resumeDurationRef.current;
        if (elapsed < resumeDuration) {
          const t = Math.max(0, Math.min(1, elapsed / resumeDuration));
          vol = Math.min(vol, targetVolume * t * t * (3 - 2 * t));
        } else {
          resumeStartRef.current = null;
        }
      }

      if (Number.isFinite(duration) && duration > fadeOutSeconds + fadeInSeconds) {
        const remaining = duration - currentTime;
        if (remaining <= fadeOutSeconds) {
          const t = Math.max(0, Math.min(1, remaining / fadeOutSeconds));
          vol = Math.min(vol, targetVolume * Math.pow(t, 1.6));
        }
      }

      audio.volume = Math.max(0, Math.min(1, vol));
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [fadeInSeconds, fadeOutSeconds, getActiveAudio, stopVolumeLoop, targetVolume]);

  const startTrackPlayback = useCallback(
    async (fromBeginning = false, customFadeInSec?: number) => {
      const audio = getActiveAudio();
      if (!audio) return false;

      autoPausedForReadingRef.current = false;

      if (fromBeginning) {
        audio.currentTime = 0;
        audio.volume = 0;
        if (customFadeInSec !== undefined) {
          resumeDurationRef.current = customFadeInSec;
          resumeStartRef.current = performance.now();
        } else {
          resumeStartRef.current = null;
        }
      } else {
        audio.volume = 0;
        resumeDurationRef.current = customFadeInSec ?? 1.2;
        resumeStartRef.current = performance.now();
      }

      try {
        await audio.play();
        isPlayingRef.current = true;
        setIsPlaying(true);
        startVolumeLoop();
        return true;
      } catch {
        return false;
      }
    },
    [getActiveAudio, startVolumeLoop]
  );

  useEffect(() => {
    setHasTrack(true);
    const audio = new Audio(src);
    audio.preload = 'auto';
    audio.loop = false;
    audio.volume = 0;

    // Pré-carrega os 4 efeitos reais de página logo no início
    preloadPageSfx();

    const handleError = () => {
      setHasTrack(false);
    };

    const handleEnded = () => {
      if (
        userPausedRef.current ||
        autoPausedForReadingRef.current ||
        activeTrackRef.current !== 'intro' ||
        !audioRef.current
      ) {
        return;
      }
      audio.volume = 0;
      audio.currentTime = 0;
      resumeStartRef.current = null;
      audio
        .play()
        .then(() => {
          isPlayingRef.current = true;
          setIsPlaying(true);
          startVolumeLoop();
        })
        .catch(() => {
          isPlayingRef.current = false;
          setIsPlaying(false);
        });
    };

    audio.addEventListener('error', handleError);
    audio.addEventListener('ended', handleEnded);
    audioRef.current = audio;

    // Pré-carrega também a música de leitura (ex.: Perfect), se fornecida
    let readingAudio: HTMLAudioElement | null = null;
    const handleReadingEnded = () => {
      if (
        userPausedRef.current ||
        activeTrackRef.current !== 'reading' ||
        !readingAudioRef.current
      ) {
        return;
      }
      const rAudio = readingAudioRef.current;
      rAudio.volume = 0;
      rAudio.currentTime = 0;
      resumeStartRef.current = null;
      rAudio
        .play()
        .then(() => {
          isPlayingRef.current = true;
          setIsPlaying(true);
          startVolumeLoop();
        })
        .catch(() => {
          isPlayingRef.current = false;
          setIsPlaying(false);
        });
    };

    if (readingSrc) {
      readingAudio = new Audio(readingSrc);
      readingAudio.preload = 'auto';
      readingAudio.loop = false;
      readingAudio.volume = 0;
      readingAudio.addEventListener('ended', handleReadingEnded);
      readingAudioRef.current = readingAudio;
    } else {
      readingAudioRef.current = null;
    }

    let detachUnlockListeners = () => {};

    if (autoPlay) {
      const tryUnlock = () => {
        preloadPageSfx();
        if (userPausedRef.current || autoPausedForReadingRef.current || isPlayingRef.current) {
          detachUnlockListeners();
          return;
        }
        startTrackPlayback(false).then((started) => {
          if (started) {
            detachUnlockListeners();
          }
        });
      };

      const onFirstInteraction = () => {
        tryUnlock();
      };

      const events: (keyof WindowEventMap)[] = ['pointerdown', 'keydown', 'touchstart'];
      events.forEach((ev) => window.addEventListener(ev, onFirstInteraction, { passive: true }));
      detachUnlockListeners = () => {
        events.forEach((ev) => window.removeEventListener(ev, onFirstInteraction));
      };

      startTrackPlayback(true).then((started) => {
        if (started) {
          detachUnlockListeners();
        }
      });
    }

    return () => {
      detachUnlockListeners();
      clearSwitchTimer();
      stopFadeOut();
      stopVolumeLoop();
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('ended', handleEnded);
      audio.pause();
      audioRef.current = null;
      if (readingAudio) {
        readingAudio.removeEventListener('ended', handleReadingEnded);
        readingAudio.pause();
        readingAudioRef.current = null;
      }
      isPlayingRef.current = false;
      sfxLoadingRef.current = false;
      sfxBuffersRef.current = [null, null, null, null];
      if (intervalRef.current) window.clearInterval(intervalRef.current);
      if (ctxRef.current) {
        const oldCtx = ctxRef.current;
        ctxRef.current = null;
        oldCtx.close().catch(() => {});
      }
    };
  }, [
    autoPlay,
    clearSwitchTimer,
    preloadPageSfx,
    readingSrc,
    src,
    startTrackPlayback,
    startVolumeLoop,
    stopFadeOut,
    stopVolumeLoop,
  ]);

  const playGentleChime = useCallback(
    (freq: number, duration = 1.4, vol = 0.04) => {
      const ctx = getAudioContext();
      if (!ctx) return;
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(0.0001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(vol, ctx.currentTime + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + duration + 0.05);
      } catch {
        // Ignora caso o navegador bloqueie áudio
      }
    },
    [getAudioContext]
  );

  const startAmbientFallback = useCallback(() => {
    const notes = [261.63, 329.63, 392.0, 493.88, 523.25];
    let step = 0;
    playGentleChime(notes[0], 1.8, 0.035);
    intervalRef.current = window.setInterval(() => {
      step = (step + 1) % notes.length;
      playGentleChime(notes[step], 1.8, 0.03);
    }, 2400);
  }, [playGentleChime]);

  const stopAmbientFallback = useCallback(() => {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  /**
   * Abaixa suavemente o volume de um elemento de áudio específico até 0 e pausa.
   */
  const fadeOutElement = useCallback(
    (audio: HTMLAudioElement | null, durationSeconds: number, onDone?: () => void) => {
      stopFadeOut();
      if (!audio || audio.paused || audio.volume <= 0.001) {
        if (audio) {
          audio.pause();
          audio.volume = 0;
        }
        onDone?.();
        return;
      }

      const startVol = audio.volume;
      const startTime = performance.now();
      const durationMs = Math.max(200, durationSeconds * 1000);

      const step = (now: number) => {
        const progress = Math.min(1, (now - startTime) / durationMs);
        const eased = Math.pow(1 - progress, 1.7);
        audio.volume = Math.max(0, startVol * eased);

        if (progress < 1) {
          fadeOutRafRef.current = requestAnimationFrame(step);
        } else {
          fadeOutRafRef.current = null;
          audio.pause();
          audio.volume = 0;
          onDone?.();
        }
      };

      fadeOutRafRef.current = requestAnimationFrame(step);
    },
    [stopFadeOut]
  );

  /**
   * Abaixa a música suavemente até 0 e pausa.
   */
  const fadeOutAndPause = useCallback(
    (durationSeconds = 1.8) => {
      clearSwitchTimer();
      autoPausedForReadingRef.current = true;
      stopAmbientFallback();
      stopVolumeLoop();

      const audio = getActiveAudio();
      if (!audio || audio.paused || !isPlayingRef.current) {
        isPlayingRef.current = false;
        setIsPlaying(false);
        return;
      }

      fadeOutElement(audio, durationSeconds, () => {
        isPlayingRef.current = false;
        setIsPlaying(false);
      });
    },
    [clearSwitchTimer, fadeOutElement, getActiveAudio, stopAmbientFallback, stopVolumeLoop]
  );

  /**
   * Transição suave ao abrir o álbum:
   * abaixa `Chuva de Arroz` suavemente até pausar e inicia `Perfect` com fade-in delicado.
   */
  const switchToReadingMusic = useCallback(
    (fadeOutSec = 1.8, fadeInSec = 2.6) => {
      clearSwitchTimer();
      stopAmbientFallback();
      stopVolumeLoop();

      activeTrackRef.current = 'reading';
      setActiveTrack('reading');

      const introAudio = audioRef.current;
      const readingAudio = readingAudioRef.current;

      fadeOutElement(introAudio, fadeOutSec, () => {
        if (userPausedRef.current || !readingAudio) {
          isPlayingRef.current = false;
          setIsPlaying(false);
        }
      });

      if (!userPausedRef.current && readingAudio) {
        const overlapDelayMs = Math.round(fadeOutSec * 450);
        switchTimerRef.current = window.setTimeout(() => {
          switchTimerRef.current = null;
          if (activeTrackRef.current !== 'reading' || userPausedRef.current) return;
          startTrackPlayback(true, fadeInSec);
        }, overlapDelayMs);
      }
    },
    [clearSwitchTimer, fadeOutElement, startTrackPlayback, stopAmbientFallback, stopVolumeLoop]
  );

  /**
   * Transição suave ao voltar para a tela inicial:
   * abaixa `Perfect` suavemente até pausar e retoma `Chuva de Arroz` com fade-in.
   */
  const switchToIntroMusic = useCallback(
    (fadeOutSec = 1.0, fadeInSec = 1.8) => {
      clearSwitchTimer();
      stopAmbientFallback();
      stopVolumeLoop();

      activeTrackRef.current = 'intro';
      setActiveTrack('intro');

      const readingAudio = readingAudioRef.current;
      const introAudio = audioRef.current;

      fadeOutElement(readingAudio, fadeOutSec, () => {
        if (userPausedRef.current || !introAudio) {
          isPlayingRef.current = false;
          setIsPlaying(false);
        }
      });

      if (!userPausedRef.current && hasTrack && introAudio) {
        const overlapDelayMs = Math.round(fadeOutSec * 400);
        switchTimerRef.current = window.setTimeout(() => {
          switchTimerRef.current = null;
          if (activeTrackRef.current !== 'intro' || userPausedRef.current) return;
          startTrackPlayback(false, fadeInSec);
        }, overlapDelayMs);
      }
    },
    [clearSwitchTimer, fadeOutElement, hasTrack, startTrackPlayback, stopAmbientFallback, stopVolumeLoop]
  );

  /**
   * Retoma suavemente a música de abertura ao voltar para a tela inicial,
   * caso o usuário não tenha pausado manualmente.
   */
  const resumeIntroMusic = useCallback(async () => {
    switchToIntroMusic(1.0, 1.8);
  }, [switchToIntroMusic]);

  const toggle = useCallback(async () => {
    clearSwitchTimer();
    if (isPlayingRef.current) {
      userPausedRef.current = true;
      stopFadeOut();
      stopVolumeLoop();
      audioRef.current?.pause();
      readingAudioRef.current?.pause();
      stopAmbientFallback();
      isPlayingRef.current = false;
      setIsPlaying(false);
      return;
    }

    userPausedRef.current = false;

    const targetAudio = getActiveAudio();
    if (hasTrack && targetAudio) {
      const started = await startTrackPlayback(false);
      if (started) return;
      setHasTrack(false);
    }

    startAmbientFallback();
    isPlayingRef.current = true;
    setIsPlaying(true);
  }, [
    clearSwitchTimer,
    getActiveAudio,
    hasTrack,
    startAmbientFallback,
    startTrackPlayback,
    stopAmbientFallback,
    stopFadeOut,
    stopVolumeLoop,
  ]);

  const startIfIdle = useCallback(async () => {
    if (isPlayingRef.current || userPausedRef.current || autoPausedForReadingRef.current) return;
    const targetAudio = getActiveAudio();
    if (hasTrack && targetAudio) {
      await startTrackPlayback(false);
    }
  }, [getActiveAudio, hasTrack, startTrackPlayback]);

  /**
   * Reproduz um trecho de um dos 4 AudioBuffers com fade-out limpo no final
   * para nunca dar estalo ao cortar o áudio maior.
   */
  const playSfxSlice = useCallback(
    (
      index: number,
      options?: { volume?: number; playbackRate?: number; overrideDurationSec?: number }
    ) => {
      const ctx = getAudioContext();
      const sfx = sfxBuffersRef.current[index];
      const vol = options?.volume ?? 0.65;
      const rate = options?.playbackRate ?? 1;

      if (ctx && ctx.state !== 'closed' && sfx) {
        const triggerPlayback = () => {
          try {
            const now = ctx.currentTime;
            const playDur = Math.min(
              sfx.buffer.duration - sfx.startSec,
              options?.overrideDurationSec ?? sfx.durationSec
            );
            const source = ctx.createBufferSource();
            source.buffer = sfx.buffer;
            source.playbackRate.setValueAtTime(rate, now);

            const gain = ctx.createGain();
            const fadeOut = Math.min(0.12, playDur * 0.25);
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.linearRampToValueAtTime(vol, now + 0.012);
            gain.gain.setValueAtTime(vol, now + Math.max(0.02, playDur / rate - fadeOut));
            gain.gain.exponentialRampToValueAtTime(0.0001, now + playDur / rate);

            source.connect(gain);
            gain.connect(ctx.destination);
            source.start(now, sfx.startSec, playDur);
          } catch {
            // Fallback silencioso
          }
        };

        if (ctx.state === 'suspended') {
          ctx.resume().then(triggerPlayback).catch(() => {});
        } else {
          triggerPlayback();
        }
        return;
      }

      // Fallback leve caso o buffer ainda esteja decodificando no primeiro clique
      preloadPageSfx();
      const fallback = new Audio(PAGE_TURN_URLS[index]);
      fallback.volume = Math.min(1, vol);
      fallback.playbackRate = rate;
      fallback.play().catch(() => {});
    },
    [getAudioContext, preloadPageSfx]
  );

  /**
   * Próximo índice de virada de página usando shuffle-bag (passa pelos 4 sons
   * sem repetir o mesmo duas vezes seguidas, bem humanizado).
   */
  const pickNextPageTurnIndex = useCallback(() => {
    if (sfxQueueRef.current.length === 0) {
      const bag = [0, 1, 2, 3];
      for (let i = bag.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [bag[i], bag[j]] = [bag[j], bag[i]];
      }
      // Evita repetir o último som tocado na rodada anterior
      if (bag[0] === lastSfxIdxRef.current) {
        [bag[0], bag[bag.length - 1]] = [bag[bag.length - 1], bag[0]];
      }
      sfxQueueRef.current = bag;
    }
    const next = sfxQueueRef.current.shift() ?? 0;
    lastSfxIdxRef.current = next;
    return next;
  }, []);

  /**
   * Efeito sonoro ao puxar e desfazer o laço de cetim (`untying`):
   * combina textura real de tecido/papel deslizando (do MP3 gravado filtrado)
   * com um brilho suave de celesta sincronizado às partículas douradas.
   */
  const playRibbonUntie = useCallback(() => {
    const ctx = getAudioContext();
    if (!ctx || ctx.state === 'closed') return;

    const trigger = () => {
      try {
        const now = ctx.currentTime;

        // 1. Som orgânico da fita de cetim deslizando (baseado no MP3 real)
        const sfx = sfxBuffersRef.current[0] ?? sfxBuffersRef.current[2];
        if (sfx) {
          const src = ctx.createBufferSource();
          src.buffer = sfx.buffer;
          src.playbackRate.setValueAtTime(1.32, now);

          const filter = ctx.createBiquadFilter();
          filter.type = 'bandpass';
          filter.Q.setValueAtTime(0.95, now);
          filter.frequency.setValueAtTime(1500, now);
          filter.frequency.exponentialRampToValueAtTime(3400, now + 0.32);
          filter.frequency.exponentialRampToValueAtTime(1900, now + 0.58);

          const gain = ctx.createGain();
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.55, now + 0.04);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.62);

          src.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);
          src.start(now, sfx.startSec, Math.min(0.75, sfx.buffer.duration - sfx.startSec));
        }

        // 2. Brilho mágico delicado de celesta acompanhando as faíscas douradas
        const sparkleNotes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
        sparkleNotes.forEach((freq, i) => {
          const t = now + 0.05 + i * 0.075;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t);

          gain.gain.setValueAtTime(0.0001, t);
          gain.gain.linearRampToValueAtTime(0.026 - i * 0.002, t + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.65);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.68);
        });
      } catch {
        // Ignora silenciosamente
      }
    };

    if (ctx.state === 'suspended') {
      ctx.resume().then(trigger).catch(() => {});
    } else {
      trigger();
    }
  }, [getAudioContext]);

  /**
   * Efeito sutil quando o livro se ergue da mesa e se aproxima em 3D (`rising`).
   */
  const playBookRise = useCallback(() => {
    const ctx = getAudioContext();
    if (!ctx || ctx.state === 'closed') return;

    const trigger = () => {
      try {
        const now = ctx.currentTime;

        // Leve movimento aéreo do livro se erguendo (MP3 real com filtro quente lowpass)
        const sfx = sfxBuffersRef.current[3] ?? sfxBuffersRef.current[1];
        if (sfx) {
          const src = ctx.createBufferSource();
          src.buffer = sfx.buffer;
          src.playbackRate.setValueAtTime(0.76, now);

          const filter = ctx.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(520, now);
          filter.frequency.exponentialRampToValueAtTime(1150, now + 0.45);
          filter.frequency.exponentialRampToValueAtTime(480, now + 0.95);

          const gain = ctx.createGain();
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.32, now + 0.25);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);

          src.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);
          src.start(now, sfx.startSec, Math.min(0.95, sfx.buffer.duration - sfx.startSec));
        }

        // Toque encantado bem discreto no ápice do movimento
        [783.99, 1174.66].forEach((freq, i) => {
          const t = now + 0.14 + i * 0.11;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t);

          gain.gain.setValueAtTime(0.0001, t);
          gain.gain.linearRampToValueAtTime(0.018, t + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.72);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.75);
        });
      } catch {
        // Ignora silenciosamente
      }
    };

    if (ctx.state === 'suspended') {
      ctx.resume().then(trigger).catch(() => {});
    } else {
      trigger();
    }
  }, [getAudioContext]);

  /**
   * Som de livro abrindo: usa o áudio real mais encorpado (`folha-virando-04.mp3`),
   * com corte automático do silêncio inicial, pitch levemente mais grave (0.88)
   * e um pouso macio de capa dura na mesa.
   */
  const playBookOpen = useCallback(() => {
    playSfxSlice(3, {
      volume: 0.82,
      playbackRate: 0.88,
      overrideDurationSec: 1.15,
    });

    const ctx = getAudioContext();
    if (!ctx || ctx.state === 'closed') return;
    const playSoftCoverThud = () => {
      try {
        const thudTime = ctx.currentTime + 0.68;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(106, thudTime);
        osc.frequency.exponentialRampToValueAtTime(48, thudTime + 0.16);

        gain.gain.setValueAtTime(0.0001, thudTime);
        gain.gain.linearRampToValueAtTime(0.085, thudTime + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, thudTime + 0.19);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(thudTime);
        osc.stop(thudTime + 0.22);
      } catch {
        // Ignora silenciosamente
      }
    };

    if (ctx.state === 'suspended') {
      ctx.resume().then(playSoftCoverThud).catch(() => {});
    } else {
      playSoftCoverThud();
    }
  }, [getAudioContext, playSfxSlice]);

  /**
   * Som de folha virando: alterna de forma humanizada entre os 4 arquivos reais
   * (`folha-virando-01`..`04`), com silêncio inicial removido e `04` cortado em `0.85s`.
   */
  const playPageTurn = useCallback(() => {
    const idx = pickNextPageTurnIndex();
    const rate = 0.96 + Math.random() * 0.09; // variação orgânica sutil
    const vol = 0.58 + Math.random() * 0.14;
    playSfxSlice(idx, { volume: vol, playbackRate: rate });
  }, [pickNextPageTurnIndex, playSfxSlice]);

  return {
    isPlaying,
    hasTrack,
    activeTrack,
    toggle,
    startIfIdle,
    fadeOutAndPause,
    resumeIntroMusic,
    switchToReadingMusic,
    switchToIntroMusic,
    playRibbonUntie,
    playBookRise,
    playBookOpen,
    playPageTurn,
  };
}
