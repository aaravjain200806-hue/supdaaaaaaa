'use client';

import { motion } from 'framer-motion';
import { Rocket, Zap, Award } from 'lucide-react';

const fadeLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.75, ease: 'easeOut' } },
};

const fadeRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.75, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const VIEWPORT = { once: true, amount: 0.2 };

export default function AboutSection() {
  return (
    <section id="about" className="py-28 px-6 relative z-10">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* About Left Content — slides in from left */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={stagger}
          className="space-y-6"
        >
          <motion.div variants={fadeLeft} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-mono tracking-widest uppercase">
            <Rocket className="w-3.5 h-3.5" />
            Mission Briefing
          </motion.div>

          <motion.h2 variants={fadeLeft} className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            A 24-hour <span className="text-gradient-solar">cosmic collision</span> of coders, ideas &amp; caffeine.
          </motion.h2>

          <motion.p variants={fadeLeft} className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Get ready for <strong className="text-white">Clash of Coders 3.0</strong> — a 24-hour space-themed hackathon organized by <strong className="text-cyan-400">Hacker's Unity × JECRC Foundation</strong>.
          </motion.p>

          <motion.p variants={fadeLeft} className="text-slate-400 text-base leading-relaxed">
            Bring your ideas to life, solve real-world problems, and collaborate with passionate innovators. Enjoy mentorship, networking, workshops, exciting prizes, swags, internship opportunities, and certificates while competing with the best minds across the country.
          </motion.p>

          <motion.div variants={stagger} className="grid sm:grid-cols-2 gap-4 pt-4">
            <motion.div variants={fadeUp} className="p-4 rounded-2xl glass-panel border border-white/10 flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-white text-sm">Non-stop Hacking</h4>
                <p className="text-xs text-slate-400 mt-1">24 hours of high-energy building &amp; mentorship.</p>
              </div>
            </motion.div>
            <motion.div variants={fadeUp} className="p-4 rounded-2xl glass-panel border border-white/10 flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-white text-sm">₹2 Lakhs Pool</h4>
                <p className="text-xs text-slate-400 mt-1">Cash prizes, track awards &amp; goodies.</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Orbit Visual Graphic — slides in from right */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={fadeRight}
          className="relative flex items-center justify-center min-h-[380px]"
        >
          <div className="w-72 h-72 rounded-full border border-cyan-500/20 animate-spin-slow relative flex items-center justify-center">
            <div className="w-56 h-56 rounded-full border border-purple-500/30 flex items-center justify-center">
              <div className="w-40 h-40 rounded-full bg-gradient-to-tr from-cyan-500 via-blue-600 to-purple-600 p-1 shadow-[0_0_60px_rgba(56,189,248,0.4)]">
                <div className="w-full h-full rounded-full bg-[#090d16] flex flex-col items-center justify-center text-center p-4">
                  <span className="text-3xl font-black text-white font-mono">3.0</span>
                  <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest mt-1">JECRC</span>
                </div>
              </div>
            </div>
            {/* Satellite dots */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-amber-400 shadow-[0_0_15px_#fbbf24]" />
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-cyan-400 shadow-[0_0_15px_#38bdf8]" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
