'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, Trophy, Sparkles, ChevronRight } from 'lucide-react';

// ─── Shared animation variants ───────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const fadeIn = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const pillVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function HeroSection() {
  const [timeLeft, setTimeLeft] = useState({
    days: '00', hours: '00', minutes: '00', seconds: '00',
  });

  useEffect(() => {
    const targetDate = new Date('2026-08-22T09:00:00+05:30').getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;
      if (difference > 0) {
        setTimeLeft({
          days: String(Math.floor(difference / (1000 * 60 * 60 * 24))).padStart(2, '0'),
          hours: String(Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, '0'),
          minutes: String(Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0'),
          seconds: String(Math.floor((difference % (1000 * 60)) / 1000)).padStart(2, '0'),
        });
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-36 pb-20 flex flex-col items-center justify-center text-center px-6 overflow-hidden z-10"
    >
      {/* Telemetry Badge */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        transition={{ delay: 0.2 }}
        className="animate-float mb-6 inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-panel border border-cyan-500/30 text-cyan-400 text-xs font-mono tracking-widest uppercase shadow-[0_0_20px_rgba(56,189,248,0.2)]"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        Live Telemetry Transmission · Hacker's Unity × JECRC
      </motion.div>

      {/* Main Title */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        transition={{ delay: 0.45 }}
        className="animate-float-delayed max-w-5xl"
      >
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tight text-white leading-none mb-6">
          Clash of Coders
          <span className="block text-2xl sm:text-4xl font-mono font-bold text-gradient-solar mt-4 tracking-widest uppercase">
            VERSION 3.0
          </span>
        </h1>
        <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed mb-8">
          A 24-Hour Space-Themed Hackathon where 600+ Innovators collide to build the future.
        </p>
      </motion.div>

      {/* Event Meta Pills */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        transition={{ delayChildren: 0.7 }}
        className="flex flex-wrap justify-center gap-4 mb-10 text-sm text-slate-300 font-medium"
      >
        {[
          { icon: Calendar, color: 'text-cyan-400', text: '22 – 23 August 2026' },
          { icon: MapPin, color: 'text-orange-400', text: 'JECRC Foundation, Jaipur' },
          { icon: Clock, color: 'text-purple-400', text: '24 Hours Non-Stop' },
          { icon: Trophy, color: 'text-amber-400', text: '₹2,00,000 Prize Pool', amber: true },
        ].map(({ icon: Icon, color, text, amber }, i) => (
          <motion.div
            key={i}
            variants={pillVariant}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl glass-panel border ${amber ? 'border-amber-500/30 text-amber-300' : 'border-white/10'}`}
          >
            <Icon className={`w-4 h-4 ${color}`} />
            <span>{text}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="flex flex-wrap justify-center gap-5 mb-14"
      >
        <motion.a
          variants={pillVariant}
          href="#booth"
          className="btn-solar px-8 py-4 rounded-2xl font-bold text-base flex items-center gap-3 shadow-[0_0_40px_rgba(249,115,22,0.5)] hover:-translate-y-1 transition-all"
        >
          <Sparkles className="w-5 h-5 text-amber-300" />
          Register Now
        </motion.a>
        <motion.a
          variants={pillVariant}
          href="#tracks"
          className="btn-lunar px-8 py-4 rounded-2xl font-semibold text-base flex items-center gap-2 backdrop-blur-md"
        >
          Explore Tracks &amp; Orbit
          <ChevronRight className="w-5 h-5 text-cyan-400" />
        </motion.a>
      </motion.div>

      {/* Countdown Timer */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        transition={{ delay: 1.1 }}
        className="w-full max-w-3xl glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl"
      >
        <div className="text-xs font-mono tracking-widest text-slate-400 uppercase mb-4 text-center flex items-center justify-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          Mission Ignition Countdown
        </div>
        <div className="grid grid-cols-4 gap-3 sm:gap-6">
          {[
            { val: timeLeft.days, label: 'Days', color: 'text-white' },
            { val: timeLeft.hours, label: 'Hours', color: 'text-cyan-400' },
            { val: timeLeft.minutes, label: 'Minutes', color: 'text-purple-400' },
            { val: timeLeft.seconds, label: 'Seconds', color: 'text-orange-400' },
          ].map(({ val, label, color }) => (
            <div key={label} className="bg-white/5 border border-white/10 p-4 sm:p-6 rounded-2xl text-center">
              <div className={`text-3xl sm:text-5xl font-black font-mono ${color}`}>{val}</div>
              <div className="text-[10px] sm:text-xs font-mono text-slate-400 tracking-wider uppercase mt-2">{label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
