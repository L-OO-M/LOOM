import { ArrowUpRight } from "lucide-react";
import { CHAPTER_EVENTS_ARCHIVE } from "@/lib/chapter-events";
import { TYPE_LABEL } from "@/lib/events";
import { SITE_SOCIAL } from "@/lib/site";

/* Static archive of chapter events already run, recorded from the public
   Instagram posts. Sits beside the live calendar so past events are visible
   on the site instead of only in a social feed. */

const TONES = new Set(["talk", "workshop", "hackathon", "contest"]);

function toneFor(type) {
  if (TONES.has(type)) return type;
  return type === "mentoring" ? "workshop" : "contest";
}

function ArchiveEvent({ event }) {
  const date = [event.dateLabel, event.timeLabel].filter(Boolean).join(" · ");
  return (
    <li>
      <article className={`events-archive-card events-card--${toneFor(event.type)} events-surface-grid`}>
        <div className="events-archive-top">
          <span className="events-type-badge">
            <i />
            {TYPE_LABEL[event.type] || "Event"}
          </span>
          <span className="events-archive-dot" aria-hidden="true" />
        </div>
        <h3>{event.title}</h3>
        <p className="events-archive-description">{event.summary}</p>
        <dl className="events-archive-facts">
          <dt>When</dt>
          <dd>{date}</dd>
          {event.venue && (
            <>
              <dt>Where</dt>
              <dd>{event.venue}</dd>
            </>
          )}
          {event.speaker && (
            <>
              <dt>Speaker</dt>
              <dd>{event.speaker}</dd>
            </>
          )}
        </dl>
        <a
          className="events-archive-link"
          href={event.instagramUrl}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`See the post for ${event.title} on Instagram`}
        >
          See the post
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </article>
    </li>
  );
}

export function EventsArchive() {
  const events = CHAPTER_EVENTS_ARCHIVE;
  if (!events.length) return null;
  return (
    <section id="archive" className="events-wrap events-archive" aria-labelledby="archive-title">
      <div className="events-section-heading">
        <span className="events-section-label">Archive</span>
        <h2 id="archive-title">What we&apos;ve already run</h2>
        <p>
          Workshops, hackathons and sessions this chapter has hosted, recorded
          from our public Instagram. Dates, times and venues are shown as the
          posts published them.
        </p>
      </div>
      <ol className="events-archive-grid">
        {events.map((event) => (
          <ArchiveEvent key={event.slug} event={event} />
        ))}
      </ol>
      <p className="events-archive-note">
        Photos and recaps from these events live on{" "}
        <a href={SITE_SOCIAL.instagram} target="_blank" rel="noreferrer noopener">
          Instagram
        </a>
        .
      </p>
    </section>
  );
}
