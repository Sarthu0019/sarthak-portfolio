// components/GithubExplorer.tsx
"use client";

import { useEffect, useState } from "react";
import { PORTFOLIO_CONFIG } from "@/config/portfolio.config";
import { FolderGit2, Star, GitFork, Search, ExternalLink, Code2 } from "lucide-react";

interface Repo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  updated_at: string;
}

export default function GithubExplorer() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const res = await fetch(
          `https://api.github.com/users/${PORTFOLIO_CONFIG.developer.githubUsername}/repos?sort=updated&per_page=12`
        );
        if (res.ok) {
          const data = await res.json();
          setRepos(data);
        }
      } catch (e) {
        console.error("Failed to fetch GitHub repos", e);
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  const filteredRepos = repos.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase()) ||
    (r.description && r.description.toLowerCase().includes(search.toLowerCase())) ||
    (r.language && r.language.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <section className="relative z-10 max-w-6xl mx-auto px-4 py-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-mono mb-2">
            <FolderGit2 className="w-3.5 h-3.5" /> Public Repositories
          </div>
          <h2 className="text-3xl font-bold text-white tracking-tight">GitHub Code Explorer</h2>
        </div>

        {/* Search Bar */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search repositories..."
            className="w-full bg-zinc-900/80 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-cyan-400 font-mono"
          />
        </div>
      </div>

      {/* Loading state */}
      {loading ? (
        <div className="text-center py-12 text-zinc-500 font-mono text-xs animate-pulse">
          Fetching live repositories from GitHub API...
        </div>
      ) : (
        /* Repo Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredRepos.length > 0 ? (
            filteredRepos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-zinc-950/70 border border-white/5 hover:border-cyan-500/30 p-5 rounded-xl transition-all hover:-translate-y-1 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-bold text-zinc-100 group-hover:text-cyan-400 transition-colors font-mono truncate">
                      {repo.name}
                    </h3>
                    <ExternalLink className="w-3.5 h-3.5 text-zinc-600 group-hover:text-cyan-400 transition-colors shrink-0" />
                  </div>
                  <p className="text-zinc-400 text-xs line-clamp-2 mb-4 leading-relaxed">
                    {repo.description || "No description provided."}
                  </p>
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 pt-3 border-t border-white/5">
                  <div className="flex items-center gap-1 text-indigo-300">
                    <Code2 className="w-3 h-3" />
                    <span>{repo.language || "Plain"}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-400" /> {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="w-3 h-3" /> {repo.forks_count}
                    </span>
                  </div>
                </div>
              </a>
            ))
          ) : (
            <div className="col-span-full text-center py-12 text-zinc-500 font-mono text-xs">
              No repositories found matching "{search}".
            </div>
          )}
        </div>
      )}
    </section>
  );
}