'use client';

import { motion } from 'framer-motion';
import { Trophy, Users, Award, Shield, Layers, Clock } from 'lucide-react';

const STATS = [
  { icon: Trophy, value: '₹2,00,000', label: 'Total Prize Pool', color: 'text-amber-400' },
  { icon: Users, value: '600+', label: 'Participants', color: 'text-cyan-400' },
  { icon: Award, value: '15+', label: 'Mentors & Industry Experts', color: 'text-purple-400' },
  { icon: Shield, value: '6+', label: 'Judges', color: 'text-emerald-400' },
  { icon: Layers, value: '10+', label: 'Innovation Tracks', color: 'text-pink-400' },
  { icon: Clock, value: '24h', label: 'Non-stop Hackathon', color: 'text-orange-400' },
];

const VIEWPORT = { once: true, amount: 0.2 };

const cardVariant = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const headerFade = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
};

export default function StatsSection() {
  return (
    <section className="py-16 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={headerFade}
          className="text-center mb-12"
        >
          <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
            // Mission Telemetry
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
            By The <span className="text-gradient-solar">Numbers</span>
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={stagger}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5"
        >
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                variants={cardVariant}
                className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-cyan-500/40 transition-all hover:-translate-y-1 group text-center"
              >
                <div className="w-10 h-10 mx-auto mb-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs font-medium text-slate-400 uppercase tracking-wider mt-2">
                  {stat.label}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
