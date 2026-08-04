// components/TimelineSection.tsx
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_CONFIG, Milestone } from "@/config/portfolio.config";
import { GraduationCap, Briefcase, Award, Calendar, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const ICON_TYPE_MAP = {
  education: <GraduationCap className="w-4 h-4 text-cyan-400" />,
  experience: <Briefcase className="w-4 h-4 text-indigo-400" />,
  certification: <Award className="w-4 h-4 text-emerald-400" />,
};

export default function TimelineSection() {
  const lineRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const line = lineRef.current;
    const container = containerRef.current;
    if (!line || !container) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { height: "0%" },
        {
          height: "100%",
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 60%",
            end: "bottom 80%",
            scrub: 0.5,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative z-10 max-w-5xl mx-auto px-4 py-20">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono mb-3">
          <Sparkles className="w-3.5 h-3.5" /> Milestones & Background
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Trajectory & Experience
        </h2>
        <p className="text-zinc-400 text-sm max-w-xl mt-2">
          Academic achievements, technical certifications, and engineering milestones.
        </p>
      </div>

      {/* Timeline Path Container */}
      <div className="relative pl-6 sm:pl-8 border-l border-white/5">
        {/* Animated Glow Progress Line */}
        <div
          ref={lineRef}
          className="absolute left-0 top-0 w-[2px] bg-gradient-to-b from-cyan-400 via-indigo-500 to-purple-500 shadow-[0_0_12px_rgba(0,240,255,0.8)]"
        />

        {/* Milestone Cards */}
        <div className="space-y-10">
          {PORTFOLIO_CONFIG.milestones.map((item: Milestone) => (
            <div key={item.id} className="relative group pl-4 sm:pl-6">
              {/* Node Marker Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-5 h-5 rounded-full bg-zinc-950 border-2 border-indigo-500 flex items-center justify-center group-hover:border-cyan-400 group-hover:scale-125 transition-all shadow-lg shadow-indigo-500/20">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              </div>

              {/* Glass Card */}
              <div className="bg-zinc-950/70 border border-white/10 hover:border-white/20 p-6 rounded-2xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded-lg bg-white/[0.03] border border-white/10">
                      {ICON_TYPE_MAP[item.type]}
                    </span>
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                      {item.organization}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded border border-cyan-500/20">
                    <Calendar className="w-3 h-3" />
                    <span>{item.year}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed mb-4">
                  {item.description}
                </p>

                {/* Skill Badges */}
                <div className="flex flex-wrap gap-1.5">
                  {item.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-2 py-0.5 rounded text-[11px] font-mono"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}