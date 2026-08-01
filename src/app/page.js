import CustomCursor from '@/components/CustomCursor';
import SpaceCanvas from '@/components/SpaceCanvas';
import StarfieldBackground from '@/components/StarfieldBackground';
import WhiteHoleIntro from '@/components/WhiteHoleIntro';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import SectionTransition from '@/components/SectionTransition';
import AboutSection from '@/components/AboutSection';
import StatsSection from '@/components/StatsSection';
import TracksSection from '@/components/TracksSection';
import TimelineSection from '@/components/TimelineSection';
import PrizesSection from '@/components/PrizesSection';
import PhotoBoothSection from '@/components/PhotoBoothSection';
import SponsorsFAQMapFooter from '@/components/SponsorsFAQMapFooter';
import ScrollSequence from '@/components/ScrollSequence';

/*
 * Z-INDEX LAYERING PLAN (for the full page):
 * ────────────────────────────────────────────
 * Layer -1 : StarfieldBackground   — parallax starfield canvas (furthest back)
 * Layer  0 : SpaceCanvas           — Three.js 3D scene (fixed, behind content)
 * Layer  5 : ScrollSequence        — Canvas image scroll sequence (fixed)
 * Layer 10 : Page content sections  — all section components (Hero, About, etc.)
 * Layer 40 : SectionTransition      — black hole / white hole scroll portals
 * Layer 50 : CustomCursor           — magnetic cursor + stardust trail
 * Layer 60 : WhiteHoleIntro         — page load overlay (removed after animation)
 */

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#020617] text-slate-100 overflow-x-hidden selection:bg-cyan-500 selection:text-slate-950">
      {/* Page Load White Hole Portal Animation (z-60, auto-dismisses) */}
      <WhiteHoleIntro />

      {/* Custom Space Floating Magnetic Cursor & Stardust Trail (z-50) */}
      <CustomCursor />

      {/* Parallax Starfield Background Canvas (z-[-1], furthest back) */}
      <StarfieldBackground />

      {/* Interactive 3D PBR Canvas Background (z-0, behind content) */}
      <SpaceCanvas />

      {/* Frame-by-frame Scroll Image Sequence Overlay (z-5) */}
      <ScrollSequence />

      {/* Navigation Header */}
      <Navbar />

      {/* Hero Section */}
      <HeroSection />

      {/* ─── Transition: Hero → About (black hole portal) ─── */}
      <SectionTransition variant="both" />

      {/* Mission Brief About Section */}
      <AboutSection />

      {/* Stats Counter */}
      <StatsSection />

      {/* 10 Innovation Tracks */}
      <TracksSection />

      {/* ─── Transition: Tracks → Timeline (black hole portal) ─── */}
      <SectionTransition variant="both" />

      {/* Flight Path Timeline */}
      <TimelineSection />

      {/* ─── Transition: Timeline → Prizes (white hole emergence) ─── */}
      <SectionTransition variant="both" />

      {/* Prize Pool Stash */}
      <PrizesSection />

      {/* Mission Badge Photo Booth */}
      <PhotoBoothSection />

      {/* Guests, Sponsors, FAQ, Map & Footer */}
      <SponsorsFAQMapFooter />
    </main>
  );
}
