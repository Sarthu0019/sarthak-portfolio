// app/page.tsx
import BackgroundGrid from "@/components/BackgroundGrid";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ResumeSwitcher from "@/components/ResumeSwitcher";
import ProjectsSection from "@/components/ProjectsSection";
import GithubExplorer from "@/components/GithubExplorer";
import TimelineSection from "@/components/TimelineSection";
import ContactSection from "@/components/ContactSection";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <SmoothScroll>
      <main className="relative min-h-screen bg-[#050508] text-white overflow-hidden selection:bg-cyan-500/30 selection:text-cyan-200">
        {/* Floating Glass Navigation Header */}
        <Navbar />

        {/* Ambient Cyber Canvas Grid */}
        <BackgroundGrid />

        {/* Hero Section */}
        <div id="hero">
          <HeroSection />
        </div>

        {/* Multi-Track Resume Vault */}
        <div id="resumes">
          <ResumeSwitcher />
        </div>

        {/* GSAP Pinned Horizontal Projects Track */}
        <div id="projects">
          <ProjectsSection />
        </div>

        {/* Live GitHub Repository Explorer */}
        <div id="github">
          <GithubExplorer />
        </div>

        {/* SVG Path-Animated Timeline */}
        <div id="timeline">
          <TimelineSection />
        </div>

        {/* Vercel-Style Contact Section */}
        <div id="contact">
          <ContactSection />
        </div>
      </main>
    </SmoothScroll>
  );
}