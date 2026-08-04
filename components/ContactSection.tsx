// components/ContactSection.tsx
"use client";

import { useState } from "react";
import { PORTFOLIO_CONFIG } from "@/config/portfolio.config";
import { Send, Copy, Check, Terminal, Mail, MessageSquare } from "lucide-react";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_CONFIG.developer.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  return (
    <section className="relative z-10 max-w-4xl mx-auto px-4 py-20">
      <div className="bg-zinc-950/80 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
        {/* Ambient Glow */}
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start relative z-10">
          
          {/* Left Column: Direct Info */}
          <div className="space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono mb-3">
                <Terminal className="w-3.5 h-3.5" /> Initiate Connection
              </div>
              <h2 className="text-3xl font-bold text-white tracking-tight">Let's Build Together</h2>
              <p className="text-zinc-400 text-xs sm:text-sm mt-2 leading-relaxed">
                Whether discussing high-throughput database design, cloud infrastructure opportunities, or collaborative software engineering, reach out directly.
              </p>
            </div>

            {/* Quick Email Copy Box */}
            <div className="p-4 bg-zinc-900/80 border border-white/5 rounded-xl space-y-2">
              <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider block">
                Direct Contact Address
              </span>
              <div className="flex items-center justify-between gap-2 bg-black/50 p-2.5 rounded-lg border border-white/5">
                <div className="flex items-center gap-2 text-xs text-cyan-300 font-mono truncate">
                  <Mail className="w-4 h-4 text-zinc-500 shrink-0" />
                  <span>{PORTFOLIO_CONFIG.developer.email}</span>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-1.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors shrink-0 text-xs font-mono flex items-center gap-1"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="bg-zinc-900/60 border border-white/5 p-5 rounded-xl">
            {submitted ? (
              <div className="text-center py-12 space-y-3">
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <Check className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">Transmission Received</h3>
                <p className="text-xs text-zinc-400 font-mono">
                  Thank you for reaching out. I will respond to your message shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-mono text-zinc-400 block mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Mercer"
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-cyan-400 font-mono"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-zinc-400 block mb-1">Your Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@example.com"
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-cyan-400 font-mono"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-zinc-400 block mb-1">Message</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your inquiry or project details..."
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-cyan-400 font-mono resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyan-500/20"
                >
                  <Send className="w-3.5 h-3.5" /> Send Message
                </button>
              </form>
            )}
          </div>

        </div>
      </div>

      {/* Footer Disclaimer */}
      <footer className="mt-16 text-center border-t border-white/5 pt-8 text-xs text-zinc-600 font-mono">
        <p>© {new Date().getFullYear()} Sarthak Mushrif. Built with Next.js, GSAP, Lenis & Tailwind CSS.</p>
      </footer>
    </section>
  );
}