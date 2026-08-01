'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Camera, Upload, Download, Sparkles, RefreshCw } from 'lucide-react';


const FRAMES = [
  { id: 'neon', name: 'Neon Classic', theme: '#06b6d4', desc: 'Flagship cyber badge' },
  { id: 'violet', name: 'Violet Void', theme: '#8b5cf6', desc: 'Deep space explorer' },
  { id: 'cyan', name: 'Cyber Beam', theme: '#38bdf8', desc: "Hacker's choice" },
  { id: 'gold', name: 'Golden Orbit', theme: '#f59e0b', desc: 'Top tier commander' },
];

export default function PhotoBoothSection() {
  const canvasRef = useRef(null);
  const videoRef = useRef(null);
  const [activeFrame, setActiveFrame] = useState('neon');
  const [userImage, setUserImage] = useState(null);
  const [isCameraActive, setIsCameraActive] = useState(false);

  // Redraw canvas whenever userImage or activeFrame changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // Background Gradient based on active frame
    let bgGrad;
    if (activeFrame === 'violet') {
      bgGrad = ctx.createRadialGradient(250, 300, 0, 250, 300, 400);
      bgGrad.addColorStop(0, '#2d1f5c');
      bgGrad.addColorStop(1, '#050816');
    } else if (activeFrame === 'cyan') {
      bgGrad = ctx.createLinearGradient(0, 0, 500, 600);
      bgGrad.addColorStop(0, '#0a3a4a');
      bgGrad.addColorStop(1, '#001520');
    } else if (activeFrame === 'gold') {
      bgGrad = ctx.createRadialGradient(250, 250, 0, 250, 250, 400);
      bgGrad.addColorStop(0, '#3d2a08');
      bgGrad.addColorStop(1, '#050816');
    } else {
      // Neon
      bgGrad = ctx.createLinearGradient(0, 0, 500, 600);
      bgGrad.addColorStop(0, '#111733');
      bgGrad.addColorStop(1, '#050816');
    }

    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 500, 600);

    // Draw user image if available
    if (userImage) {
      const aspect = userImage.width / userImage.height;
      let drawW = 420;
      let drawH = drawW / aspect;
      if (drawH < 400) {
        drawH = 400;
        drawW = drawH * aspect;
      }
      const drawX = (500 - drawW) / 2;
      const drawY = (500 - drawH) / 2;
      ctx.drawImage(userImage, drawX, drawY, drawW, drawH);
    } else {
      // Placeholder text
      ctx.fillStyle = 'rgba(255,255,255,0.15)';
      ctx.fillRect(40, 60, 420, 400);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 16px "Inter", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Upload photo or start camera', 250, 260);
    }

    // Draw Badge Frame overlay
    const frameColor =
      FRAMES.find((f) => f.id === activeFrame)?.theme || '#06b6d4';

    ctx.strokeStyle = frameColor;
    ctx.lineWidth = 6;
    ctx.strokeRect(15, 15, 470, 570);

    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = 2;
    ctx.strokeRect(25, 25, 450, 550);

    // Badge Footer Text
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 24px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('CLASH OF CODERS', 250, 520);

    ctx.fillStyle = frameColor;
    ctx.font = '700 14px font-mono';
    ctx.fillText('VERSION 3.0 · JECRC FOUNDATION', 250, 545);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 11px font-mono';
    ctx.fillText('OFFICIAL MISSION BADGE', 250, 565);
  }, [userImage, activeFrame]);

  // Handle File Upload
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => setUserImage(img);
      img.src = event.target?.result;
    };
    reader.readAsDataURL(file);
  };

  // Handle Camera Start
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
        setIsCameraActive(true);
      }
    } catch (err) {
      alert('Camera access denied or unavailable.');
    }
  };

  // Capture Photo from Camera
  const capturePhoto = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = video.videoWidth || 640;
    tempCanvas.height = video.videoHeight || 480;
    const tctx = tempCanvas.getContext('2d');
    tctx.drawImage(video, 0, 0);

    const img = new Image();
    img.onload = () => {
      setUserImage(img);
      stopCamera();
    };
    img.src = tempCanvas.toDataURL('image/png');
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
  };

  // Download Badge PNG
  const downloadBadge = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `ClashOfCoders-MissionBadge-${activeFrame}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

const VIEWPORT = { once: true, amount: 0.15 };

const headerFade = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
};

const slideLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: 'easeOut' } },
};

const slideRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: 'easeOut' } },
};

  return (
    <section id="booth" className="py-28 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={headerFade}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
            // Hall of Fame
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mt-3">
            Get Your <span className="text-gradient-solar">Mission Badge</span>
          </h2>
          <p className="text-slate-300 text-base mt-3">
            Pick a frame theme, snap or upload your photo, and download your official Clash of Coders 3.0 attendee badge!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">

          {/* Frame Selection List */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            variants={slideLeft}
            className="lg:col-span-4 space-y-3"
          >
            <h3 className="text-sm font-mono text-slate-400 uppercase tracking-wider mb-4">
              Select Frame Theme
            </h3>
            {FRAMES.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFrame(f.id)}
                className={`w-full p-4 rounded-2xl border text-left flex items-center gap-4 transition-all ${
                  activeFrame === f.id
                    ? 'bg-white/10 border-cyan-400 shadow-[0_0_20px_rgba(56,189,248,0.2)]'
                    : 'glass-panel border-white/10 hover:border-white/20'
                }`}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white text-xs font-mono shadow-md"
                  style={{ backgroundColor: f.theme }}
                >
                  3.0
                </div>
                <div>
                  <div className="text-sm font-bold text-white">{f.name}</div>
                  <div className="text-xs text-slate-400">{f.desc}</div>
                </div>
              </button>
            ))}
            </motion.div>

          {/* Canvas Preview & Controls */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            variants={slideRight}
            className="lg:col-span-8 glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 text-center flex flex-col items-center"
          >
            <div className="relative w-full max-w-[400px] aspect-[5/6] rounded-2xl overflow-hidden shadow-2xl border border-white/10 mb-6 bg-black">
              <canvas
                ref={canvasRef}
                width={500}
                height={600}
                className="w-full h-full object-contain"
              />
              {isCameraActive && (
                <video
                  ref={videoRef}
                  className="absolute inset-0 w-full h-full object-cover z-20"
                  autoPlay
                  playsInline
                  muted
                />
              )}
            </div>

            {/* Controls */}
            <div className="flex flex-wrap justify-center gap-3 w-full">
              <label className="btn-lunar px-5 py-3 rounded-xl font-semibold text-xs flex items-center gap-2 cursor-pointer">
                <Upload className="w-4 h-4 text-cyan-400" />
                Upload Photo
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>

              {!isCameraActive ? (
                <button
                  onClick={startCamera}
                  className="btn-lunar px-5 py-3 rounded-xl font-semibold text-xs flex items-center gap-2"
                >
                  <Camera className="w-4 h-4 text-purple-400" />
                  Use Camera
                </button>
              ) : (
                <button
                  onClick={capturePhoto}
                  className="btn-solar px-5 py-3 rounded-xl font-semibold text-xs flex items-center gap-2"
                >
                  <Camera className="w-4 h-4" />
                  Snap Photo
                </button>
              )}

              <button
                onClick={downloadBadge}
                className="btn-solar px-6 py-3 rounded-xl font-bold text-xs flex items-center gap-2 shadow-lg"
              >
                <Download className="w-4 h-4" />
                Download Badge
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
