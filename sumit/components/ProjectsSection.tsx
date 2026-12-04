import { existsSync } from "node:fs";
import { join } from "node:path";
import ProjectsGallery from "@/components/ProjectsGallery";
import { projects, type ResolvedProjectItem } from "@/data/projects";

function resolveScreenshot(preview: string): string | null {
  return (
    ["webp", "png", "jpg"]
      .map((extension) => `/images/projects/${preview}.${extension}`)
      .find((path) => existsSync(join(process.cwd(), "public", path))) ?? null
  );
}

export default function ProjectsSection({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  const resolvedProjects: ResolvedProjectItem[] = projects.map((project) => ({
    ...project,
    screenshot: resolveScreenshot(project.preview),
  }));

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className={`scroll-mt-24 px-6 pb-20 text-white md:px-12 md:pb-28 ${standalone ? "bg-[#080808] pt-32 md:pt-40" : "pt-8 md:pt-12"}`}
    >
      <div className="mx-auto max-w-7xl">
        <header data-scroll-reveal="" className="mb-8 flex flex-col justify-between gap-6 md:mb-10 md:flex-row md:items-end">
          <div>
            <Heading id="work-heading" className="text-[clamp(2.9rem,7vw,7rem)] leading-[0.93] font-black tracking-tighter uppercase">
              Project <span className="text-[#ff8c00]">Lab.</span>
            </Heading>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/65">
            A selection of Shopify storefronts and custom-coded websites from my portfolio. Filter by build type or explore all projects.
          </p>
        </header>

        <ProjectsGallery projects={resolvedProjects} />
      </div>
    </section>
  );
}
