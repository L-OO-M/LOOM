import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { PageHero } from "@/components/landing/PageHero";
import { PublicFooter } from "@/components/landing/PublicFooter";
import { JsonLd, collectionPageSchema } from "@/components/seo/JsonLd";
import { PUBLIC_PROJECTS } from "@/lib/projects";
import { SITE_SOCIAL } from "@/lib/site";
import { canonicalFor } from "@/lib/seo";
import "./open-source.css";

// Rendered per request so the nonce-based CSP in middleware.js can stamp the
// inline bootstrap scripts. Prerendering would ship unnonced scripts.
export const dynamic = "force-dynamic";

const DESCRIPTION =
  "A collection of projects, experiments and software built by the LOOM community.";

export const metadata = {
  title: "Projects",
  description: DESCRIPTION,
  ...canonicalFor("/open-source"),
  openGraph: {
    title: "Projects | LOOM",
    description: DESCRIPTION
  }
};

export default function OpenSourcePage() {
  return (
    <main id="main" className="loom-projects w-full max-w-full overflow-x-clip">
      <JsonLd
        data={collectionPageSchema({
          name: "LOOM Projects",
          path: "/open-source",
          description: DESCRIPTION,
          items: PUBLIC_PROJECTS.map((project) => ({
            name: project.name,
            url: project.liveUrl || project.sourceUrl
          }))
        })}
      />
      <PageHero kicker="LOOM / PROJECTS" title="Built in the open." lede={DESCRIPTION} />

      <section className="projects-body" aria-labelledby="projects-index-heading">
        <div className="projects-wrap">
          <div className="projects-intro">
            <p className="kicker">The work</p>
            <h2 id="projects-index-heading" className="font-display projects-heading">
              Things we are making.
            </h2>
            <p className="projects-lede">
              We learn by building. This is where LOOM projects live in public —
              each with what it is, how it was built, and where to try it or read
              the source.
            </p>
          </div>

          <div className="projects-list">
            {PUBLIC_PROJECTS.map((project, index) => (
              <article
                key={project.slug}
                id={project.slug}
                className="project-entry"
                aria-labelledby={`project-${project.slug}`}
              >
                <div className="project-meta">
                  <span>
                    {String(index + 1).padStart(2, "0")} —{" "}
                    {index === 0 ? "Featured project" : "Project"}
                  </span>
                  <span>{project.status}</span>
                </div>

                <div className="project-grid">
                  <header className="project-title-col">
                    <h3 id={`project-${project.slug}`} className="font-display project-name">
                      {project.name}
                    </h3>
                    <p className="project-subtitle">{project.subtitle}</p>
                    {project.note && <p className="project-note">{project.note}</p>}
                  </header>

                  <div className="project-info-col">
                    <p className="project-summary">{project.summary}</p>
                    <p className="project-description">{project.description}</p>

                    <ul className="project-stack" aria-label={`${project.name} technologies`}>
                      {project.stack.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>

                    <div className="project-actions">
                      {project.liveUrl && (
                        <a
                          className="btn-ink"
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                        >
                          Live demo
                          <ArrowUpRight size={16} aria-hidden="true" />
                        </a>
                      )}
                      {project.sourceUrl && (
                        <a
                          className="btn-ghost"
                          href={project.sourceUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                        >
                          <Github size={16} aria-hidden="true" />
                          GitHub repository
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="projects-next">
            <div>
              <p className="kicker">Next up</p>
              <h2 className="font-display projects-next-title">
                More projects are taking shape.
              </h2>
              <p className="projects-next-copy">
                New projects will be added here as they are built. Follow the
                repository or join LOOM to build the next one with us.
              </p>
            </div>
            <div className="projects-next-actions">
              <Link prefetch={false} href="/register" className="btn-ink">
                Join LOOM
              </Link>
              <a
                className="btn-ghost"
                href={SITE_SOCIAL.github}
                target="_blank"
                rel="noreferrer noopener"
              >
                <Github size={16} aria-hidden="true" />
                LOOM on GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      <PublicFooter />
    </main>
  );
}
