'use client';

import { useEffect, useRef, useState } from 'react';

/*
 * SectionTransition — Black Hole / White Hole scroll-driven transition portal.
 *
 * Z-INDEX: Sits ABOVE page content but BELOW the cursor.
 * Starfield → Three.js → Page content (z-10) → This overlay (z-40) → Cursor (z-50)
 *
 * This component is placed between two sections. As the user scrolls through it,
 * a transition portal animates:
 *   1. Content above appears to compress toward a black hole (dark core + accretion disk)
 *   2. Brief portal moment
 *   3. Content below expands from a white hole (bright flash + expanding ring)
 *
 * Scroll progress is driven by a single rAF-throttled listener reading
 * getBoundingClientRect(). will-change is applied only while active.
 *
 * Props:
 *   variant: 'blackhole' | 'whitehole' | 'both' (default: 'both')
 */

export default function SectionTransition({ variant = 'both' }) {
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(0); // 0 = not visible, 0.5 = center, 1 = passed
  const [isActive, setIsActive] = useState(false);
  const rafRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return; // Skip all transition logic

    const container = containerRef.current;
    if (!container) return;

    // IntersectionObserver to activate rAF tracking only when near viewport
    let observerActive = false;

    const updateProgress = () => {
      if (!observerActive) return;

      const rect = container.getBoundingClientRect();
      const viewH = window.innerHeight;

      // Calculate progress: 0 when top enters bottom, 1 when bottom leaves top
      const totalTravel = viewH + rect.height;
      const traveled = viewH - rect.top;
      const p = Math.max(0, Math.min(1, traveled / totalTravel));

      setProgress(p);
      setIsActive(p > 0.01 && p < 0.99);

      rafRef.current = requestAnimationFrame(updateProgress);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observerActive = true;
            rafRef.current = requestAnimationFrame(updateProgress);
          } else {
            observerActive = false;
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
            setIsActive(false);
          }
        }
      },
      { rootMargin: '100px 0px', threshold: 0 }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Compute visual properties from progress
  const blackHolePhase = Math.max(0, Math.min(1, progress * 2)); // 0→0.5 maps to 0→1
  const whiteHolePhase = Math.max(0, Math.min(1, (progress - 0.5) * 2)); // 0.5→1 maps to 0→1

  // Black hole core scale: grows then shrinks
  const coreScale = blackHolePhase < 1
    ? 0.2 + blackHolePhase * 0.8
    : 1 - whiteHolePhase * 0.8;

  // Accretion disk rotation
  const diskRotation = progress * 720;

  // White hole brightness
  const whiteBrightness = whiteHolePhase;

  // Overall container opacity (fade in/out at edges)
  const edgeFade = progress < 0.1
    ? progress / 0.1
    : progress > 0.9
      ? (1 - progress) / 0.1
      : 1;

  const showBlackHole = variant === 'both' || variant === 'blackhole';
  const showWhiteHole = variant === 'both' || variant === 'whitehole';

  return (
    <div
      ref={containerRef}
      className="relative z-40 pointer-events-none select-none"
      style={{ height: '30vh', overflow: 'hidden' }}
      aria-hidden="true"
    >
      {/* Transition Portal Visual */}
      <div
        className="sticky top-0 w-full flex items-center justify-center"
        style={{
          height: '100vh',
          opacity: edgeFade,
          willChange: isActive ? 'transform, opacity' : 'auto',
        }}
      >
        {/* Black Hole Core */}
        {showBlackHole && blackHolePhase > 0 && whiteHolePhase < 0.5 && (
          <div
            className="absolute rounded-full"
            style={{
              width: `${60 + coreScale * 120}px`,
              height: `${60 + coreScale * 120}px`,
              background: `radial-gradient(circle, #000000 30%, rgba(0,0,0,0.8) 50%, rgba(124,58,237,0.15) 70%, transparent 100%)`,
              boxShadow: `0 0 ${40 + blackHolePhase * 60}px ${10 + blackHolePhase * 20}px rgba(124, 58, 237, 0.3),
                          0 0 ${80 + blackHolePhase * 40}px ${20 + blackHolePhase * 10}px rgba(0, 0, 0, 0.6)`,
              transform: `scale(${coreScale})`,
              transition: 'none',
            }}
          />
        )}

        {/* Accretion Disk Ring */}
        {showBlackHole && blackHolePhase > 0.1 && whiteHolePhase < 0.7 && (
          <div
            className="absolute rounded-full"
            style={{
              width: `${200 + blackHolePhase * 100}px`,
              height: `${200 + blackHolePhase * 100}px`,
              background: `conic-gradient(
                from ${diskRotation}deg,
                rgba(249, 115, 22, 0.4),
                rgba(124, 58, 237, 0.3),
                rgba(56, 189, 248, 0.2),
                rgba(251, 191, 36, 0.4),
                rgba(249, 115, 22, 0.3),
                rgba(124, 58, 237, 0.2),
                rgba(249, 115, 22, 0.4)
              )`,
              borderRadius: '50%',
              transform: `scale(${0.5 + blackHolePhase * 0.5}) perspective(400px) rotateX(65deg)`,
              opacity: Math.min(1, blackHolePhase * 2) * (1 - whiteHolePhase),
              filter: `blur(${2 + blackHolePhase * 3}px)`,
              boxShadow: `0 0 30px 10px rgba(249, 115, 22, 0.15)`,
            }}
          />
        )}

        {/* Spiral Particle Dots (CSS-only, inward-spiraling) */}
        {showBlackHole && blackHolePhase > 0.2 && whiteHolePhase < 0.3 && (
          <>
            {Array.from({ length: 8 }).map((_, i) => {
              const angle = (i / 8) * 360 + diskRotation * 0.5;
              const dist = 80 + (1 - blackHolePhase) * 60;
              const rad = (angle * Math.PI) / 180;
              return (
                <div
                  key={i}
                  className="absolute w-1.5 h-1.5 rounded-full"
                  style={{
                    backgroundColor: i % 2 === 0 ? '#38bdf8' : '#fbbf24',
                    transform: `translate(${Math.cos(rad) * dist}px, ${Math.sin(rad) * dist * 0.4}px)`,
                    opacity: 0.5 + blackHolePhase * 0.3,
                    boxShadow: `0 0 6px ${i % 2 === 0 ? '#38bdf8' : '#fbbf24'}`,
                  }}
                />
              );
            })}
          </>
        )}

        {/* White Hole Expansion */}
        {showWhiteHole && whiteHolePhase > 0 && (
          <div
            className="absolute rounded-full"
            style={{
              width: `${20 + whiteHolePhase * 300}px`,
              height: `${20 + whiteHolePhase * 300}px`,
              background: `radial-gradient(circle,
                rgba(255, 255, 255, ${0.9 - whiteHolePhase * 0.7}) 0%,
                rgba(251, 191, 36, ${0.4 - whiteHolePhase * 0.3}) 30%,
                rgba(56, 189, 248, ${0.15 - whiteHolePhase * 0.1}) 60%,
                transparent 100%
              )`,
              boxShadow: `0 0 ${60 + whiteHolePhase * 100}px ${20 + whiteHolePhase * 40}px rgba(255, 255, 255, ${0.3 - whiteHolePhase * 0.2})`,
              transform: `scale(${whiteHolePhase})`,
              opacity: whiteBrightness * (1 - whiteHolePhase * 0.5),
            }}
          />
        )}

        {/* Light Ray Beams (white hole only) */}
        {showWhiteHole && whiteHolePhase > 0.2 && whiteHolePhase < 0.9 && (
          <>
            {Array.from({ length: 12 }).map((_, i) => {
              const angle = (i / 12) * 360;
              return (
                <div
                  key={`ray-${i}`}
                  className="absolute"
                  style={{
                    width: '2px',
                    height: `${30 + whiteHolePhase * 80}px`,
                    background: `linear-gradient(to top, rgba(255,255,255,${0.4 * (1 - whiteHolePhase)}), transparent)`,
                    transform: `rotate(${angle}deg) translateY(-${40 + whiteHolePhase * 50}px)`,
                    transformOrigin: 'bottom center',
                    opacity: (1 - whiteHolePhase) * 0.6,
                  }}
                />
              );
            })}
          </>
        )}
      </div>
    </div>
  );
}
