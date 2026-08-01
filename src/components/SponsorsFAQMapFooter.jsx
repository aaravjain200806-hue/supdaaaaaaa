'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, MapPin, Mail, ExternalLink, Globe, Sparkles } from 'lucide-react';


const FAQS = [
  {
    q: 'Who can participate?',
    a: 'Anyone with a curious mind and a passion for building — students, indie developers, designers, and professionals. Beginners are welcome! Bring teammates or find them during our team networking session.',
  },
  {
    q: 'Is there a registration fee?',
    a: 'Nope. Clash of Coders 3.0 is completely free to enter. Food, swags, Wi-Fi, mentorship, and venue access are all on the house.',
  },
  {
    q: 'Can I participate individually?',
    a: 'Absolutely! Solo hackers are welcome. We will host a dedicated team-formation session on Day 1 if you wish to join forces before hacking starts.',
  },
  {
    q: 'What is the maximum team size?',
    a: 'Teams can range from 1 to 4 members. Cross-college teams are fully allowed!',
  },
  {
    q: 'What should I bring?',
    a: 'Your laptop, charger, valid student/government ID, and enthusiasm. We handle the Wi-Fi, power, meals, caffeine, and vibes.',
  },
  {
    q: 'Will I get a certificate?',
    a: 'Yes — every verified participant receives an official digital certificate. Winning & finalist teams get physical trophies and premium certificates.',
  },
];

const GUESTS = [
  { name: 'Dr. Arjun Mehta', role: 'AI Research Lead', avatar: 'AM' },
  { name: 'Priya Sharma', role: 'Senior Software Engineer', avatar: 'PS' },
  { name: 'Rahul Verma', role: 'CTO & Startup Founder', avatar: 'RV' },
  { name: 'Neha Kapoor', role: 'Cybersecurity Expert', avatar: 'NK' },
  { name: 'Amit Singh', role: 'Keynote Tech Speaker', avatar: 'AS' },
  { name: 'Ananya Rao', role: 'Innovation Mentor', avatar: 'AR' },
];

const VIEWPORT = { once: true, amount: 0.15 };

const headerFade = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
};

const faqItem = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

