import { PublicLoadingSkeleton } from "@/components/landing/PublicLoadingSkeleton";

// No page heading: the incoming page owns the single h1.
export default function Loading() {
  return (
    <div
      className="min-h-screen w-full"
      style={{ backgroundColor: "var(--bg)", color: "var(--text)" }}
      aria-busy="true"
      aria-live="polite"
    >
      <span className="sr-only" role="status">
        Loading projects.
      </span>
      <PublicLoadingSkeleton cards={2} />
    </div>
  );
}
