"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import ProjectHomepagePreview from "@/components/ProjectHomepagePreview";
import {
  PLATFORM_LABELS,
  type ProjectPlatform,
  type ResolvedProjectItem,
} from "@/data/projects";

type FilterTab = "all" | ProjectPlatform;

const FILTER_TABS: { id: FilterTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "shopify", label: PLATFORM_LABELS.shopify },
  { id: "custom", label: PLATFORM_LABELS.custom },
];

function ProjectCover({ project }: { project: ResolvedProjectItem }) {
  return (
    <div
      className="p-3 sm:p-4"
      style={{ backgroundColor: project.surface, color: project.accent }}
    >
      <div className="overflow-hidden rounded-lg border border-white/15 bg-[#101010] shadow-lg">
        <div
          aria-hidden="true"
          className="flex items-center justify-between gap-3 border-b border-white/10 px-3 py-2.5 font-mono text-[10px] text-white/65"
        >
          <span className="flex gap-1">
            <span
              className="size-1.5 rounded-full bg-current opacity-80"
              style={{ color: project.accent }}
            />
            <span className="size-1.5 rounded-full bg-white/20" />
            <span className="size-1.5 rounded-full bg-white/20" />
          </span>
          <span>{project.domain}</span>
          <span className="text-white/40">{project.id}</span>
        </div>
        {project.screenshot ? (
          <ProjectHomepagePreview src={project.screenshot} name={project.name} />
        ) : (
          <div
            aria-hidden="true"
            className="project-homepage-preview relative isolate flex flex-col justify-center overflow-hidden px-5 sm:px-8"
            style={{ backgroundColor: project.surface }}
          >
            <div className="absolute inset-0 -z-10 opacity-20 [background-image:linear-gradient(currentColor_1px,transparent_1px),linear-gradient(90deg,currentColor_1px,transparent_1px)] [background-size:32px_32px] [mask-image:linear-gradient(to_bottom_left,#000,transparent_70%)]" />
            <div className="absolute -right-16 -bottom-28 -z-10 size-64 rounded-full border border-current opacity-25" />
            <span className="font-mono text-[10px] tracking-[0.18em] uppercase">
              {project.category}
            </span>
            <span className="mt-3 text-[clamp(1.9rem,4.4vw,4rem)] leading-[0.95] font-black tracking-tighter">
              {project.name}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProjectsGallery({
  projects,
}: {
  projects: ResolvedProjectItem[];
}) {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [hasInteracted, setHasInteracted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const counts: Record<FilterTab, number> = {
    all: projects.length,
    shopify: projects.filter((project) => project.platform === "shopify").length,
    custom: projects.filter((project) => project.platform === "custom").length,
  };

  const filteredProjects =
    activeTab === "all"
      ? projects
      : projects.filter((project) => project.platform === activeTab);

  const handleTabSelect = (tab: FilterTab) => {
    setHasInteracted(true);
    setActiveTab(tab);
  };

  return (
    <>
      <div className="mb-8 flex flex-col gap-4 border-y border-white/10 py-4 sm:flex-row sm:items-center sm:justify-between md:mb-10">
        <div
          role="tablist"
          aria-label="Filter portfolio projects by build type"
          className="flex flex-wrap items-center gap-2"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="projects-grid"
                onClick={() => handleTabSelect(tab.id)}
                className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-all ${
                  isActive
                    ? "border-[#ff8c00] bg-[#ff8c00] font-semibold text-black shadow-[0_0_24px_rgba(255,140,0,0.22)]"
                    : "border-white/15 bg-[#101010] text-white/75 hover:border-white/35 hover:text-white"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] leading-none ${
                    isActive
                      ? "bg-black/15 text-black"
                      : "bg-white/10 text-white/60"
                  }`}
                >
                  {counts[tab.id]}
                </span>
              </button>
            );
          })}
        </div>

        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">
          Showing {filteredProjects.length} featured{" "}
          {activeTab === "all" ? "websites" : `${PLATFORM_LABELS[activeTab]} builds`} · many more
        </p>
      </div>

      {filteredProjects.length === 0 ? (
        <div
          id="projects-grid"
          role="tabpanel"
          className="rounded-xl border border-dashed border-white/15 bg-[#101010] px-6 py-14 text-center"
        >
          <p className="text-base font-medium text-white">
            No {activeTab === "all" ? "" : `${PLATFORM_LABELS[activeTab]} `}projects added yet.
          </p>
          <p className="mt-2 text-sm text-white/55">
            Switch to another tab to view available websites.
          </p>
        </div>
      ) : (
        <div
          id="projects-grid"
          role="tabpanel"
          className="grid gap-5 md:grid-cols-2"
        >
          {filteredProjects.map((project, index) => {
            const isShopify = project.platform === "shopify";

            return (
              <motion.article
                id={`project-${project.id}`}
                key={`${activeTab}-${project.id}`}
                data-scroll-reveal={index % 2 === 1 ? "second" : ""}
                initial={
                  hasInteracted && !prefersReducedMotion
                    ? { opacity: 0, y: 14 }
                    : false
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.28,
                  delay: hasInteracted ? Math.min(index * 0.05, 0.2) : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="project-card flex scroll-mt-24 flex-col overflow-hidden rounded-xl border border-white/10 bg-[#101010] transition-colors hover:border-[#ff8c00]/40"
              >
                <ProjectCover project={project} />
                <div className="flex flex-1 flex-col p-5 sm:p-7">
                  <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                      {project.category}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] ${
                        isShopify
                          ? "border-[#95bf47]/35 bg-[#95bf47]/10 text-[#b7e266]"
                          : "border-[#ff8c00]/35 bg-[#ff8c00]/10 text-[#ff8c00]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`size-1.5 rounded-full ${
                          isShopify ? "bg-[#95bf47]" : "bg-[#ff8c00]"
                        }`}
                      />
                      {PLATFORM_LABELS[project.platform]}
                    </span>
                  </div>

                  <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">
                    {project.name}
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/70">
                    {project.summary}
                  </p>
                  {project.highlights.length > 0 && (
                    <ul
                      aria-label="Website features"
                      className="mt-4 flex flex-wrap gap-2"
                    >
                      {project.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="rounded-full border border-white/15 px-2.5 py-1 text-[11px] text-white/75"
                        >
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-auto pt-5">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.name} website (opens in a new tab)`}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-sm font-medium text-white transition-colors hover:border-[#ff8c00] hover:text-[#ff8c00]"
                    >
                      Visit website <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-white/10 bg-[#101010] px-5 py-5 sm:flex-row sm:items-center sm:px-7">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#ff8c00]">
            + Many more projects
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-white/70">
            {activeTab === "shopify"
              ? "These are a few featured Shopify storefronts — along with many more custom themes, D2C stores, and Liquid builds."
              : activeTab === "custom"
                ? "These are a few featured custom-coded MERN websites — plus many more full-stack web apps, portals, and client sites."
                : "These are selected highlights from my work — along with many more Shopify storefronts and custom-coded MERN websites."}
          </p>
        </div>
        <Link
          href="/#contact"
          className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border border-white/15 px-4 text-xs font-mono uppercase tracking-[0.12em] text-white transition-colors hover:border-[#ff8c00] hover:text-[#ff8c00]"
        >
          Discuss a project <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}
