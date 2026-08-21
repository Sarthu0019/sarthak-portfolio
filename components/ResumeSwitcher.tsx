// components/ResumeSwitcher.tsx
"use client";

import { useState } from "react";
import { PORTFOLIO_CONFIG, ResumeTrack } from "@/config/portfolio.config";
import { Download, CheckCircle2, Layers, Cpu, FileText, ExternalLink, Briefcase, Calendar } from "lucide-react";

export default function ResumeSwitcher() {
  const [activeTrackId, setActiveTrackId] = useState<string>(
    PORTFOLIO_CONFIG.resumeTracks[0].id
  );

  const activeTrack = PORTFOLIO_CONFIG.resumeTracks.find(
    (track) => track.id === activeTrackId
  ) || PORTFOLIO_CONFIG.resumeTracks[0];

  return (
    <section className="relative z-10 max-w-6xl mx-auto px-4 py-16">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono mb-3">
          <Layers className="w-3.5 h-3.5" /> Resume Vault & Target Domains
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Select Engineering Track
        </h2>
        <p className="text-zinc-400 text-sm max-w-xl mt-2">
          Tailored technical capabilities and targeted resumes for distinct engineering domains.
        </p>
      </div>

      {/* Track Selector Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {PORTFOLIO_CONFIG.resumeTracks.map((track: ResumeTrack) => {
          const isActive = track.id === activeTrackId;
          return (
            <button
              key={track.id}
              onClick={() => setActiveTrackId(track.id)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 flex items-center gap-2 border ${
                isActive
                  ? "bg-gradient-to-r from-indigo-600/80 to-cyan-600/80 text-white border-cyan-400/50 shadow-lg shadow-indigo-900/30 scale-105"
                  : "bg-zinc-900/60 hover:bg-zinc-800/60 text-zinc-400 border-white/5 hover:border-white/10"
              }`}
            >
              <Cpu className={`w-4 h-4 ${isActive ? "text-cyan-200" : "text-zinc-500"}`} />
              {track.label}
            </button>
          );
        })}
      </div>

      {/* Main Track Detail Card */}
      <div className="bg-zinc-950/80 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start relative z-10">
          
          {/* Left Column: Role Details & Full Experience History */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded">
                  Target Track
                </span>
                <h3 className="text-2xl font-bold text-white">{activeTrack.roleTitle}</h3>
              </div>
              <p className="text-zinc-300 text-sm leading-relaxed mt-3">
                {activeTrack.summary}
              </p>
            </div>

            {/* Detailed Production Experience (if present on active track) */}
            {activeTrack.experience && activeTrack.experience.length > 0 ? (
              <div className="space-y-6 pt-2">
                <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                  <Briefcase className="w-3.5 h-3.5 text-cyan-400" /> Professional Experience & Impact
                </h4>
                
                <div className="space-y-6">
                  {activeTrack.experience.map((exp, expIdx) => (
                    <div
                      key={expIdx}
                      className="bg-white/[0.02] border border-white/5 p-5 rounded-xl space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-2.5">
                        <div>
                          <h5 className="text-sm font-bold text-white">{exp.role}</h5>
                          <span className="text-xs font-mono text-cyan-400">{exp.company}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-400 bg-zinc-900/80 px-2.5 py-1 rounded border border-white/5">
                          <Calendar className="w-3 h-3 text-zinc-500" />
                          <span>{exp.period}</span>
                        </div>
                      </div>

                      <ul className="space-y-2 pt-1">
                        {exp.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5 text-xs text-zinc-300 leading-relaxed">
                            <span className="text-cyan-400 mt-1">▸</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              /* Fallback for tracks with simple highlight lists */
              activeTrack.keyHighlights && (
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                    Engineering Highlights & Capabilities
                  </h4>
                  <div className="space-y-2.5">
                    {activeTrack.keyHighlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-start gap-3 bg-white/[0.02] border border-white/5 p-3 rounded-xl">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <p className="text-xs sm:text-sm text-zinc-300">{highlight}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )
            )}
          </div>

          {/* Right Column: Core Tech Badges & PDF Download Action */}
          <div className="bg-zinc-900/60 border border-white/5 rounded-xl p-5 space-y-6 flex flex-col justify-between lg:sticky lg:top-24">
            <div>
              <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <FileText className="w-3.5 h-3.5 text-indigo-400" /> Core Tech Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {activeTrack.coreTech.map((tech, idx) => (
                  <span
                    key={idx}
                    className="bg-indigo-500/10 text-indigo-200 border border-indigo-500/20 px-2.5 py-1 rounded-lg text-xs font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Resume PDF Download Link */}
            <div className="pt-4 border-t border-white/5 space-y-2">
              <a
                href={activeTrack.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyan-500/20"
              >
                <Download className="w-4 h-4" /> Download Track PDF
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>
              <p className="text-[11px] text-zinc-500 text-center font-mono">
                Updated ATS-compliant PDF
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}