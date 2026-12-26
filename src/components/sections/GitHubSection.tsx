"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  GitFork,
  Star,
  BookMarked,
  Users,
  Calendar,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import {
  PROFILE,
  FALLBACK_REPOS,
  PROJECTS,
  LANGUAGE_COLORS,
  type GitHubRepoSnapshot,
} from "@/data/portfolio";
import { formatRelativeDate } from "@/lib/utils";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

interface GitHubUserLive {
  public_repos: number;
  followers: number;
  following: number;
}

import { ContributionCalendar } from "./ContributionCalendar";

export function GitHubSection() {
  const [userStats, setUserStats] = useState<GitHubUserLive>({
    public_repos: PROFILE.githubStatsSnapshot.publicRepos,
    followers: PROFILE.githubStatsSnapshot.followers,
    following: PROFILE.githubStatsSnapshot.following,
  });
  const [repos, setRepos] = useState<GitHubRepoSnapshot[]>(FALLBACK_REPOS);
  const [liveLoaded, setLiveLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch(`https://api.github.com/users/${PROFILE.handle}`).then((r) =>
        r.ok ? r.json() : null
      ),
      fetch(
        `https://api.github.com/users/${PROFILE.handle}/repos?sort=pushed&per_page=100`
      ).then((r) => (r.ok ? r.json() : null)),
    ])
      .then(([user, repoList]) => {
        if (!active || !Array.isArray(repoList)) return;
        if (user && typeof user.public_repos === "number") {
          setUserStats({
            public_repos: user.public_repos,
            followers: user.followers,
            following: user.following,
          });
          setRepos(repoList);
          setLiveLoaded(true);
        }
      })
      .catch(() => {
        // Keep verified fallback snapshot seamlessly
      });
    return () => {
      active = false;
    };
  }, []);

  const langBreakdown = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const repo of repos) {
      const name = repo.language || "Other";
      counts[name] = (counts[name] || 0) + 1;
    }
    return Object.entries(counts).map(([name, count]) => ({
      name, pct: Math.round(count * 100 / repos.length),
      color: LANGUAGE_COLORS[name] || "var(--accent)"
    }));
  }, [repos]);

  return (
    <section id="github" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-14">
          <SectionHeader
            eyebrow="Open Source"
            title="GitHub activity"
            accent="."
            subtitle={liveLoaded ? "Recent repositories and contributions" : "Saved profile and repository data"}
            className="mb-0 md:mb-0"
          />

          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full glass-panel text-xs font-semibold text-[var(--ink)] hover:border-red-500/50 transition-colors w-fit shrink-0"
          >
            <FaGithub className="w-4 h-4 text-red-500" />
            <span>@{PROFILE.handle}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[var(--ink-muted)] group-hover:text-red-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Stat Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mb-6">
          {[
            {
              label: "Public Repos",
              value: userStats.public_repos,
              icon: <BookMarked className="w-4 h-4 text-red-500" />,
            },
            {
              label: "Followers",
              value: userStats.followers,
              icon: <Users className="w-4 h-4 text-red-500" />,
            },
            {
              label: userStats.public_repos > repos.length ? "Stars in recent repos" : "Stars Earned",
              value: repos.reduce((sum, repo) => sum + repo.stargazers_count, 0),
              icon: <Star className="w-4 h-4 text-red-400" />,
            },
            {
              label: "Joined GitHub",
              value: PROFILE.githubStatsSnapshot.activeSince,
              icon: <Calendar className="w-4 h-4 text-red-500" />,
            },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <SpotlightCard className="p-5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-2xl font-bold tracking-tight tabular-nums text-[var(--ink)]">
                    {stat.value}
                  </p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/12 border border-red-500/20">
                  {stat.icon}
                </span>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Heatmap + Language Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            className="min-w-0 lg:col-span-8"
          >
            <SpotlightCard className="p-6 h-full">
              <ContributionCalendar />
            </SpotlightCard>
          </motion.div>

          {/* Language Share Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ delay: 0.08 }}
            className="lg:col-span-4"
          >
            <SpotlightCard className="p-6 h-full flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-semibold text-[var(--ink)]">
                  Repository languages
                </h3>
                <p className="text-[11px] text-[var(--ink-muted)] mt-0.5">
                  By repository count
                </p>

                {/* Stacked Bar */}
                <div className="mt-5 h-3 w-full rounded-full overflow-hidden flex gap-0.5 bg-[var(--bg-subtle)]">
                  {langBreakdown.map((lang) => (
                    <motion.div
                      key={lang.name}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${lang.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, ease: "easeOut" }}
                      style={{ backgroundColor: lang.color }}
                      className="h-full first:rounded-l-full last:rounded-r-full"
                    />
                  ))}
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                {langBreakdown.map((lang) => (
                  <div
                    key={lang.name}
                    className="flex items-center justify-between text-xs"
                  >
                    <span className="inline-flex items-center gap-2 text-[var(--ink-secondary)] font-medium">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: lang.color }}
                      />
                      {lang.name}
                    </span>
                    <span className="font-mono tabular-nums text-[var(--ink-muted)]">
                      {lang.pct}%
                    </span>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* Selected Repositories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {repos.slice(0, 6).map((repo, idx) => (
            <motion.a
              key={repo.name}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 flex flex-col justify-between gap-4 hover:border-red-500/45 transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-[var(--ink)] group-hover:text-red-500 transition-colors truncate">
                    <BookMarked className="w-4 h-4 text-red-500 shrink-0" />
                    <span className="truncate">{repo.name}</span>
                    {repo.fork && <span className="text-xs font-normal text-[var(--ink-muted)]">Fork</span>}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[var(--ink-muted)] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-red-500" />
                </div>
                <p className="text-xs leading-relaxed text-[var(--ink-muted)] line-clamp-2">
                  {PROJECTS.find(project => project.repoUrl === repo.html_url)?.tagline ||
                    repo.description || "View code and commit history on GitHub."}
                </p>
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono text-[var(--ink-muted)] pt-3 border-t border-[var(--border)]">
                <div className="flex items-center gap-3">
                  {repo.language && (
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{
                          backgroundColor:
                            LANGUAGE_COLORS[repo.language] || "#ff4632",
                        }}
                      />
                      {repo.language}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1">
                    <Star className="w-3 h-3" />
                    {repo.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="w-3 h-3" />
                    {repo.forks_count}
                  </span>
                </div>
                <span>{formatRelativeDate(repo.pushed_at)}</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
