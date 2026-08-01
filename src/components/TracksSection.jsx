'use client';

import { motion } from 'framer-motion';
import {
  Brain, Globe, ShieldAlert, Coins, HeartPulse,
  CreditCard, GraduationCap, Leaf, Sparkles, Cpu,
} from 'lucide-react';

const TRACKS = [
  { icon: Brain, title: 'Artificial Intelligence', description: 'ML, LLMs, computer vision, generative AI.', color: 'from-purple-500/20 to-indigo-500/20 border-purple-500/30 text-purple-400' },
  { icon: Globe, title: 'Web Development', description: 'Full-stack, modern web frameworks, intuitive UX.', color: 'from-blue-500/20 to-cyan-500/20 border-cyan-500/30 text-cyan-400' },
  { icon: ShieldAlert, title: 'Cybersecurity', description: 'Offensive security, CTFs, zero-trust architectures.', color: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-400' },
  { icon: Coins, title: 'Blockchain & Web3', description: 'Smart contracts, dApps, decentralized finance.', color: 'from-amber-500/20 to-orange-500/20 border-amber-500/30 text-amber-400' },
  { icon: HeartPulse, title: 'Healthcare', description: 'Medtech, diagnostics, patient monitoring & care.', color: 'from-rose-500/20 to-pink-500/20 border-rose-500/30 text-rose-400' },
  { icon: CreditCard, title: 'FinTech', description: 'Payments, lending, wealth tech, financial inclusion.', color: 'from-violet-500/20 to-purple-500/20 border-violet-500/30 text-violet-400' },
  { icon: GraduationCap, title: 'EdTech', description: 'Learning platforms, interactive tools, accessibility.', color: 'from-sky-500/20 to-blue-500/20 border-sky-500/30 text-sky-400' },
  { icon: Leaf, title: 'Sustainability', description: 'Climate tech, clean energy, circular economy solutions.', color: 'from-green-500/20 to-emerald-500/20 border-green-500/30 text-green-400' },
  { icon: Sparkles, title: 'Open Innovation', description: 'Anything goes. Build whatever your passion dictates.', color: 'from-fuchsia-500/20 to-pink-500/20 border-fuchsia-500/30 text-fuchsia-400' },
  { icon: Cpu, title: 'IoT & Robotics', description: 'Embedded hardware, smart sensors, autonomous devices.', color: 'from-orange-500/20 to-amber-500/20 border-orange-500/30 text-orange-400' },
];

const VIEWPORT = { once: true, amount: 0.1 };

const headerFade = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 50, scale: 0.93 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function TracksSection() {
  return (
    <section id="tracks" className="py-28 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={headerFade}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
            // 10 Galaxies of Innovation
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mt-3">
            Choose Your <span className="text-gradient-solar">Orbit</span>
          </h2>
          <p className="text-slate-300 text-base mt-4">
            Ten tracks of real-world problems. Pick the galaxy that speaks to your expertise — or carve your own path in Open Innovation.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={stagger}
          className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5"
        >
          {TRACKS.map((track, idx) => {
            const Icon = track.icon;
            return (
              <motion.div
                key={idx}
                variants={cardVariant}
                className={`glass-panel p-6 rounded-2xl border bg-gradient-to-b ${track.color} hover:scale-105 transition-all duration-300 flex flex-col justify-between group`}
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-4 group-hover:rotate-6 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{track.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{track.description}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>TRACK #{idx + 1}</span>
                  <span className="group-hover:translate-x-1 transition-transform">Explore →</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
