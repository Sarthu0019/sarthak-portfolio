// components/Navbar.tsx
"use client";

import { useState } from "react";
import { PORTFOLIO_CONFIG } from "@/config/portfolio.config";
import { Terminal, Download, ChevronDown, Sparkles } from "lucide-react";

export default function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const navLinks = [
    { label: "Vault", href: "#resumes" },
    { label: "Projects", href: "#projects" },
    { label: "Repos", href: "#github" },
    { label: "Timeline", href: "#timeline" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-4xl">
      <nav className="bg-zinc-950/80 backdrop-blur-2xl border border-white/10 rounded-full px-4 py-2.5 shadow-2xl flex items-center justify-between gap-2">
        
        {/* Brand / Logo */}
        <a href="#" className="flex items-center gap-2 group pl-2">
          <div className="w-7 h-7 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center group-hover:scale-105 transition-transform">
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <span className="text-xs font-mono font-bold text-white tracking-wider hidden sm:inline-block">
            SM.OS <span className="text-cyan-400">v2.6</span>
          </span>
        </a>

        {/* Section Links */}
        <div className="flex items-center gap-1 sm:gap-4 text-xs font-mono text-zinc-400">
          {navLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              className="px-2 py-1 rounded-md hover:text-white hover:bg-white/5 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Resume Download Dropdown */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="px-3 py-1.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-cyan-500/20"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Resume</span>
            <ChevronDown className={`w-3 h-3 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
          </button>

          {dropdownOpen && (
            <div
              onMouseLeave={() => setDropdownOpen(false)}
              className="absolute right-0 mt-2 w-56 bg-zinc-950 border border-white/10 rounded-xl p-2 shadow-2xl z-50 backdrop-blur-2xl space-y-1"
            >
              <div className="px-2 py-1 text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                Select Track PDF
              </div>
              {PORTFOLIO_CONFIG.resumeTracks.map((track) => (
                <a
                  key={track.id}
                  href={track.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/5 text-xs text-zinc-300 hover:text-white transition-colors group"
                >
                  <Sparkles className="w-3 h-3 text-cyan-400 group-hover:scale-110 transition-transform shrink-0" />
                  <span className="truncate">{track.label}</span>
                </a>
              ))}
            </div>
          )}
        </div>

      </nav>
    </header>
  );
}