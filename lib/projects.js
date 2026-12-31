// Public project showcase registry for /open-source.
//
// Every entry describes something LOOM is actually building. Keep the claims
// checkable: link only to a live demo or repository that exists, and never
// claim a licence, release, or feature the project cannot prove. The artwork
// is a real screenshot of the running project, not mock data.
export const PUBLIC_PROJECTS = Object.freeze([
  Object.freeze({
    slug: "overlay",
    name: "OVERLAY",
    subtitle: "Personal Web Experience Engine",
    status: "In development",
    summary:
      "A local-first, user-controlled browser personalization and accessibility adaptation project.",
    description:
      "OVERLAY sits between you and the web. Adjust type, spacing, contrast and motion on the sites you already read while your settings stay on your device, and reset any page in one click.",
    note: "The project repository contains its architecture and development instructions.",
    stack: Object.freeze(["React", "TypeScript", "WXT", "Chrome MV3"]),
    image: "/projects/overlay-demo.jpg",
    imageAlt:
      "OVERLAY homepage: a dark page with the giant orange headline “The web. Your rules.” and a Make the web yours button.",
    liveUrl: "https://homepage-liard-xi.vercel.app/",
    sourceUrl: "https://github.com/L-OO-M/OVERLAY"
  })
]);
