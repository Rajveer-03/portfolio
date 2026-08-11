import { Section } from "@/components/section";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <Section id="experience" index="01" title="Experience" eyebrow="Career">
      <ol className="space-y-14">
        {experience.map((job) => (
          <li
            key={`${job.company}-${job.period}`}
            className="grid gap-4 border-b border-border pb-14 last:border-b-0 last:pb-0 md:grid-cols-[11rem_1fr] md:gap-10"
          >
            <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">{job.period}</p>
            <div>
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{job.role}</h3>
              <p className="mt-1 text-sm text-muted">{job.company}</p>
              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
