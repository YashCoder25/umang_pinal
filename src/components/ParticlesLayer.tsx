const PETALS = Array.from({ length: 10 }, (_, i) => ({
  id: `petal-${i}`,
  colorClass: i % 2 === 0 ? 'bg-blush-pink' : 'bg-peach',
  width: `${8 + (i % 4) * 2}px`,
  height: `${10 + (i % 3) * 2}px`,
  left: `${6 + i * 9.2}%`,
  duration: `${11 + (i % 5) * 2.5}s`,
  delay: `${i * 1.1}s`,
}));

const SPARKLES = Array.from({ length: 8 }, (_, j) => ({
  id: `sparkle-${j}`,
  left: `${10 + j * 11}%`,
  top: `${12 + (j % 4) * 22}%`,
  delay: `${j * 0.45}s`,
}));

export function ParticlesLayer() {
  return (
    <div
      id="particles-layer"
      className="fixed inset-0 pointer-events-none overflow-hidden z-30"
      aria-hidden="true"
    >
      {PETALS.map((petal) => (
        <span
          key={petal.id}
          className={`petal-particle absolute rounded-full ${petal.colorClass}`}
          style={{
            width: petal.width,
            height: petal.height,
            left: petal.left,
            top: '-20px',
            animationDuration: petal.duration,
            animationDelay: petal.delay,
          }}
        />
      ))}
      {SPARKLES.map((sparkle) => (
        <span
          key={sparkle.id}
          className="sparkle-dot absolute w-1.5 h-1.5 rounded-full bg-royal-gold"
          style={{
            left: sparkle.left,
            top: sparkle.top,
            animationDelay: sparkle.delay,
          }}
        />
      ))}
    </div>
  );
}
