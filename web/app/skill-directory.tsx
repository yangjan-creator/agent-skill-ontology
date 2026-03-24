"use client";

import { useState } from "react";
import type { Skill } from "@/lib/registry";

const DIMENSIONS = ["all", "core", "cognitive", "actionable", "templates", "personas"] as const;
type Filter = (typeof DIMENSIONS)[number];

const DIMENSION_META: Record<string, { label: string; icon: string; color: string }> = {
  core: { label: "Core", icon: "⚙️", color: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
  cognitive: { label: "Cognitive", icon: "🧠", color: "bg-purple-500/20 text-purple-400 border-purple-500/30" },
  actionable: { label: "Actionable", icon: "🛠️", color: "bg-green-500/20 text-green-400 border-green-500/30" },
  templates: { label: "Templates", icon: "📋", color: "bg-amber-500/20 text-amber-400 border-amber-500/30" },
  personas: { label: "Personas", icon: "🎭", color: "bg-pink-500/20 text-pink-400 border-pink-500/30" },
};

const STATUS_STYLE: Record<string, string> = {
  stable: "bg-emerald-500/20 text-emerald-400",
  alpha: "bg-sky-500/20 text-sky-400",
  draft: "bg-yellow-500/20 text-yellow-400",
  wanted: "bg-gray-500/20 text-gray-400",
};

export function SkillDirectory({ skills }: { skills: Skill[] }) {
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = filter === "all" ? skills : skills.filter((s) => s.dimension === filter);

  const counts = skills.reduce<Record<string, number>>((acc, s) => {
    acc[s.dimension] = (acc[s.dimension] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight mb-2">
          Agent Skill Ontology
        </h1>
        <p className="text-gray-400 text-lg">
          The 5-Dimensional Skill Architecture for Autonomous AI Agents
        </p>
      </header>

      {/* Dimension filter tabs */}
      <nav className="flex flex-wrap justify-center gap-2 mb-10">
        {DIMENSIONS.map((dim) => {
          const isActive = filter === dim;
          const meta = dim === "all" ? null : DIMENSION_META[dim];
          return (
            <button
              key={dim}
              onClick={() => setFilter(dim)}
              className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                isActive
                  ? "bg-white/10 border-white/20 text-white"
                  : "bg-gray-900 border-gray-800 text-gray-400 hover:border-gray-600 hover:text-gray-200"
              }`}
            >
              {meta ? `${meta.icon} ${meta.label}` : "All"}
              <span className="ml-1.5 text-xs opacity-60">
                {dim === "all" ? skills.length : counts[dim] || 0}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Skill grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((skill) => {
          const meta = DIMENSION_META[skill.dimension];
          return (
            <article
              key={skill.id}
              className="rounded-xl border border-gray-800 bg-gray-900/60 p-5 flex flex-col gap-3 hover:border-gray-600 transition-colors"
            >
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-semibold text-base leading-tight">{skill.name}</h2>
                <span className={`text-xs px-2 py-0.5 rounded-full shrink-0 ${STATUS_STYLE[skill.status]}`}>
                  {skill.status}
                </span>
              </div>

              <p className="text-sm text-gray-400 leading-relaxed flex-1">
                {skill.description}
              </p>

              <div className="flex items-center gap-2 mt-auto">
                <span className={`text-xs px-2 py-0.5 rounded border ${meta.color}`}>
                  {meta.icon} {meta.label}
                </span>
                {skill.dependencies && skill.dependencies.length > 0 && (
                  <span className="text-xs text-gray-500">
                    deps: {skill.dependencies.join(", ")}
                  </span>
                )}
              </div>

              {skill.github_url && (
                <a
                  href={skill.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-blue-400 hover:text-blue-300 truncate"
                >
                  {skill.github_url}
                </a>
              )}
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-gray-500 py-16">No skills in this dimension yet.</p>
      )}

      <footer className="text-center text-gray-600 text-xs mt-16">
        Agent Skill Ontology &mdash; OpenClaw Community
      </footer>
    </div>
  );
}
