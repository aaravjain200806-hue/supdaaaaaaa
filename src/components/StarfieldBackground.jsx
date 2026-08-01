'use client';

import { useEffect, useRef, useCallback } from 'react';

/*
 * StarfieldBackground — 3-layer parallax starfield on a separate <canvas>
 * Sits behind everything (z-index implicit via DOM order + CSS).
 *
 * Z-INDEX: This is the FURTHEST-BACK layer in the stacking order.
 * Starfield canvas → Three.js SpaceCanvas → Page content → Transitions → Cursor
 *
 * Layers:
 *   Far  (layer 0): tiny dim stars, 0.02x scroll speed
 *   Mid  (layer 1): medium stars, occasional blue/violet, 0.05x scroll speed
 *   Near (layer 2): bright stars with twinkle, 0.1x scroll speed
 *
 * Uses a single scroll listener (throttled via rAF) shared conceptually with
 * SectionTransition. Scroll value is read from window.scrollY inside rAF.
 */

export default function StarfieldBackground() {
  const canvasRef = useRef(null);
  const starsRef = useRef(null); // Generated once on mount
  const animIdRef = useRef(null);
  const scrollYRef = useRef(0);
  const ticking = useRef(false);

  // Generate star data once
  const generateStars = useCallback((width, height) => {
    const isMobile = window.innerWidth < 768;
    const layers = [
      {
        count: isMobile ? 120 : 250,
        speed: 0.02,
        sizeRange: [0.5, 1.2],
        opacity: 0.2, // Deep background
        twinkle: false,
        colorPool: ['#ffffff', '#e0e8f0'],
      },
      {
        count: isMobile ? 80 : 160,
        speed: 0.05,
        sizeRange: [1, 2],
        opacity: 0.35, // Mid background
        twinkle: false,
        colorPool: ['#ffffff', '#e0e8f0', '#38bdf8', '#a78bfa', '#7c3aed'],
      },
      {
        count: isMobile ? 40 : 90,
        speed: 0.1,
        sizeRange: [1.5, 3],
        opacity: 0.55, // Near background
        twinkle: true,
        colorPool: ['#ffffff', '#38bdf8', '#fbbf24'],
      },
    ];

    const stars = [];
    for (const layer of layers) {
      for (let i = 0; i < layer.count; i++) {
        const x = Math.random() * width;
        const y = Math.random() * (height * 3); // Spread across 3x viewport height for scrolling
        const size =
          layer.sizeRange[0] +
          Math.random() * (layer.sizeRange[1] - layer.sizeRange[0]);
        const color =
          layer.colorPool[Math.floor(Math.random() * layer.colorPool.length)];

        stars.push({
          x,
          baseY: y,
          size,
          color,
          opacity: layer.opacity,
          speed: layer.speed,
          twinkle: layer.twinkle,
          twinkleOffset: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.5 + Math.random() * 2.0,
        });
      }
    }
    return stars;
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // Size canvas to full viewport
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      // Regenerate stars on resize for proper coverage
      starsRef.current = generateStars(canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize);

    // Throttled scroll via rAF
    const onScroll = () => {
      scrollYRef.current = window.scrollY || window.pageYOffset;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    let time = 0;

    const draw = () => {
      animIdRef.current = requestAnimationFrame(draw);
      time += 0.016;

      const stars = starsRef.current;
      if (!stars) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const scroll = scrollYRef.current;

      for (const star of stars) {
        // Parallax offset based on scroll
        const parallaxY = prefersReducedMotion
          ? star.baseY % canvas.height
          : (star.baseY - scroll * star.speed) % canvas.height;

        // Wrap stars that scroll off
        const drawY =
          parallaxY < 0 ? parallaxY + canvas.height : parallaxY;

        // Twinkle animation
        let alpha = star.opacity;
        if (star.twinkle && !prefersReducedMotion) {
          const twinkle =
            0.4 +
            0.6 *
              ((Math.sin(time * star.twinkleSpeed + star.twinkleOffset) + 1) /
                2);
          alpha *= twinkle;
        }

        ctx.beginPath();
        ctx.arc(star.x, drawY, star.size, 0, Math.PI * 2);
        ctx.fillStyle = star.color;
        ctx.globalAlpha = alpha;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      if (animIdRef.current) cancelAnimationFrame(animIdRef.current);
    };
  }, [generateStars]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: -1 }}
      aria-hidden="true"
    />
  );
}
