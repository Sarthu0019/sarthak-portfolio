// components/TerminalHero.tsx
"use client";

import { useState, useRef, useEffect } from "react";
import { Terminal, ShieldCheck, CornerDownLeft } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/config/portfolio.config";

interface HistoryLog {
  command?: string;
  output: string | React.ReactNode;
}

export default function TerminalHero() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryLog[]>([
    {
      output: (
        <div className="text-zinc-400">
          <p className="text-emerald-400 font-bold">System initialized. Connected to Sarthak_OS v2.6</p>
          <p className="text-xs text-zinc-500 mt-1">
            Type <span className="text-cyan-400 font-semibold">'help'</span> or click the buttons below to run commands.
          </p>
        </div>
      ),
    },
  ]);

  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim().toLowerCase();
    let response: React.ReactNode = "";

    switch (trimmed) {
      case "help":
        response = (
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div><span className="text-cyan-400">whoami</span> - Developer bio</div>
            <div><span className="text-cyan-400">skills</span> - Core technical stack</div>
            <div><span className="text-cyan-400">tracks</span> - Active resume tracks</div>
            <div><span className="text-cyan-400">clear</span> - Reset terminal view</div>
          </div>
        );
        break;

      case "whoami":
        response = (
          <p className="text-zinc-300 text-xs leading-relaxed">
            {PORTFOLIO_CONFIG.developer.name} — {PORTFOLIO_CONFIG.developer.title}.
            Specializing in high-throughput database internals, cloud infrastructure, and enterprise software engineering.
          </p>
        );
        break;

      case "skills":
        response = (
          <div className="flex flex-wrap gap-1.5 mt-1">
            {PORTFOLIO_CONFIG.developer.specialties.map((s, idx) => (
              <span key={idx} className="bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded text-[11px]">
                {s}
              </span>
            ))}
          </div>
        );
        break;

      case "tracks":
        response = (
          <div className="text-xs text-zinc-300 space-y-1">
            <p className="text-amber-400 font-medium">Available Resume Tracks:</p>
            <p>1. [DB & Distributed Systems] — Sharding, SQL Proxy Engine, Consensus</p>
            <p>2. [Cloud & DevOps] — AWS Architecture, Docker, Terraform</p>
            <p>3. [Full-Stack SE] — Java, Next.js, PostgreSQL, gRPC APIs</p>
          </div>
        );
        break;

      case "clear":
        setHistory([]);
        return;

      default:
        response = <p className="text-rose-400 text-xs">Command not found: '{cmdStr}'. Type 'help' for options.</p>;
    }

    setHistory((prev) => [...prev, { command: cmdStr, output: response }]);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    handleCommand(input);
    setInput("");
  };

  return (
    <div className="w-full max-w-2xl bg-zinc-950/80 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden shadow-2xl shadow-indigo-950/20 font-mono text-sm">
      {/* Terminal Bar */}
      <div className="bg-zinc-900/90 px-4 py-2.5 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-rose-500/80" />
          <div className="w-3 h-3 rounded-full bg-amber-500/80" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
          <span className="ml-2 text-xs text-zinc-400 flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-cyan-400" /> sarthak@system:~
          </span>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          <ShieldCheck className="w-3 h-3" /> Online
        </div>
      </div>

      {/* History */}
      <div className="p-4 h-56 overflow-y-auto space-y-3 scrollbar-thin scrollbar-thumb-zinc-800">
        {history.map((item, idx) => (
          <div key={idx} className="space-y-1">
            {item.command && (
              <div className="flex items-center gap-2 text-zinc-400 text-xs">
                <span className="text-emerald-400">&gt;</span>
                <span className="text-zinc-100">{item.command}</span>
              </div>
            )}
            <div>{item.output}</div>
          </div>
        ))}
        <div ref={terminalEndRef} />
      </div>

      {/* Action Chips */}
      <div className="px-4 py-2 bg-zinc-900/40 border-t border-white/5 flex gap-2 overflow-x-auto text-xs">
        {["help", "whoami", "skills", "tracks", "clear"].map((cmd) => (
          <button
            key={cmd}
            onClick={() => handleCommand(cmd)}
            className="px-2.5 py-1 bg-zinc-800/60 hover:bg-zinc-700/60 text-zinc-300 rounded border border-white/5 transition-colors text-[11px]"
          >
            ${cmd}
          </button>
        ))}
      </div>

      {/* Input */}
      <form onSubmit={onSubmit} className="p-3 bg-zinc-900/80 border-t border-white/5 flex items-center gap-2">
        <span className="text-emerald-400 font-bold">&gt;</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a command (e.g. 'skills')..."
          className="w-full bg-transparent border-none outline-none text-zinc-100 text-xs placeholder:text-zinc-600"
        />
        <button type="submit" className="text-zinc-500 hover:text-cyan-400 transition-colors">
          <CornerDownLeft className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}