export default function SponsorsFAQMapFooter() {

  const [openFaq, setOpenFaq] = useState(null);
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setIstTime(
        `IST — ${String(now.getHours()).padStart(2, '0')}:${String(
          now.getMinutes()
        ).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative z-10">
      {/* Guests & Judges Section */}
      <section id="guests" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            variants={headerFade}
            className="text-center mb-14"
          >
            <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
              // Mission Control
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mt-3">
              Guests &amp; <span className="text-gradient-solar">Judges</span>
            </h2>
            <p className="text-slate-300 text-base mt-2">
              Industry leaders, founders, and engineers ready to evaluate your creations.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            variants={stagger}
            className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5"
          >
            {GUESTS.map((g, idx) => (
              <motion.div
                key={idx}
                variants={cardVariant}
                className="glass-panel p-6 rounded-2xl border border-white/10 text-center hover:border-purple-500/40 transition-all hover:-translate-y-1"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-cyan-500 to-purple-600 font-bold text-white text-lg flex items-center justify-center mx-auto mb-4 shadow-lg">
                  {g.avatar}
                </div>
                <div className="text-sm font-bold text-white">{g.name}</div>
                <div className="text-xs text-slate-400 mt-1">{g.role}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Sponsors Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            variants={headerFade}
            className="text-center"
          >
            <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
              // Fueled By
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 mb-12">
              Our <span className="text-gradient-solar">Sponsors</span>
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            variants={stagger}
            className="space-y-8"
          >
            <div>
              <div className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-3">
                Title Sponsor
              </div>
              <div className="inline-block px-10 py-5 rounded-2xl glass-panel border border-cyan-500/40 text-cyan-400 font-bold text-xl tracking-wider shadow-[0_0_30px_rgba(56,189,248,0.2)]">
                TechNova
              </div>
            </div>

            <div>
              <div className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-3">
                Gold &amp; Silver Sponsors
              </div>
              <div className="flex flex-wrap justify-center gap-4">
                <div className="px-8 py-4 rounded-xl glass-panel border border-amber-500/30 text-amber-300 font-bold text-base">
                  CloudSphere
                </div>
                <div className="px-8 py-4 rounded-xl glass-panel border border-slate-400/30 text-slate-200 font-bold text-base">
                  CodeCraft
                </div>
              </div>
            </div>

            <div>
              <div className="text-xs font-mono text-slate-400 uppercase tracking-widest mb-3">
                Community &amp; Media Partners
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                <div className="px-5 py-2.5 rounded-lg glass-panel border border-white/10 text-slate-300 text-xs font-semibold">
                  DevConnect
                </div>
                <div className="px-5 py-2.5 rounded-lg glass-panel border border-white/10 text-slate-300 text-xs font-semibold">
                  SkyCompute
                </div>
                <div className="px-5 py-2.5 rounded-lg glass-panel border border-white/10 text-slate-300 text-xs font-semibold">
                  SwagBox
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            variants={headerFade}
            className="text-center mb-14"
          >
            <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
              // Mission Intel
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mt-3">
              Frequently <span className="text-gradient-solar">Asked</span>
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            variants={stagger}
            className="space-y-4"
          >
            {FAQS.map((faq, idx) => (
              <motion.div
                key={idx}
                variants={faqItem}
                className="glass-panel rounded-2xl border border-white/10 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between font-semibold text-base text-white hover:text-cyan-400 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 transition-transform ${
                      openFaq === idx ? 'rotate-180 text-cyan-400' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-6 text-sm text-slate-300 leading-relaxed border-t border-white/5 pt-4">
                    {faq.a}
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Location Map Section */}
      <section id="map" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            variants={headerFade}
            className="text-center mb-12"
          >
            <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase">
              // Coordinates
            </span>
            <h2 className="text-4xl font-extrabold text-white mt-2">
              Find The <span className="text-gradient-solar">Launchpad</span>
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            variants={cardVariant}
            className="glass-panel rounded-3xl overflow-hidden border border-white/10 grid lg:grid-cols-12 shadow-2xl"
          >
            <div className="lg:col-span-5 p-8 flex flex-col justify-center space-y-4">
              <h3 className="text-2xl font-bold text-white">JECRC Foundation</h3>
              <p className="text-sm text-slate-300">
                Plot No. IS-2036 to IS-2039, Ramchandrapura Industrial Area, Vidhani, Sitapura Extension, Jaipur, Rajasthan 303905
              </p>
              <div className="pt-4">
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=JECRC+Foundation+Jaipur"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-solar px-6 py-3 rounded-xl font-bold text-xs inline-flex items-center gap-2"
                >
                  <MapPin className="w-4 h-4" />
                  Get Directions →
                </a>
              </div>
            </div>
            <div className="lg:col-span-7 min-h-[350px]">
              <iframe
                title="JECRC Location Map"
                className="w-full h-full min-h-[350px] border-0 filter invert-[0.9] hue-rotate-180 saturate-150"
                loading="lazy"
                allowFullScreen
                src="https://www.google.com/maps?q=JECRC+Foundation+Jaipur&output=embed"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#030712]/90 py-16 px-6">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        variants={headerFade}
        className="max-w-7xl mx-auto grid md:grid-cols-12 gap-8 text-sm text-slate-400"
      >
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center text-white font-bold">
                C
              </div>
              <span className="text-lg font-extrabold text-white">
                Clash of Coders 3.0
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-sm">
              A 24-hour space-themed hackathon by Hacker's Unity × JECRC Foundation, Jaipur.
            </p>
            <div className="inline-block px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
              {istTime}
            </div>
          </div>

          <div className="md:col-span-3 space-y-2">
            <h4 className="text-xs font-mono text-slate-300 uppercase tracking-widest font-bold mb-3">
              Navigation
            </h4>
            <a href="#about" className="block hover:text-cyan-400">About Mission</a>
            <a href="#tracks" className="block hover:text-cyan-400">Tracks</a>
            <a href="#timeline" className="block hover:text-cyan-400">Timeline</a>
            <a href="#prizes" className="block hover:text-cyan-400">Prizes</a>
            <a href="#booth" className="block hover:text-cyan-400">Badge Booth</a>
          </div>

          <div className="md:col-span-3 space-y-2">
            <h4 className="text-xs font-mono text-slate-300 uppercase tracking-widest font-bold mb-3">
              Contact
            </h4>
            <a href="mailto:hello@clashofcoders.dev" className="block hover:text-cyan-400">
              hello@clashofcoders.dev
            </a>
            <p>JECRC Foundation, Jaipur</p>
            <p>Rajasthan · 303905</p>
          </div>
        </motion.div>

        <div className="max-w-7xl mx-auto border-t border-white/10 mt-12 pt-8 text-center text-xs text-slate-500 font-mono">
          Organized by <span className="text-cyan-400 font-semibold">Hacker's Unity</span> × <span className="text-purple-400 font-semibold">JECRC Foundation</span> · © 2026
        </div>
      </footer>
    </div>
  );
}
