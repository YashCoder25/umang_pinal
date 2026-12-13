import { useCallback, useEffect, useRef, useState } from 'react';

export function ScratchToReveal() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const [isRevealed, setIsRevealed] = useState(false);

  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(260, Math.floor(rect.width));
    const height = Math.max(120, Math.floor(rect.height));

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.scale(dpr, dpr);

    // Metallic Gold Foil Texture
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#D9AE54');
    grad.addColorStop(0.35, '#F2D58A');
    grad.addColorStop(0.68, '#C49A45');
    grad.addColorStop(1, '#B38530');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle shimmer dots
    ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
    for (let x = 14; x < width; x += 26) {
      for (let y = 14; y < height; y += 26) {
        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Dashed Inner Frame
    ctx.strokeStyle = 'rgba(65, 45, 0, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([5, 4]);
    ctx.strokeRect(10, 10, width - 20, height - 20);
    ctx.setLineDash([]);

    // Prompt Text
    ctx.fillStyle = '#3D2200';
    ctx.font = '600 14px "Noto Sans Gujarati", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('શુભ તારીખ જોવા અહીં સ્ક્રેચ કરો ✨', width / 2, height / 2);
  }, []);

  useEffect(() => {
    initCanvas();
  }, [initCanvas]);

  const checkRevealProgress = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    const pixels = ctx.getImageData(0, 0, width, height).data;
    let cleared = 0;
    const step = 32; // sample pixels for fast check
    let total = 0;
    for (let i = 3; i < pixels.length; i += 4 * step) {
      total += 1;
      if (pixels[i] < 128) cleared += 1;
    }

    if (total > 0 && cleared / total > 0.42) {
      setIsRevealed(true);
    }
  }, [isRevealed]);

  const scratchAt = useCallback(
    (clientX: number, clientY: number) => {
      const canvas = canvasRef.current;
      if (!canvas || isRevealed) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    },
    [isRevealed]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    isDrawingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    checkRevealProgress();
  };

  return (
    <div className="w-full max-w-xs mx-auto flex flex-col items-center gap-gutter-sm">
      <p className="font-label text-label-sm text-secondary-container tracking-wide">
        શુભ મુહૂર્ત કાર્ડ (SAVE THE DATE)
      </p>

      <div className="relative w-full h-32 rounded-xl bg-champagne-cream border-2 border-royal-gold shadow-lg overflow-hidden flex flex-col items-center justify-center p-4 text-center">
        {/* Revealed Content Underneath */}
        <p className="font-label text-label-sm text-on-surface-variant">
          {isRevealed ? 'મંગલ મુહૂર્ત ખુલી ગયું ❤️' : 'શુભ લગ્ન તારીખ'}
        </p>
        <p className="font-display text-headline-md text-primary mt-0.5">
          ૨૪ જાન્યુઆરી ૨૦૨૭
        </p>
        <p className="font-body text-body-md text-on-surface-variant mt-0.5">
          સાંજે ૪:૩૦ થી ૫:૦૦ • ગોંડલ
        </p>

        {/* Gold Foil Scratch Overlay */}
        {!isRevealed ? (
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="absolute inset-0 w-full h-full touch-none cursor-grab active:cursor-grabbing"
          />
        ) : null}
      </div>

      {!isRevealed ? (
        <button
          type="button"
          onClick={() => setIsRevealed(true)}
          className="text-label-sm font-label text-secondary-container underline underline-offset-4 hover:text-white transition-colors cursor-pointer py-1 px-3"
        >
          સ્ક્રેચ કર્યા વગર સીધી તારીખ જુઓ
        </button>
      ) : null}
    </div>
  );
}
