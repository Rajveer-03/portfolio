import { Section } from "@/components/section";
import { skills, education, achievements } from "@/lib/data";

export function Skills() {
  return (
    <Section id="skills" index="03" title="Skills" eyebrow="Stack">
      <div className="grid gap-8 sm:grid-cols-2">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category} className="border-t border-border pt-5">
            <h3 className="text-sm font-semibold tracking-tight">{category}</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 grid gap-12 border-t border-border pt-12 md:grid-cols-2">
        <div>
          <h3 className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted">Education</h3>
          <div className="mt-5 space-y-6">
            {education.map((edu) => (
              <div key={edu.degree}>
                <p className="font-medium">{edu.degree}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {edu.school} · {edu.period} · {edu.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted">Achievements</h3>
          <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted">
            {achievements.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
