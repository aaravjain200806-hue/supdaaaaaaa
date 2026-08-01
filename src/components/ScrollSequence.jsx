'use client';

import { useEffect, useRef, useState } from 'react';
import { useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

const TOTAL_FRAMES = 240;

export default function ScrollSequence() {
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const [loaded, setLoaded] = useState(0);

  // Framer motion scroll tracking
  const { scrollYProgress } = useScroll();
  
  // Map scroll progress (0 to 1) to frame index (0 to TOTAL_FRAMES - 1)
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, TOTAL_FRAMES - 1]);

  // Preload all images on mount
  useEffect(() => {
    let loadedCount = 0;
    const images = [];

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      // ezgif-frame-001.jpg format
      const paddedIndex = String(i).padStart(3, '0');
      img.src = `/fram/ezgif-frame-${paddedIndex}.jpg`;
      
      img.onload = () => {
        loadedCount++;
        setLoaded(Math.round((loadedCount / TOTAL_FRAMES) * 100));
        
        // Draw the first frame as soon as it loads to prevent empty flash
        if (i === 1) {
          drawFrame(0);
        }
      };
      
      images.push(img);
    }
    imagesRef.current = images;
  }, []);

  // Handle canvas drawing with object-fit: cover logic
  const drawFrame = (index) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const img = imagesRef.current[index];

    // Don't draw if image isn't loaded or doesn't have dimensions yet
    if (!img || img.width === 0 || img.height === 0) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.width;
    const ih = img.height;

    // Calculate scale to cover entire canvas (like object-fit: cover)
    const scale = Math.max(cw / iw, ch / ih);
    const w = iw * scale;
    const h = ih * scale;
    const x = (cw - w) / 2;
    const y = (ch - h) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, x, y, w, h);
  };

  // Redraw when scrolling
  useMotionValueEvent(frameIndex, 'change', (latest) => {
    requestAnimationFrame(() => {
      drawFrame(Math.round(latest));
    });
  });

  // Handle window resizing
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        // Set canvas to actual screen pixel dimensions for sharpness
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        
        // Redraw current frame
        drawFrame(Math.round(frameIndex.get()));
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Initial sizing

    return () => window.removeEventListener('resize', handleResize);
  }, [frameIndex]);

  return (
    <div className="fixed inset-0 z-[5] pointer-events-none">
      {/* Canvas layer: Dark, desaturated, cool filter applied for background void effect */}
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover opacity-100 filter brightness-[0.6] saturate-[0.45] contrast-[1.25] hue-rotate-[-10deg]"
      />
      
      {/* Vignette mask to blend edges and make foreground text readable */}
      <div 
        className="absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_0%,rgba(3,7,18,0.3)_70%,rgba(3,7,18,0.5)_100%)]" 
      />
      
      {/* Optional loading overlay (fades out when fully loaded) */}
      <div 
        className={`absolute inset-0 z-20 flex items-center justify-center bg-[#030712] transition-opacity duration-1000 ${
          loaded === 100 ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin mb-4" />
          <p className="text-cyan-400 font-mono text-sm">Loading Space Sequence {loaded}%</p>
        </div>
      </div>
    </div>
  );
}
