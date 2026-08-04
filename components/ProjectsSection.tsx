// components/ProjectsSection.tsx
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_CONFIG, FeaturedProject } from "@/config/portfolio.config";
import { Server, ExternalLink, Activity, Cpu, CheckCircle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only run horizontal pinning on desktop viewports (>= 1024px)
    if (window.innerWidth < 1024) return;

    const pinElement = triggerRef.current;
    const scrollContainer = sectionRef.current;

    if (!pinElement || !scrollContainer) return;

    const ctx = gsap.context(() => {
      const totalWidth = scrollContainer.scrollWidth - window.innerWidth;

      gsap.to(scrollContainer, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: pinElement,
          pin: true,
          scrub: 1,
          end: () => `+=${totalWidth}`,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => ctx.revert(); // Clean up GSAP animation context on unmount
  }, []);

  return (
    <section ref={triggerRef} className="relative z-10 py-20 overflow-hidden">
      {/* Header */}
      <div className="max-w-6xl mx-auto px-4 mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono mb-3">
          <Server className="w-3.5 h-3.5" /> Featured Architecture & Deep Dives
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Systems & Projects Track
        </h2>
        <p className="text-zinc-400 text-sm max-w-xl mt-2">
          {`[Scroll down to scrub horizontally through core architecture projects]`}
        </p>
      </div>

      {/* Track Wrapper */}
      <div className="w-full overflow-x-hidden">
        <div
          ref={sectionRef}
          className="flex flex-col lg:flex-row gap-6 px-4 lg:px-12 w-full lg:w-max"
        >
          {PORTFOLIO_CONFIG.featuredProjects.map((project: FeaturedProject, idx: number) => (
            <div
              key={project.id}
              className="w-full lg:w-[750px] shrink-0 bg-zinc-950/80 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl flex flex-col justify-between relative group hover:border-cyan-500/40 transition-colors"
            >
              {/* Top Bar */}
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded">
                    0{idx + 1} // {project.category}
                  </span>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-zinc-400 hover:text-white flex items-center gap-1 font-mono transition-colors"
                    >
                      Repo <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                  {project.title}
                </h3>

                <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Key Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                  {project.metrics.map((metric, mIdx) => (
                    <div
                      key={mIdx}
                      className="bg-zinc-900/80 border border-white/5 p-3 rounded-xl flex items-center gap-2.5"
                    >
                      <Activity className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span className="text-[11px] font-mono text-zinc-200">{metric}</span>
                    </div>
                  ))}
                </div>

                {/* Architecture Bullet Points */}
                <div className="space-y-2 mb-6">
                  <h4 className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">
                    Core Design Elements
                  </h4>
                  {project.architectureHighlights.map((point, pIdx) => (
                    <div key={pIdx} className="flex items-center gap-2 text-xs text-zinc-300">
                      <CheckCircle className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Badges */}
              <div className="pt-4 border-t border-white/5 flex flex-wrap items-center gap-2">
                <Cpu className="w-4 h-4 text-zinc-500 mr-1" />
                {project.techStack.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-2 py-0.5 rounded text-[11px] font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}