import { Section } from "@/components/section";
import { getMediumPosts } from "@/lib/medium";
import { profile } from "@/lib/data";

export async function Writing() {
  const posts = await getMediumPosts();

  return (
    <Section id="writing" index="04" title="Writing" eyebrow="Notes">
      {posts.length === 0 ? (
        <p className="text-sm text-muted">
          Read my latest posts on{" "}
          <a href={profile.medium} target="_blank" rel="noopener noreferrer" className="underline">
            Medium
          </a>
          .
        </p>
      ) : (
        <ul>
          {posts.map((post) => (
            <li key={post.link} className="border-t border-border">
              <a
                href={post.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-2 py-6 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <span className="text-lg font-medium tracking-tight transition-colors group-hover:text-accent">
                  {post.title}
                </span>
                {post.pubDate && (
                  <span className="shrink-0 font-mono text-xs tracking-[0.14em] text-muted">
                    {new Date(post.pubDate).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                )}
              </a>
            </li>
          ))}
          <li className="border-t border-border pt-6">
            <a
              href={profile.medium}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted underline-offset-4 hover:text-foreground hover:underline"
            >
              View all posts on Medium →
            </a>
          </li>
        </ul>
      )}
    </Section>
  );
}
