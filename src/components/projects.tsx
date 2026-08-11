import { Section } from "@/components/section";
import { projects } from "@/lib/data";

export function Projects() {
  return (
    <Section id="projects" index="02" title="Projects" eyebrow="Selected">
      <div className="grid gap-5">
        {projects.map((project, index) => (
          <article
            key={project.name}
            className="theme-surface group grid gap-6 rounded-3xl border border-border bg-surface p-6 transition-transform duration-500 hover:-translate-y-1 sm:p-8 md:grid-cols-[5rem_1fr]"
          >
            <p className="font-mono text-xs tracking-[0.22em] text-muted">
              {String(index + 1).padStart(2, "0")}
            </p>
            <div>
              <h3 className="text-2xl font-semibold tracking-tight">{project.name}</h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border px-3 py-1 text-xs text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
