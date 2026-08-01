'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar } from 'lucide-react';

const DAY_1 = [
  { time: '09:00 IST', title: 'Registration & Check-in', desc: 'Welcome hackers! Pick up kits & badges.' },
  { time: '11:00 IST', title: 'Opening Ceremony', desc: 'Keynote & mission rules briefing.' },
  { time: '12:00 IST', title: 'Problem Statement Reveal', desc: 'Tracks & challenge briefs released.' },
  { time: '12:30 IST', title: 'Team Networking', desc: 'Find teammates & brainstorm ideas.' },
  { time: '13:00 IST', title: 'Hacking Begins 🚀', desc: 'Clock starts! 24 hours of building.' },
  { time: '16:00 IST', title: 'Mentor Sessions', desc: '1-on-1 guidance from tech leaders.' },
  { time: '20:00 IST', title: 'Dinner & Overnight Coding', desc: 'Food, caffeine, and late night hacking.' },
];

const DAY_2 = [
  { time: '08:00 IST', title: 'Breakfast', desc: 'Fuel up for the final sprint.' },
  { time: '10:00 IST', title: 'Project Submission', desc: 'Devpost & GitHub repo freeze.' },
  { time: '11:00 IST', title: 'Judging Round 1', desc: 'Expo style team pitches & demos.' },
  { time: '13:00 IST', title: 'Lunch', desc: 'Networking with sponsors & mentors.' },
  { time: '14:30 IST', title: 'Final Presentations', desc: 'Top finalist teams pitch live.' },
  { time: '17:00 IST', title: 'Closing Ceremony & Prizes 🏆', desc: 'Winners announced & swags distributed.' },
];

const VIEWPORT = { once: true, amount: 0.15 };

const headerFade = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
};

const listStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const eventItem = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function TimelineSection() {
  const [activeDay, setActiveDay] = useState(1);
  const events = activeDay === 1 ? DAY_1 : DAY_2;

  return (
    <section id="timeline" className="py-28 px-6 relative z-10">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={headerFade}
          className="text-center mb-12"
        >
          <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
            // Flight Trajectory
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mt-3">
            Mission <span className="text-gradient-solar">Timeline</span>
          </h2>
          <p className="text-slate-300 text-base mt-3">
            Two days. Twenty-four hours. One trajectory from ignition to impact.
          </p>

          {/* Day Toggle Buttons */}
          <div className="inline-flex p-1.5 rounded-2xl glass-panel border border-white/10 mt-8 gap-2">
            <button
              onClick={() => setActiveDay(1)}
              className={`px-6 py-2.5 rounded-xl font-semibold text-sm transition-all flex items-center gap-2 ${
                activeDay === 1
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Calendar className="w-4 h-4" />
              Day 1 · 22 Aug
            </button>
            <button
              onClick={() => setActiveDay(2)}
              className={`px-6 py-2.5 rounded-xl font-semibold text-sm transition-all flex items-center gap-2 ${
                activeDay === 2
                  ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Calendar className="w-4 h-4" />
              Day 2 · 23 Aug
            </button>
          </div>
        </motion.div>

        {/* Animated Timeline Items */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDay}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            variants={listStagger}
            className="relative border-l-2 border-cyan-500/30 ml-4 sm:ml-32 space-y-8 pl-6 sm:pl-10"
          >
            {events.map((evt, idx) => (
              <motion.div key={idx} variants={eventItem} className="relative group">
                {/* Waypoint Dot */}
                <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-[#090d16] border-2 border-cyan-400 flex items-center justify-center group-hover:scale-125 group-hover:border-amber-400 transition-all shadow-[0_0_15px_#38bdf8]">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 group-hover:bg-amber-400" />
                </div>

                {/* Waypoint Card */}
                <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-white/10 hover:border-cyan-500/40 transition-all hover:-translate-y-1">
                  <div className="text-xs font-mono font-bold text-cyan-400 tracking-wider">{evt.time}</div>
                  <h3 className="text-lg font-bold text-white mt-1">{evt.title}</h3>
                  <p className="text-xs text-slate-300 mt-1">{evt.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
