import {useEffect, useState} from 'react';

export function AmbientEffects() {
  const [pos, setPos] = useState({x: -400, y: -400});
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (reduce || !fine) return;
    setEnabled(true);

    const onMove = (event: MouseEvent) => {
      setPos({x: event.clientX, y: event.clientY});
    };
    window.addEventListener('mousemove', onMove, {passive: true});
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div
        className="absolute w-[340px] h-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-75"
        style={{
          left: pos.x,
          top: pos.y,
          background:
            'radial-gradient(circle, rgba(99,102,241,0.12) 0%, rgba(59,130,246,0.05) 40%, transparent 70%)',
        }}
      />
    </div>
  );
}
