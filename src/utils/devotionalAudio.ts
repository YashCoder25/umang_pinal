// Gujarati Wedding Music Player using the optimized uploaded wedding song (.mp3) with .wav fallback

const WEDDING_SONG_MP3 = '/assets/aistudio/wedding_song.mp3';
const WEDDING_SONG_WAV = '/assets/aistudio/vidssave_RBOifxFS_c1ee013b.wav';

export interface AudioStatus {
  isPlaying: boolean;
  isBuffering: boolean;
  awaitingGesture: boolean;
}

class WeddingAudioEngine {
  private audio: HTMLAudioElement | null = null;
  private status: AudioStatus = {
    isPlaying: false,
    isBuffering: false,
    awaitingGesture: false,
  };
  private userMuted = false;
  private gestureHookAttached = false;
  private listeners: Set<(playing: boolean) => void> = new Set();
  private statusListeners: Set<(status: AudioStatus) => void> = new Set();

  subscribe(listener: (playing: boolean) => void): () => void {
    this.listeners.add(listener);
    listener(this.status.isPlaying);
    return () => {
      this.listeners.delete(listener);
    };
  }

  subscribeStatus(listener: (status: AudioStatus) => void): () => void {
    this.statusListeners.add(listener);
    listener({ ...this.status });
    return () => {
      this.statusListeners.delete(listener);
    };
  }

  private setStatus(partial: Partial<AudioStatus>) {
    this.status = { ...this.status, ...partial };
    this.listeners.forEach((fn) => fn(this.status.isPlaying));
    const snapshot = { ...this.status };
    this.statusListeners.forEach((fn) => fn(snapshot));
  }

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') {
      return null;
    }
    if (!this.audio) {
      const audio = new Audio();
      audio.src = WEDDING_SONG_MP3;
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = 0.85;

      let triedFallback = false;

      audio.addEventListener('waiting', () => {
        if (this.status.isPlaying) {
          this.setStatus({ isBuffering: true });
        }
      });

      audio.addEventListener('canplay', () => {
        this.setStatus({ isBuffering: false });
      });

      audio.addEventListener('playing', () => {
        this.setStatus({
          isPlaying: true,
          isBuffering: false,
          awaitingGesture: false,
        });
      });

      audio.addEventListener('pause', () => {
        this.setStatus({
          isPlaying: false,
          isBuffering: false,
        });
      });

      audio.addEventListener('error', () => {
        if (!triedFallback) {
          triedFallback = true;
          audio.src = WEDDING_SONG_WAV;
          audio.load();
          return;
        }
        this.setStatus({
          isPlaying: false,
          isBuffering: false,
        });
      });

      this.audio = audio;
    }
    return this.audio;
  }

  preload(timeoutMs = 2400): Promise<void> {
    const audio = this.ensureAudio();
    if (!audio) return Promise.resolve();

    if (audio.readyState >= 3) {
      return Promise.resolve();
    }

    this.setStatus({ isBuffering: true });

    return new Promise((resolve) => {
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        audio.removeEventListener('canplay', done);
        audio.removeEventListener('canplaythrough', done);
        audio.removeEventListener('loadeddata', done);
        audio.removeEventListener('error', done);
        this.setStatus({ isBuffering: false });
        resolve();
      };

      const timer = setTimeout(done, timeoutMs);
      audio.addEventListener('canplay', done, { once: true });
      audio.addEventListener('canplaythrough', done, { once: true });
      audio.addEventListener('loadeddata', done, { once: true });
      audio.addEventListener('error', done, { once: true });

      try {
        audio.load();
      } catch {
        done();
      }
    });
  }

  private attachGestureUnlock() {
    if (this.gestureHookAttached || typeof window === 'undefined') return;
    this.gestureHookAttached = true;

    const unlock = () => {
      this.detachGestureUnlock();
      if (!this.userMuted && !this.status.isPlaying) {
        this.start();
      }
    };

    window.addEventListener('pointerdown', unlock, { capture: true, passive: true, once: true });
    window.addEventListener('touchstart', unlock, { capture: true, passive: true, once: true });
    window.addEventListener('keydown', unlock, { capture: true, passive: true, once: true });
    this._unlockHandler = unlock;
  }

  private _unlockHandler: (() => void) | null = null;

  private detachGestureUnlock() {
    if (!this.gestureHookAttached || !this._unlockHandler || typeof window === 'undefined') return;
    window.removeEventListener('pointerdown', this._unlockHandler, { capture: true });
    window.removeEventListener('touchstart', this._unlockHandler, { capture: true });
    window.removeEventListener('keydown', this._unlockHandler, { capture: true });
    this.gestureHookAttached = false;
    this._unlockHandler = null;
  }

  autoStartOnOpen() {
    if (this.userMuted || this.status.isPlaying) return;
    const audio = this.ensureAudio();
    if (!audio) return;

    try {
      // Muted playback is allowed by browsers without a prior gesture.
      // The first user interaction unmutes it below.
      audio.muted = true;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            this.setStatus({
              isPlaying: true,
              isBuffering: false,
              awaitingGesture: false,
            });
            this.attachGestureUnlock();
          })
          .catch(() => {
            this.setStatus({
              isPlaying: false,
              isBuffering: false,
              awaitingGesture: true,
            });
            this.attachGestureUnlock();
          });
      }
    } catch {
      this.setStatus({ isPlaying: false, awaitingGesture: true });
      this.attachGestureUnlock();
    }
  }

  start(): boolean {
    this.userMuted = false;
    const audio = this.ensureAudio();
    if (!audio) return false;
    audio.muted = false;
    if (this.status.isPlaying && !audio.paused) return true;

    try {
      const playPromise = audio.play();
      this.setStatus({
        isPlaying: true,
        isBuffering: audio.readyState < 3,
        awaitingGesture: false,
      });

      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          this.setStatus({
            isPlaying: false,
            isBuffering: false,
            awaitingGesture: true,
          });
          this.attachGestureUnlock();
        });
      }
      return true;
    } catch {
      this.setStatus({ isPlaying: false, isBuffering: false });
      return false;
    }
  }

  stop() {
    this.userMuted = true;
    this.detachGestureUnlock();
    if (!this.audio) {
      this.setStatus({ isPlaying: false, isBuffering: false, awaitingGesture: false });
      return;
    }
    this.audio.pause();
    this.setStatus({ isPlaying: false, isBuffering: false, awaitingGesture: false });
  }

  toggle() {
    if (this.status.isPlaying) {
      this.stop();
    } else {
      this.start();
    }
  }
}

export const devotionalAudio = new WeddingAudioEngine();
