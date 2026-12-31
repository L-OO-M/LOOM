import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Github } from "lucide-react";
import { PublicFooter } from "@/components/landing/PublicFooter";
import { JsonLd, collectionPageSchema } from "@/components/seo/JsonLd";
import { PUBLIC_PROJECTS } from "@/lib/projects";
import { SITE_SOCIAL } from "@/lib/site";
import { canonicalFor } from "@/lib/seo";
import { ProjectTicker } from "./_components/ProjectTicker";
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
    <>
      <main id="main" className="loom-projects">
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

        <section className="projects-hero" aria-labelledby="projects-title">
          <div className="projects-wrap">
            <p className="projects-kicker">LOOM / OPEN SOURCE</p>
            <h1 id="projects-title" className="projects-title">
              Built in the{" "}
              <span className="projects-title-accent">open.</span>
            </h1>
            <p className="projects-lede">{DESCRIPTION}</p>
            <p className="projects-lede projects-lede--second">
              We learn by building. This is where LOOM projects live in public —
              each with what it is, how it was built, and where to try it or
              read the source.
            </p>
            <div className="projects-hero-meta">
              <span className="projects-pill">
                <i aria-hidden="true" />
                {PUBLIC_PROJECTS.length}{" "}
                {PUBLIC_PROJECTS.length === 1 ? "project" : "projects"} in the open
              </span>
              <a className="projects-jump" href="#work">
                See the work
                <ArrowDown size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <div className="projects-ticker-band">
          <ProjectTicker>Open code. Open process. Open to everyone.</ProjectTicker>
        </div>

        <section id="work" className="projects-work" aria-labelledby="projects-work-title">
          <div className="projects-wrap">
            <div className="projects-thread-head">
              <p className="projects-eyebrow">Thread 01</p>
              <h2 id="projects-work-title">Projects in the open</h2>
              <p>
                Everything we ship gets a real home here — a live build you can
                try, a repository you can read, and a clear note on where it
                stands.
              </p>
            </div>

            <div className="projects-list">
              {PUBLIC_PROJECTS.map((project, index) => (
                <article
                  key={project.slug}
                  id={project.slug}
                  className="project-card"
                  aria-labelledby={`project-${project.slug}`}
                >
                  {project.image && (
                    <figure className="project-card-media">
                      <Image
                        src={project.image}
                        alt={project.imageAlt || `${project.name} preview`}
                        width={1440}
                        height={900}
                        sizes="(max-width: 720px) 92vw, 1056px"
                      />
                    </figure>
                  )}

                  <div className="project-card-body">
                    <div className="project-card-head">
                      <span className="project-badge">
                        <i aria-hidden="true" />
                        Project {String(index + 1).padStart(2, "0")} · {project.status}
                      </span>
                      <h3 id={`project-${project.slug}`} className="project-card-name">
                        {project.name}
                      </h3>
                      <p className="project-card-subtitle">{project.subtitle}</p>
                    </div>

                    <div className="project-card-detail">
                      <p className="project-card-summary">{project.summary}</p>
                      <p className="project-card-description">{project.description}</p>

                      <div className="project-card-tech">
                        <span className="project-card-label">Built with</span>
                        <ul aria-label={`${project.name} technologies`}>
                          {project.stack.map((tech) => (
                            <li key={tech}>{tech}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="project-card-actions">
                        {project.liveUrl && (
                          <a
                            className="projects-btn projects-btn--primary"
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
                            className="projects-btn"
                            href={project.sourceUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                          >
                            <Github size={16} aria-hidden="true" />
                            GitHub repository
                          </a>
                        )}
                      </div>

                      {project.note && <p className="project-card-note">{project.note}</p>}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="projects-next" aria-labelledby="projects-next-title">
          <div className="projects-wrap">
            <div className="projects-next-panel">
              <div>
                <p className="projects-eyebrow">Thread 02</p>
                <h2 id="projects-next-title">More projects are taking shape.</h2>
                <p className="projects-next-copy">
                  New projects will be added here as they are built. Follow the
                  repository or join LOOM to build the next one with us.
                </p>
              </div>
              <div className="projects-next-actions">
                <Link prefetch={false} href="/register" className="projects-btn projects-btn--primary">
                  Join LOOM
                </Link>
                <a
                  className="projects-btn"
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
      </main>
      <PublicFooter />
    </>
  );
}
