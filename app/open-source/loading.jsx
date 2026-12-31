import { PublicLoadingSkeleton } from "@/components/landing/PublicLoadingSkeleton";
import "./open-source.css";

// No page heading: the incoming page owns the single h1. Same scoped palette
// as the real page so the skeleton does not flash the wrong theme.
export default function Loading() {
  return (
    <div className="loom-projects min-h-screen" aria-busy="true" aria-live="polite">
      <span className="sr-only" role="status">
        Loading projects.
      </span>
      <PublicLoadingSkeleton cards={1} />
    </div>
  );
}
