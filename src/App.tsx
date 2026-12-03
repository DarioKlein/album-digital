import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
} from 'react';
import { animate, motion, useMotionValue, useSpring } from 'framer-motion';
import {
  BookMarked,
  ChevronLeft,
  ChevronRight,
  Heart,
  RotateCcw,
  Sparkles,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { albumData } from './data/albumData';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { BallroomBackdrop } from './components/BallroomBackdrop';
import { SoundControl } from './components/SoundControl';
import { StarfieldCanvas } from './components/StarfieldCanvas';
import {
  Book3D,
  type BookDimensions,
  type BookPhase,
  type BookSheet,
} from './components/book/Book3D';
import { BookRibbonSeal } from './components/book/BookRibbonSeal';
import {
  BackCoverPage,
  DedicationBookPage,
  FrontCoverPage,
  TocBookPage,
} from './components/book/pages/CoverAndDedication';
import {
  StoryChapterBookPage,
  TimelineBeforeBookPage,
  TimelineDatingBookPage,
} from './components/book/pages/TimelineAndStory';
import { ConstellationBookPage } from './components/book/pages/ConstellationBookPage';
import { PolaroidsBookPage } from './components/book/pages/PolaroidsBookPage';
import {
  OpenWhenBookPage,
  ReasonsBookPage,
  WaxLetterBookPage,
} from './components/book/pages/LettersAndReasonsBookPage';
import {
  BlankFutureBookPage,
  ClosingBookPage,
  SurprisesBookPage,
} from './components/book/pages/SurprisesAndClosingBookPage';

const BOOK_ASPECT = 470 / 580;
const ZOOM_STEPS = [1, 1.35, 1.75] as const;

const SPREAD_LABELS = [
  'Capa',
  'Páginas 1–2 · Dedicatória e Sumário',
  'Páginas 3–4 · Nossa Linha do Tempo',
  'Páginas 5–6 · O primeiro olhar · O reencontro',
  'Páginas 7–8 · Quando me apaixonei · O primeiro beijo',
  'Páginas 9–10 · Fim e recomeço · O pedido ★',
  'Páginas 11–12 · Trilha, Cinema e SP · Show e 1º Dia dos Namorados',
  'Páginas 13–14 · 1º Ano ★ · Virada do ano',
  'Páginas 15–16 · Aventuras · Projeto Férias e Copa',
  'Páginas 17–18 · Seus 18 anos · Primeiro Date e Parque',
  'Páginas 19–20 · Nossos dois anos ★ · O Céu de Nós',
  'Páginas 21–22 · Polaroides (Parte 1)',
  'Páginas 23–24 · Polaroides (Parte 2)',
  'Páginas 25–26 · Carta · Abra Quando',
  'Páginas 27–28 · Motivos · Surpresas',
  'Páginas 29–30 · Encerramento · 2027',
  'Contracapa',
];

const MOBILE_PAGE_LABELS = [
  'Capa',
  'Página 1 · Dedicatória',
  'Página 2 · Sumário',
  'Página 3 · Linha do Tempo I',
  'Página 4 · Linha do Tempo II',
  'Página 5 · O primeiro olhar',
  'Página 6 · O reencontro',
  'Página 7 · O dia em que eu me apaixonei',
  'Página 8 · O primeiro beijo',
  'Página 9 · Fim e recomeço',
  'Página 10 · O pedido ★',
  'Página 11 · Trilha, Cinema e São Paulo',
  'Página 12 · Show e 1º Dia dos Namorados',
  'Página 13 · Nosso Primeiro Ano ★',
  'Página 14 · Moletom e virada do ano',
  'Página 15 · Aventuras e Aniversário',
  'Página 16 · Flores, Projeto Férias e Copa',
  'Página 17 · Férias de julho e seus 18 anos',
  'Página 18 · Primeiro Date e Parque',
  'Página 19 · Lutas, fé e nossos dois anos ★',
  'Página 20 · O Céu de Nós',
  'Página 21 · Polaroides (1/4)',
  'Página 22 · Polaroides (2/4)',
  'Página 23 · Polaroides (3/4)',
  'Página 24 · Polaroides (4/4)',
  'Página 25 · Carta de Amor',
  'Página 26 · Abra Quando…',
  'Página 27 · Motivos',
  'Página 28 · Surpresas',
  'Página 29 · Encerramento',
  'Página 30 · 2027 & Futuro',
  'Contracapa',
];

export function App() {
  const [phase, setPhase] = useState<BookPhase>('intro');
  const [currentSheet, setCurrentSheet] = useState(0);
  const [mobilePage, setMobilePage] = useState(0);
  const [shootingSignal, setShootingSignal] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDraggingPan, setIsDraggingPan] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, active: false });
  const [burst, setBurst] = useState<{ id: number; xRatio: number; yRatio: number } | null>(null);
  const [viewport, setViewport] = useState({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 800,
  });

  const riffleTimerRef = useRef<number | null>(null);
  const phaseTimersRef = useRef<number[]>([]);
  const dragPanRef = useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    origPanX: number;
    origPanY: number;
  }>({ active: false, moved: false, startX: 0, startY: 0, origPanX: 0, origPanY: 0 });
  const suppressNextClickRef = useRef(false);

  const audio = useAudioPlayer({
    src: albumData.couple.music.src,
    readingSrc: albumData.couple.readingMusic.src,
  });

  // Smooth spring parallax for the ballroom background
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const parallaxX = useSpring(rawX, { stiffness: 75, damping: 20 });
  const parallaxY = useSpring(rawY, { stiffness: 75, damping: 20 });

  useEffect(() => {
    const update = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const isMobile = viewport.w < 860;
  const introY = Math.round(viewport.h * 0.038);

  // Exact even-integer desktop dimensions so the book renders at native 1:1 DOM resolution
  // Aproveita melhor telas Full HD (até 720px de altura) para leitura confortável sem scroll
  const openDims: BookDimensions = useMemo(() => {
    const availH = Math.max(460, Math.min(720, viewport.h - 116));
    const availW = Math.max(700, Math.min(1160, viewport.w - 64));
    const height = Math.floor(Math.min(availH, availW / (2 * BOOK_ASPECT)) / 2) * 2;
    const pageWidth = Math.floor((height * BOOK_ASPECT) / 2) * 2;
    return { pageWidth, height };
  }, [viewport.h, viewport.w]);

  const introDims: BookDimensions = useMemo(() => {
    const rawH = Math.min(
      560,
      openDims.height - 24,
      Math.max(360, viewport.h * 0.69),
      (viewport.w - 80) / BOOK_ASPECT
    );
    const height = Math.floor(rawH / 2) * 2;
    const pageWidth = Math.floor((height * BOOK_ASPECT) / 2) * 2;
    return { pageWidth, height };
  }, [openDims.height, viewport.h, viewport.w]);

  const dimsRef = useRef({ introDims, openDims });
  dimsRef.current = { introDims, openDims };

  const scaleMV = useMotionValue(1);
  const yMV = useMotionValue(introY);

  useLayoutEffect(() => {
    if (isMobile) return;

    if (phase === 'intro') {
      scaleMV.jump(1);
      yMV.jump(introY);
      return;
    }

    if (phase === 'untying') {
      scaleMV.jump(1);
      const ctrlY = animate(yMV, introY - 6, {
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      });
      return () => ctrlY.stop();
    }

    if (phase === 'rising') {
      const { introDims: iDims, openDims: oDims } = dimsRef.current;
      scaleMV.jump(iDims.height / oDims.height);
      const ctrlScale = animate(scaleMV, 1, {
        duration: 1.15,
        ease: [0.22, 1, 0.36, 1],
      });
      const ctrlY = animate(yMV, 0, {
        duration: 1.15,
        ease: [0.22, 1, 0.36, 1],
      });
      return () => {
        ctrlScale.stop();
        ctrlY.stop();
      };
    }

    if (phase === 'open') {
      scaleMV.jump(1);
      yMV.jump(0);
    }
  }, [introY, isMobile, phase, scaleMV, yMV]);

  const clearChoreographyTimers = useCallback(() => {
    phaseTimersRef.current.forEach((id) => window.clearTimeout(id));
    phaseTimersRef.current = [];
  }, []);

  const stopRiffle = useCallback(() => {
    if (riffleTimerRef.current !== null) {
      window.clearInterval(riffleTimerRef.current);
      riffleTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      stopRiffle();
      clearChoreographyTimers();
    };
  }, [clearChoreographyTimers, stopRiffle]);

  const triggerBurst = useCallback((xRatio: number, yRatio: number) => {
    setBurst({ id: Date.now() + Math.random(), xRatio, yRatio });
  }, []);

  const currentSheetRef = useRef(currentSheet);
  currentSheetRef.current = currentSheet;
  const mobilePageRef = useRef(mobilePage);
  mobilePageRef.current = mobilePage;
  const prevIsMobileRef = useRef(isMobile);

  const sheetToMobilePage = useCallback((sheet: number) => {
    const totalSheets = SPREAD_LABELS.length - 1;
    if (sheet <= 0) return 0;
    if (sheet >= totalSheets) return MOBILE_PAGE_LABELS.length - 1;
    return sheet * 2 - 1;
  }, []);

  useEffect(() => {
    if (!prevIsMobileRef.current && isMobile) {
      const synced = sheetToMobilePage(currentSheetRef.current);
      mobilePageRef.current = synced;
      setMobilePage(synced);
    }
    prevIsMobileRef.current = isMobile;
  }, [isMobile, sheetToMobilePage]);

  const handleChangeSheet = useCallback(
    (next: number) => {
      stopRiffle();
      const prev = currentSheetRef.current;
      if (prev === 0 && next === 1) {
        audio.playBookOpen();
      } else if (prev !== next) {
        audio.playPageTurn();
      }
      currentSheetRef.current = next;
      setCurrentSheet(next);
      const syncedMobile = sheetToMobilePage(next);
      mobilePageRef.current = syncedMobile;
      setMobilePage(syncedMobile);
    },
    [audio, sheetToMobilePage, stopRiffle]
  );

  const handleChangeMobilePage = useCallback(
    (nextPage: number) => {
      stopRiffle();
      const maxPage = MOBILE_PAGE_LABELS.length - 1;
      const clamped = Math.max(0, Math.min(maxPage, nextPage));
      const prev = mobilePageRef.current;
      if (prev === 0 && clamped === 1) {
        audio.playBookOpen();
      } else if (prev !== clamped) {
        audio.playPageTurn();
      }
      mobilePageRef.current = clamped;
      setMobilePage(clamped);
      const syncedSheet = Math.ceil(clamped / 2);
      currentSheetRef.current = syncedSheet;
      setCurrentSheet(syncedSheet);
    },
    [audio, stopRiffle]
  );

  const riffleToSheet = useCallback(
    (target: number, targetMobilePage?: number) => {
      stopRiffle();
      if (isMobile) {
        const destPage = targetMobilePage ?? sheetToMobilePage(target);
        if (destPage === mobilePageRef.current) return;
        handleChangeMobilePage(destPage);
        return;
      }

      if (target === currentSheet) return;
      const step = target > currentSheet ? 1 : -1;
      let cursor = currentSheet;
      riffleTimerRef.current = window.setInterval(() => {
        cursor += step;
        currentSheetRef.current = cursor;
        setCurrentSheet(cursor);
        const syncedMobile = sheetToMobilePage(cursor);
        mobilePageRef.current = syncedMobile;
        setMobilePage(syncedMobile);
        audio.playPageTurn();
        if (cursor === target) {
          stopRiffle();
        }
      }, 150);
    },
    [audio, currentSheet, handleChangeMobilePage, isMobile, sheetToMobilePage, stopRiffle]
  );

  /**
   * Coreografia contínua de 4 fases (SEM corte para tela escura):
   * 1. `untying` (0ms -> 700ms): laço e etiqueta deslizam, fita se desfaz + explosão de brilhos + leve alívio do livro.
   * 2. `rising` (700ms -> 1700ms): salão dissolve/desfoca continuamente para o tecido escuro enquanto o MESMO livro cresce e inclina em 3D.
   * 3. `open` (1700ms+): capa dura gira em 3D (rotateY 0 -> -180deg) abrindo Dedicatória & Sumário enquanto controles surgem.
   */
  const handleUntieAndOpen = useCallback(() => {
    if (phase !== 'intro') return;
    clearChoreographyTimers();
    audio.startIfIdle();
    audio.playRibbonUntie();

    setPhase('untying');
    triggerBurst(0.5, 0.57);

    const t1 = window.setTimeout(() => {
      setPhase('rising');
      audio.playBookRise();
      triggerBurst(0.5, 0.5);
    }, 850);

    const t2 = window.setTimeout(() => {
      setPhase('open');
      audio.switchToReadingMusic(1.8, 2.6);
      handleChangeSheet(1);
    }, 2050);

    phaseTimersRef.current = [t1, t2];
  }, [audio, clearChoreographyTimers, handleChangeSheet, phase, triggerBurst]);

  const handleReturnToIntro = useCallback(() => {
    clearChoreographyTimers();
    stopRiffle();
    setZoom(1);
    setPan({ x: 0, y: 0 });
    currentSheetRef.current = 0;
    setCurrentSheet(0);
    mobilePageRef.current = 0;
    setMobilePage(0);
    setPhase('intro');
    audio.switchToIntroMusic(1.0, 1.8);
    if (!isMobile) {
      scaleMV.jump(1);
      yMV.jump(introY);
    }
  }, [audio, clearChoreographyTimers, introY, isMobile, scaleMV, stopRiffle, yMV]);

  const clampPan = useCallback(
    (nx: number, ny: number, targetZoom: number) => {
      if (targetZoom <= 1) return { x: 0, y: 0 };
      const bookW = isMobile ? 390 : openDims.pageWidth * 2;
      const bookH = isMobile ? 520 : openDims.height;
      const maxX = Math.max(90, Math.round((bookW * targetZoom - viewport.w) / 2 + 80));
      const maxY = Math.max(70, Math.round((bookH * targetZoom - viewport.h) / 2 + 70));
      return {
        x: Math.max(-maxX, Math.min(maxX, nx)),
        y: Math.max(-maxY, Math.min(maxY, ny)),
      };
    },
    [isMobile, openDims.height, openDims.pageWidth, viewport.h, viewport.w]
  );

  const applyZoom = useCallback(
    (nextZoom: number) => {
      const clampedZoom = Math.max(1, Math.min(2, Number(nextZoom.toFixed(2))));
      setZoom(clampedZoom);
      if (clampedZoom <= 1) {
        setPan({ x: 0, y: 0 });
      } else {
        setPan((prev) => clampPan(prev.x, prev.y, clampedZoom));
      }
    },
    [clampPan]
  );

  const handleZoomIn = useCallback(() => {
    const nextStep = ZOOM_STEPS.find((z) => z > zoom + 0.05) ?? ZOOM_STEPS[ZOOM_STEPS.length - 1];
    applyZoom(nextStep);
  }, [applyZoom, zoom]);

  const handleZoomOut = useCallback(() => {
    const prevSteps = [...ZOOM_STEPS].reverse();
    const prevStep = prevSteps.find((z) => z < zoom - 0.05) ?? 1;
    applyZoom(prevStep);
  }, [applyZoom, zoom]);

  const handleResetZoom = useCallback(() => {
    applyZoom(1);
  }, [applyZoom]);

  const handleCoverClick = useCallback(() => {
    if (phase === 'intro') {
      handleUntieAndOpen();
    } else if (phase === 'open' && (isMobile ? mobilePage === 0 : currentSheet === 0)) {
      if (isMobile) {
        handleChangeMobilePage(1);
      } else {
        handleChangeSheet(1);
      }
    }
  }, [
    currentSheet,
    handleChangeMobilePage,
    handleChangeSheet,
    handleUntieAndOpen,
    isMobile,
    mobilePage,
    phase,
  ]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (phase !== 'intro' && phase !== 'untying') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const normX = (x / rect.width - 0.5) * 2;
    const normY = (y / rect.height - 0.5) * 2;

    rawX.set(-normX * 14);
    rawY.set(-normY * 9);
    setMousePos({ x, y, active: true });
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    setMousePos((prev) => ({ ...prev, active: false }));
  };

  const showRibbon = phase === 'intro' || phase === 'untying';

  const sheets: BookSheet[] = useMemo(
    () => [
      {
        id: 'sheet-0-cover',
        front: (
          <FrontCoverPage
            onOpen={handleCoverClick}
            showOpenHint={phase === 'open' && currentSheet === 0}
            ribbonOverlay={
              showRibbon ? (
                <BookRibbonSeal
                  isUntying={phase === 'untying'}
                  onUntie={handleUntieAndOpen}
                />
              ) : null
            }
          />
        ),
        back: <DedicationBookPage />,
      },
      {
        id: 'sheet-1-toc-timeline1',
        front: <TocBookPage onJumpToSheet={riffleToSheet} />,
        back: <TimelineBeforeBookPage onJumpToSheet={riffleToSheet} />,
      },
      {
        id: 'sheet-2-timeline2-cap1',
        front: <TimelineDatingBookPage onJumpToSheet={riffleToSheet} />,
        back: (
          <StoryChapterBookPage
            chapter={albumData.storyChapters[0]}
            side="left"
            pageNumber={5}
          />
        ),
      },
      {
        id: 'sheet-3-cap2-cap3',
        front: (
          <StoryChapterBookPage
            chapter={albumData.storyChapters[1]}
            side="right"
            pageNumber={6}
          />
        ),
        back: (
          <StoryChapterBookPage
            chapter={albumData.storyChapters[2]}
            side="left"
            pageNumber={7}
          />
        ),
      },
      {
        id: 'sheet-4-cap4-cap5',
        front: (
          <StoryChapterBookPage
            chapter={albumData.storyChapters[3]}
            side="right"
            pageNumber={8}
          />
        ),
        back: (
          <StoryChapterBookPage
            chapter={albumData.storyChapters[4]}
            side="left"
            pageNumber={9}
          />
        ),
      },
      {
        id: 'sheet-5-cap6-cap7',
        front: (
          <StoryChapterBookPage
            chapter={albumData.storyChapters[5]}
            side="right"
            pageNumber={10}
          />
        ),
        back: (
          <StoryChapterBookPage
            chapter={albumData.storyChapters[6]}
            side="left"
            pageNumber={11}
          />
        ),
      },
      {
        id: 'sheet-6-cap8-cap9',
        front: (
          <StoryChapterBookPage
            chapter={albumData.storyChapters[7]}
            side="right"
            pageNumber={12}
          />
        ),
        back: (
          <StoryChapterBookPage
            chapter={albumData.storyChapters[8]}
            side="left"
            pageNumber={13}
          />
        ),
      },
      {
        id: 'sheet-7-cap10-cap11',
        front: (
          <StoryChapterBookPage
            chapter={albumData.storyChapters[9]}
            side="right"
            pageNumber={14}
          />
        ),
        back: (
          <StoryChapterBookPage
            chapter={albumData.storyChapters[10]}
            side="left"
            pageNumber={15}
          />
        ),
      },
      {
        id: 'sheet-8-cap12-cap13',
        front: (
          <StoryChapterBookPage
            chapter={albumData.storyChapters[11]}
            side="right"
            pageNumber={16}
          />
        ),
        back: (
          <StoryChapterBookPage
            chapter={albumData.storyChapters[12]}
            side="left"
            pageNumber={17}
          />
        ),
      },
      {
        id: 'sheet-9-cap14-cap15',
        front: (
          <StoryChapterBookPage
            chapter={albumData.storyChapters[13]}
            side="right"
            pageNumber={18}
          />
        ),
        back: (
          <StoryChapterBookPage
            chapter={albumData.storyChapters[14]}
            side="left"
            pageNumber={19}
          />
        ),
      },
      {
        id: 'sheet-10-sky-polaroid1',
        front: (
          <ConstellationBookPage
            side="right"
            pageNumber={20}
            onShootingStar={() => setShootingSignal((n) => n + 1)}
          />
        ),
        back: (
          <PolaroidsBookPage
            items={albumData.polaroids.slice(0, 6)}
            side="left"
            pageNumber={21}
            title="Nossas Polaroides"
            subtitle="Toque nas fotos para ler o verso"
          />
        ),
      },
      {
        id: 'sheet-11-polaroid2-3',
        front: (
          <PolaroidsBookPage
            items={albumData.polaroids.slice(6, 12)}
            side="right"
            pageNumber={22}
            title="Mais Lembranças"
            subtitle="Cada clique guarda uma história"
          />
        ),
        back: (
          <PolaroidsBookPage
            items={albumData.polaroids.slice(12, 18)}
            side="left"
            pageNumber={23}
            title="Momentos Espontâneos"
            subtitle="Toque para virar a foto"
          />
        ),
      },
      {
        id: 'sheet-12-polaroid4-letter',
        front: (
          <PolaroidsBookPage
            items={albumData.polaroids.slice(18, 24)}
            side="right"
            pageNumber={24}
            title="Rumo aos 2 Anos"
            subtitle="Nossas memórias favoritas"
          />
        ),
        back: <WaxLetterBookPage side="left" pageNumber={25} />,
      },
      {
        id: 'sheet-13-openwhen-reasons',
        front: <OpenWhenBookPage side="right" pageNumber={26} />,
        back: <ReasonsBookPage side="left" pageNumber={27} />,
      },
      {
        id: 'sheet-14-surprises-closing',
        front: <SurprisesBookPage side="right" pageNumber={28} />,
        back: <ClosingBookPage side="left" pageNumber={29} />,
      },
      {
        id: 'sheet-15-future-backcover',
        front: <BlankFutureBookPage side="right" pageNumber={30} />,
        back: <BackCoverPage />,
      },
    ],
    [currentSheet, handleCoverClick, handleUntieAndOpen, phase, riffleToSheet, showRibbon]
  );

  // Keyboard navigation & zoom shortcuts when book is open
  useEffect(() => {
    if (phase !== 'open') return;
    const onKey = (e: KeyboardEvent) => {
      if (document.querySelector('[data-modal-open="true"]')) return;
      if (e.key === 'ArrowRight') {
        if (isMobile) {
          if (mobilePage < sheets.length * 2 - 1) handleChangeMobilePage(mobilePage + 1);
        } else if (currentSheet < sheets.length) {
          handleChangeSheet(currentSheet + 1);
        }
      } else if (e.key === 'ArrowLeft') {
        if (isMobile) {
          if (mobilePage > 0) handleChangeMobilePage(mobilePage - 1);
        } else if (currentSheet > 0) {
          handleChangeSheet(currentSheet - 1);
        }
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        handleZoomIn();
      } else if (e.key === '-') {
        e.preventDefault();
        handleZoomOut();
      } else if (e.key === '0' || e.key === 'Escape') {
        if (zoom > 1) {
          e.preventDefault();
          handleResetZoom();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [
    currentSheet,
    handleChangeMobilePage,
    handleChangeSheet,
    handleResetZoom,
    handleZoomIn,
    handleZoomOut,
    isMobile,
    mobilePage,
    phase,
    sheets.length,
    zoom,
  ]);

  // Pinch / Ctrl+Wheel zoom and wheel panning when zoomed in
  useEffect(() => {
    if (phase !== 'open') return;
    const onWheel = (e: WheelEvent) => {
      if (document.querySelector('[data-modal-open="true"]')) return;
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.15 : -0.15;
        applyZoom(zoom + delta);
      } else if (zoom > 1) {
        if ((e.target as HTMLElement | null)?.closest('[data-scrollable="true"]')) return;
        setPan((prev) => clampPan(prev.x - e.deltaX * 0.8, prev.y - e.deltaY * 0.8, zoom));
      }
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, [applyZoom, clampPan, phase, zoom]);

  const handlePanPointerDown = (e: PointerEvent<HTMLElement>) => {
    if (phase !== 'open' || zoom <= 1 || e.button !== 0) return;
    // Allow canvas interactions (like the scratch card) without dragging the page
    if (e.target instanceof HTMLElement && e.target.tagName === 'CANVAS') return;

    dragPanRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      origPanX: pan.x,
      origPanY: pan.y,
    };
  };

  const handlePanPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (!dragPanRef.current.active) return;
    const dx = e.clientX - dragPanRef.current.startX;
    const dy = e.clientY - dragPanRef.current.startY;
    if (!dragPanRef.current.moved && Math.hypot(dx, dy) > 6) {
      dragPanRef.current.moved = true;
      setIsDraggingPan(true);
    }
    if (dragPanRef.current.moved) {
      setPan(clampPan(dragPanRef.current.origPanX + dx, dragPanRef.current.origPanY + dy, zoom));
    }
  };

  const handlePanPointerEnd = () => {
    if (!dragPanRef.current.active) return;
    if (dragPanRef.current.moved) {
      suppressNextClickRef.current = true;
      window.setTimeout(() => {
        suppressNextClickRef.current = false;
      }, 60);
    }
    dragPanRef.current.active = false;
    dragPanRef.current.moved = false;
    setIsDraggingPan(false);
  };

  const isIntroVisible = phase === 'intro' || phase === 'untying';
  const isReadingChromeVisible = phase === 'open';
  const totalMobilePages = sheets.length * 2;
  const isFirst = isMobile ? mobilePage === 0 : currentSheet === 0;
  const isLast = isMobile ? mobilePage >= totalMobilePages - 1 : currentSheet === sheets.length;
  const activeNavLabel = isMobile
    ? MOBILE_PAGE_LABELS[mobilePage] ?? ''
    : SPREAD_LABELS[currentSheet] ?? '';

  const handleStepPrev = () => {
    if (isFirst) return;
    if (isMobile) {
      handleChangeMobilePage(mobilePage - 1);
    } else {
      handleChangeSheet(currentSheet - 1);
    }
  };

  const handleStepNext = () => {
    if (isLast) return;
    if (isMobile) {
      handleChangeMobilePage(mobilePage + 1);
    } else {
      handleChangeSheet(currentSheet + 1);
    }
  };

  // Mobile responsive scale (mobile keeps its crisp 2D card presentation)
  const mobileOpenFitScale = Math.min(1, (viewport.h - 115) / 530);
  const mobileIntroScale = Math.min(0.72, (viewport.h * 0.54) / 520);

  const mobileBookTransform =
    phase === 'intro'
      ? { scale: mobileIntroScale, y: introY }
      : phase === 'untying'
        ? { scale: mobileIntroScale * 1.04, y: introY - 8 }
        : { scale: mobileOpenFitScale, y: 0 };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="linen-table relative flex h-dvh w-screen flex-col justify-between overflow-hidden px-4 py-3 text-[#F5EFE6] sm:px-8 sm:py-4"
    >
      {/* Subtle Starfield & Shooting Stars Canvas during reading stage */}
      <StarfieldCanvas shootingSignal={shootingSignal} visible={!isIntroVisible} />

      {/* Continuously Dissolving Enchanted Ballroom Layer (NO cut to black!) */}
      <BallroomBackdrop
        active={isIntroVisible}
        parallaxX={parallaxX}
        parallaxY={parallaxY}
        mousePos={mousePos}
        burst={burst}
        onTriggerBurst={triggerBurst}
      />

      {/* Intro Sound Control (visible on opening screen before flipping the book) */}
      <motion.div
        initial={false}
        animate={
          isIntroVisible
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: -12 }
        }
        transition={{ duration: 0.45 }}
        className={`fixed right-4 top-3 z-40 sm:right-6 sm:top-4 ${
          isIntroVisible ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <SoundControl
          isPlaying={audio.isPlaying}
          hasTrack={audio.hasTrack}
          songTitle={
            audio.activeTrack === 'reading'
              ? albumData.couple.readingMusic.title
              : albumData.couple.music.title
          }
          onToggle={audio.toggle}
        />
      </motion.div>

      {/* Intro Poetic Headline (drifts up and fades out smoothly as book rises) */}
      <motion.div
        initial={false}
        animate={
          isIntroVisible
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: -36 }
        }
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed inset-x-0 top-3 z-30 flex flex-col items-center px-4 text-center sm:top-4"
      >
        <p className="text-[10px] uppercase tracking-[0.32em] text-[#E8C67D] drop-shadow sm:text-[11px]">
          Para {albumData.couple.receiverName}
        </p>

        <h1
          style={{ fontSize: 'clamp(20px, min(3.7vh, 3.2vw), 33px)' }}
          className="mt-0.5 font-serif font-semibold leading-[1.12] text-[#FAF5EC] drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)]"
        >
          <span className="block italic">{albumData.couple.introHeadlinePart1}</span>
          <span className="block italic text-[#E8C67D]">
            {albumData.couple.introHeadlinePart2}
          </span>
        </h1>

        <div className="mt-1 flex items-center justify-center gap-3 text-[#E8C67D]/85">
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#E8C67D]/80" />
          <Heart className="h-2.5 w-2.5 fill-[#E8C67D]" />
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#E8C67D]/80" />
        </div>
      </motion.div>

      {/* Reading Top Header (fades in once book opens) */}
      <motion.header
        initial={false}
        animate={
          isReadingChromeVisible
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: -12 }
        }
        transition={{ duration: 0.55 }}
        className={`relative z-30 mx-auto flex w-full max-w-5xl items-center justify-between ${
          isReadingChromeVisible ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        {/* Zoom controls for closer inspection of pages */}
        <div className="inline-flex items-center gap-0.5 rounded-full border border-[#E8C67D]/30 bg-[#11162B]/80 px-1.5 py-1 text-xs text-[#FAF5EC] backdrop-blur-md">
          <button
            type="button"
            onClick={handleZoomOut}
            disabled={zoom <= 1}
            aria-label="Afastar página"
            title="Afastar (-)"
            className="rounded-full p-1 text-[#D8D1C7] transition hover:bg-white/10 hover:text-[#E8C67D] disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => (zoom > 1 ? handleResetZoom() : handleZoomIn())}
            title={zoom > 1 ? 'Voltar ao tamanho normal (Esc)' : 'Aproximar página (+)'}
            className="min-w-[42px] rounded-full px-1.5 py-0.5 text-center text-[11px] font-medium tabular-nums text-[#E8C67D] transition hover:bg-white/10"
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            type="button"
            onClick={handleZoomIn}
            disabled={zoom >= ZOOM_STEPS[ZOOM_STEPS.length - 1]}
            aria-label="Aproximar página"
            title="Aproximar (+)"
            className="rounded-full p-1 text-[#D8D1C7] transition hover:bg-white/10 hover:text-[#E8C67D] disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
        </div>

        <p className="text-center text-xs tracking-wide text-[#FAF5EC]/85 sm:text-sm">
          <span className="font-semibold">
            {albumData.couple.giverName} &amp; {albumData.couple.receiverName}
          </span>
          <span className="mx-2 text-[#E8C67D]/50">—</span>
          <span className="text-[#B8B0A6]">para {albumData.couple.receiverName}</span>
        </p>
        <button
          type="button"
          onClick={handleReturnToIntro}
          className="inline-flex w-20 items-center justify-end gap-1 text-xs text-[#B8B0A6] transition hover:text-[#E8C67D]"
        >
          <Sparkles className="h-3 w-3" />
          <span>Início</span>
        </button>
      </motion.header>

      {/* SINGLE CONTINUOUSLY MOUNTED 3D BOOK */}
      <motion.main
        initial={false}
        animate={
          isMobile
            ? phase === 'open' && zoom > 1
              ? {
                  scale: mobileOpenFitScale * zoom,
                  x: pan.x,
                  y: pan.y,
                }
              : mobileBookTransform
            : phase === 'open'
              ? {
                  scale: zoom,
                  x: pan.x,
                  y: pan.y,
                }
              : undefined
        }
        transition={
          isDraggingPan
            ? { duration: 0 }
            : phase === 'open'
              ? { type: 'spring', stiffness: 260, damping: 28 }
              : isMobile
                ? {
                    duration: phase === 'rising' ? 1.15 : 0.7,
                    ease: [0.22, 1, 0.36, 1],
                  }
                : undefined
        }
        style={
          isMobile || phase === 'open'
            ? undefined
            : { scale: scaleMV, y: yMV }
        }
        onPointerDown={handlePanPointerDown}
        onPointerMove={handlePanPointerMove}
        onPointerUp={handlePanPointerEnd}
        onPointerCancel={handlePanPointerEnd}
        onClickCapture={(e) => {
          if (suppressNextClickRef.current) {
            e.stopPropagation();
            e.preventDefault();
          }
        }}
        className={`relative z-20 flex min-h-0 flex-1 items-center justify-center ${
          phase === 'open' && zoom > 1
            ? isDraggingPan
              ? 'cursor-grabbing select-none'
              : 'cursor-grab'
            : ''
        }`}
      >
        <Book3D
          sheets={sheets}
          currentSheet={currentSheet}
          mobilePage={mobilePage}
          phase={phase}
          introDims={introDims}
          openDims={openDims}
          onChangeSheet={handleChangeSheet}
          onChangeMobilePage={handleChangeMobilePage}
        />
      </motion.main>

      {/* Floating hint pill while zoomed in */}
      {phase === 'open' && zoom > 1 && (
        <div className="pointer-events-auto fixed bottom-16 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#E8C67D]/35 bg-[#11162B]/90 px-3 py-1 text-[11px] text-[#E2D8EB] shadow-lg backdrop-blur-md">
          <span className="hidden sm:inline">Arraste para mover ·</span>
          <button
            type="button"
            onClick={handleResetZoom}
            className="inline-flex items-center gap-1 font-medium text-[#E8C67D] hover:underline"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Voltar para 100%</span>
          </button>
        </div>
      )}

      {/* Intro Bottom Subtle Caption on Marble Table Front */}
      <motion.div
        initial={false}
        animate={
          isIntroVisible
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 18 }
        }
        transition={{ duration: 0.55 }}
        className="pointer-events-none fixed inset-x-0 bottom-2.5 z-30 flex justify-center text-center sm:bottom-3.5"
      >
        <p className="font-serif text-sm italic tracking-wide text-[#F5EFE6]/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] sm:text-base lg:text-[17px]">
          30 páginas · {albumData.polaroids.length} polaroides · 2 anos de história
        </p>
      </motion.div>

      {/* Reading Bottom Navigation Bar (fades in once book opens) */}
      <motion.footer
        initial={false}
        animate={
          isReadingChromeVisible
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 16 }
        }
        transition={{ duration: 0.55 }}
        className={`relative z-30 mx-auto flex w-full max-w-5xl items-center justify-between gap-4 ${
          isReadingChromeVisible ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={() => riffleToSheet(1, 2)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D8D1C7] transition hover:text-[#E8C67D]"
        >
          <BookMarked className="h-3.5 w-3.5 text-[#E8C67D]" />
          <span>Sumário</span>
        </button>

        <div className="flex flex-col items-center gap-1.5">
          <div className="flex items-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={handleStepPrev}
              disabled={isFirst}
              aria-label="Página anterior"
              className="p-1 text-[#D8D1C7] transition hover:text-[#E8C67D] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <span className="min-w-[140px] text-center font-serif text-xs italic text-[#FAF5EC]/90 sm:text-sm">
              {activeNavLabel}
            </span>

            <button
              type="button"
              onClick={handleStepNext}
              disabled={isLast}
              aria-label="Próxima página"
              className="p-1 text-[#D8D1C7] transition hover:text-[#E8C67D] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {isMobile ? (
            <div className="flex items-center gap-2">
              <div className="h-1 w-32 overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-[#E8C67D] transition-all duration-300"
                  style={{
                    width: `${(mobilePage / Math.max(1, totalMobilePages - 1)) * 100}%`,
                  }}
                />
              </div>
              <span className="text-[10px] tabular-nums text-[#B8B0A6]">
                {mobilePage}/{totalMobilePages - 1}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              {SPREAD_LABELS.map((label, idx) => {
                const active = idx === currentSheet;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => riffleToSheet(idx)}
                    aria-label={label}
                    title={label}
                    className={`w-[2px] rounded-full transition-all ${
                      active
                        ? 'h-3.5 bg-[#E8C67D]'
                        : 'h-2 bg-white/25 hover:bg-[#E8C67D]/60'
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>

        <SoundControl
          isPlaying={audio.isPlaying}
          hasTrack={audio.hasTrack}
          songTitle={
            audio.activeTrack === 'reading'
              ? albumData.couple.readingMusic.title
              : albumData.couple.music.title
          }
          onToggle={audio.toggle}
        />
      </motion.footer>
    </div>
  );
}

export default App;
