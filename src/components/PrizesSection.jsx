'use client';

import { motion } from 'framer-motion';
import { Trophy, Award, Medal, Gift, CheckCircle2 } from 'lucide-react';

const VIEWPORT = { once: true, amount: 0.15 };

const headerFade = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 60, scale: 0.93 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function PrizesSection() {
  return (
    <section id="prizes" className="py-28 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={headerFade}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
            // The Stash
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mt-3">
            Prize <span className="text-gradient-solar">Pool</span>
          </h2>
          <p className="text-slate-300 text-base mt-3">
            Total ₹2,00,000+ in cash, plus swags, internships, cloud credits, and bragging rights for a year.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={stagger}
          className="grid md:grid-cols-4 gap-6"
        >
          {/* Grand Prize */}
          <motion.div
            variants={cardVariant}
            className="glass-panel p-8 rounded-3xl border-2 border-amber-500/50 bg-gradient-to-b from-amber-500/10 via-purple-500/5 to-transparent relative overflow-hidden md:col-span-1 shadow-[0_0_40px_rgba(245,158,11,0.2)] hover:-translate-y-2 transition-transform"
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-black text-[10px] tracking-widest uppercase px-4 py-1 rounded-full shadow-lg">
              ★ Winner
            </div>
            <div className="w-14 h-14 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center mb-6 mx-auto mt-2">
              <Trophy className="w-8 h-8" />
            </div>
            <div className="text-center">
              <div className="text-xs font-mono text-amber-400 uppercase font-bold tracking-widest">Grand Prize</div>
              <div className="text-4xl font-black text-white font-mono my-2">₹50,000</div>
              <div className="text-xs text-slate-300">1st Place · Champion Team</div>
            </div>
            <ul className="mt-6 space-y-3 text-xs text-slate-300 border-t border-white/10 pt-6">
              {['Cash prize + Winner Trophies', 'Fast-track Internship Offers', "Featured on Hacker's Unity", 'Premium Custom Swag Kit'].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* 1st Runner Up */}
          <motion.div
            variants={cardVariant}
            className="glass-panel p-8 rounded-3xl border border-white/10 hover:border-cyan-500/40 hover:-translate-y-2 transition-transform"
          >
            <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center mb-6 mx-auto">
              <Award className="w-8 h-8" />
            </div>
            <div className="text-center">
              <div className="text-xs font-mono text-cyan-400 uppercase font-bold tracking-widest">Runner Up</div>
              <div className="text-4xl font-black text-white font-mono my-2">₹30,000</div>
              <div className="text-xs text-slate-300">2nd Place Team</div>
            </div>
            <ul className="mt-6 space-y-3 text-xs text-slate-300 border-t border-white/10 pt-6">
              {['Cash prize + Runner Up Trophies', 'Cloud & Mentor Credits', 'Premium Swag Kit'].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* 2nd Runner Up */}
          <motion.div
            variants={cardVariant}
            className="glass-panel p-8 rounded-3xl border border-white/10 hover:border-purple-500/40 hover:-translate-y-2 transition-transform"
          >
            <div className="w-14 h-14 rounded-2xl bg-purple-500/20 text-purple-400 flex items-center justify-center mb-6 mx-auto">
              <Medal className="w-8 h-8" />
            </div>
            <div className="text-center">
              <div className="text-xs font-mono text-purple-400 uppercase font-bold tracking-widest">Second Runner Up</div>
              <div className="text-4xl font-black text-white font-mono my-2">₹20,000</div>
              <div className="text-xs text-slate-300">3rd Place Team</div>
            </div>
            <ul className="mt-6 space-y-3 text-xs text-slate-300 border-t border-white/10 pt-6">
              {['Cash prize + Trophies', 'Premium Swag Kit'].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Special & Track Prizes */}
          <motion.div
            variants={cardVariant}
            className="glass-panel p-8 rounded-3xl border border-white/10 hover:border-pink-500/40 hover:-translate-y-2 transition-transform"
          >
            <div className="w-14 h-14 rounded-2xl bg-pink-500/20 text-pink-400 flex items-center justify-center mb-6 mx-auto">
              <Gift className="w-8 h-8" />
            </div>
            <div className="text-center">
              <div className="text-xs font-mono text-pink-400 uppercase font-bold tracking-widest">Track Awards</div>
              <div className="text-4xl font-black text-white font-mono my-2">Special</div>
              <div className="text-xs text-slate-300">Category Winners</div>
            </div>
            <ul className="mt-6 space-y-3 text-xs text-slate-300 border-t border-white/10 pt-6">
              {['Best UI/UX & Design', 'Best First-Time Hackers', 'Most Innovative Idea'].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-pink-400 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
