import { useCallback, useEffect, useRef, useState } from 'react';
import { EnvelopeHero, type EnvelopePhase } from './components/EnvelopeHero';
import { InvitationSections } from './components/InvitationSections';
import { LoadingBufferScreen } from './components/LoadingBufferScreen';
import { MusicControl } from './components/MusicControl';
import { ParticlesLayer } from './components/ParticlesLayer';
import { IMAGES } from './data/weddingData';
import { devotionalAudio, type AudioStatus } from './utils/devotionalAudio';

function preloadImage(src: string, timeoutMs = 1800): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      resolve();
    };
    const timer = setTimeout(finish, timeoutMs);
    img.onload = finish;
    img.onerror = finish;
    img.src = src;
  });
}

export default function App() {
  const [isReady, setIsReady] = useState(false);
  const [loadProgress, setLoadProgress] = useState(18);
  const [envelopePhase, setEnvelopePhase] = useState<EnvelopePhase>('closed');
  const [isOpened, setIsOpened] = useState(false);
  const [isContentVisible, setIsContentVisible] = useState(false);
  const [audioStatus, setAudioStatus] = useState<AudioStatus>({
    isPlaying: false,
    isBuffering: true,
    awaitingGesture: false,
  });

  const ganpatiRef = useRef<HTMLElement | null>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearScheduledTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    const unsubscribe = devotionalAudio.subscribeStatus(setAudioStatus);
    let cancelled = false;

    async function bootstrapAssetsAndAudio() {
      const progressTick = setInterval(() => {
        setLoadProgress((prev) => (prev < 86 ? prev + 12 : prev));
      }, 220);

      const fontsReady =
        typeof document !== 'undefined' && document.fonts?.ready
          ? Promise.race([
              document.fonts.ready,
              new Promise<void>((resolve) => setTimeout(resolve, 1400)),
            ])
          : Promise.resolve();

      const criticalImages = Promise.all([
        preloadImage(IMAGES.ganpati),
        preloadImage(IMAGES.shreenathji),
        preloadImage(IMAGES.coupleMandap),
        preloadImage(IMAGES.marriageStart),
      ]);

      const audioBuffer = devotionalAudio.preload(2200);
      const minDisplayDelay = new Promise<void>((resolve) => setTimeout(resolve, 420));

      await Promise.all([fontsReady, criticalImages, audioBuffer, minDisplayDelay]);

      clearInterval(progressTick);
      if (cancelled) return;

      setLoadProgress(100);
      setTimeout(() => {
        if (cancelled) return;
        setIsReady(true);
        // Attempt default music playback right when the invitation loads
        devotionalAudio.autoStartOnOpen();
      }, 140);
    }

    void bootstrapAssetsAndAudio();

    return () => {
      cancelled = true;
      unsubscribe();
      clearScheduledTimers();
    };
  }, [clearScheduledTimers]);

  const scrollToGanpati = useCallback(() => {
    requestAnimationFrame(() => {
      ganpatiRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, []);

  const runEnvelopeSequence = useCallback(() => {
    clearScheduledTimers();
    setIsOpened(true);
    setEnvelopePhase('flap');
    devotionalAudio.start();

    const t1 = setTimeout(() => {
      setEnvelopePhase('letter');
    }, 380);

    const t2 = setTimeout(() => {
      setEnvelopePhase('expanded');
    }, 980);

    const t3 = setTimeout(() => {
      setIsContentVisible(true);
      setTimeout(scrollToGanpati, 60);
    }, 1680);

    timersRef.current = [t1, t2, t3];
  }, [clearScheduledTimers, scrollToGanpati]);

  const handleOpenInvitation = useCallback(() => {
    if (!isOpened) {
      runEnvelopeSequence();
    } else {
      setIsContentVisible(true);
      scrollToGanpati();
    }
  }, [isOpened, runEnvelopeSequence, scrollToGanpati]);

  const handleReplayEnvelope = useCallback(() => {
    clearScheduledTimers();
    setEnvelopePhase('closed');
    setIsOpened(false);
    const t = setTimeout(() => {
      runEnvelopeSequence();
    }, 180);
    timersRef.current = [t];
  }, [clearScheduledTimers, runEnvelopeSequence]);

  const handleToggleMusic = useCallback(() => {
    devotionalAudio.toggle();
  }, []);

  return (
    <>
      {!isReady ? <LoadingBufferScreen progress={loadProgress} /> : null}
      <ParticlesLayer />
      <MusicControl
        isPlaying={audioStatus.isPlaying}
        isBuffering={audioStatus.isBuffering}
        awaitingGesture={audioStatus.awaitingGesture}
        onToggle={handleToggleMusic}
      />

      <div
        className={`min-h-screen w-full bg-surface-container-low flex justify-center transition-opacity duration-500 ${
          isReady ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <main className="w-full max-w-md bg-surface min-h-screen shadow-xl border-x border-royal-gold/40 relative overflow-hidden">
          {/* Decorative Top Royal Border */}
          <div className="h-2 w-full bg-primary border-b-2 border-royal-gold" aria-hidden="true" />

          <EnvelopeHero
            phase={envelopePhase}
            isOpened={isOpened}
            onOpen={handleOpenInvitation}
            onReplay={handleReplayEnvelope}
          />

          <InvitationSections isVisible={isContentVisible} ganpatiRef={ganpatiRef} />

          {/* Decorative Bottom Royal Border */}
          <div className="h-2 w-full bg-primary border-t-2 border-royal-gold" aria-hidden="true" />
        </main>
      </div>
    </>
  );
}
