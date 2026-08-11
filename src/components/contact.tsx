import { Section } from "@/components/section";
import { ContactForm } from "@/components/contact-form";
import { profile } from "@/lib/data";

export function Contact() {
  return (
    <Section id="contact" index="05" title="Contact" eyebrow="Say hello">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <p className="max-w-md text-base leading-relaxed text-muted">
          Have a role, project, or question? Send a message and it will land straight in my inbox at{" "}
          <a href={`mailto:${profile.email}`} className="text-foreground underline underline-offset-4">
            {profile.email}
          </a>
          .
        </p>
        <ContactForm />
      </div>
    </Section>
  );
}
