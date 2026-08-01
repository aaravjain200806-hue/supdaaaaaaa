'use client';

import { useEffect, useState } from 'react';

/*
 * WhiteHoleIntro — Full-screen page-load white hole portal animation.
 *
 * Z-INDEX: Highest layer during intro (z-[60]), above everything including cursor.
 * After animation completes (~2s), element gets pointer-events: none and opacity: 0.
 *
 * ACCESSIBILITY: Fully skips (no flash, no animation) under prefers-reduced-motion.
 * This is treated as a photosensitivity requirement, not just a motion preference.
 */

export default function WhiteHoleIntro() {
  const [phase, setPhase] = useState('active'); // 'active' | 'fading' | 'done'

  useEffect(() => {
    // Check for reduced motion BEFORE any rendering
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setPhase('done');
      return;
    }

    // Phase 1: White hole portal expands (0 → 1.5s)
    // Phase 2: Fade out (1.5s → 2.2s)
    // Phase 3: Completely gone
    const fadeTimer = setTimeout(() => setPhase('fading'), 1500);
    const doneTimer = setTimeout(() => setPhase('done'), 2200);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  // Don't render anything after done
  if (phase === 'done') return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center"
      style={{
        zIndex: 60,
        backgroundColor: '#020617',
        opacity: phase === 'fading' ? 0 : 1,
        transition: phase === 'fading' ? 'opacity 0.7s ease-out' : 'none',
        pointerEvents: phase === 'fading' ? 'none' : 'auto',
      }}
      aria-hidden="true"
    >
      {/* Expanding White Hole Core */}
      <div
        className="absolute rounded-full white-hole-core"
        style={{
          width: '20px',
          height: '20px',
          background: 'radial-gradient(circle, #ffffff 0%, #fef3c7 30%, #fbbf24 60%, transparent 100%)',
          animation: 'whiteHoleExpand 1.5s ease-out forwards',
          boxShadow: '0 0 80px 40px rgba(255, 255, 255, 0.6), 0 0 200px 80px rgba(251, 191, 36, 0.3)',
        }}
      />

      {/* Radial Light Ray Beams */}
      <div
        className="absolute"
        style={{
          animation: 'whiteHoleRaysSpin 2s linear forwards',
        }}
      >
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (i / 16) * 360;
          return (
            <div
              key={i}
              className="absolute"
              style={{
                width: '3px',
                height: '0px',
                left: '50%',
                top: '50%',
                marginLeft: '-1.5px',
                background: `linear-gradient(to top, rgba(255,255,255,0.8), rgba(251,191,36,0.3), transparent)`,
                transform: `rotate(${angle}deg) translateY(-20px)`,
                transformOrigin: '50% 100%',
                animation: `whiteHoleRayGrow 1.2s ${0.1 + i * 0.03}s ease-out forwards`,
              }}
            />
          );
        })}
      </div>

      {/* Expanding Ring Wave */}
      <div
        className="absolute rounded-full"
        style={{
          width: '40px',
          height: '40px',
          border: '2px solid rgba(255, 255, 255, 0.6)',
          animation: 'whiteHoleRingExpand 1.5s ease-out forwards',
          boxShadow: '0 0 20px 5px rgba(56, 189, 248, 0.3)',
        }}
      />

      {/* Second ring wave (delayed) */}
      <div
        className="absolute rounded-full"
        style={{
          width: '40px',
          height: '40px',
          border: '1px solid rgba(56, 189, 248, 0.4)',
          animation: 'whiteHoleRingExpand 1.5s 0.3s ease-out forwards',
          opacity: 0,
        }}
      />
    </div>
  );
}
