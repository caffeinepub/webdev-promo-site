import { useRef, useState } from "react";

const projects = [
  {
    name: "Restaurant Website",
    category: "Food & Dining",
    demo: "themeforest.net/restaurant-demo",
    demoUrl:
      "https://preview.themeforest.net/item/restaurant-food-catering-html-template/full_screen_preview/40060716",
    gradient:
      "linear-gradient(135deg, oklch(0.55 0.28 28 / 0.85), oklch(0.70 0.22 55 / 0.75), oklch(0.65 0.25 0 / 0.6))",
    accent: "oklch(0.70 0.25 28)",
    accentRaw: "0.70 0.25 28",
    badgeColor: "oklch(0.70 0.25 28 / 0.2)",
    badgeBorder: "oklch(0.70 0.25 28 / 0.4)",
    icon: "🍽️",
    tagLabel: "Food & Dining",
    navItems: ["Menu", "Reservations", "About"],
    heroTitle: "Fine Dining",
    heroSub: "Exquisite flavors, unforgettable experience",
  },
  {
    name: "Shop Website",
    category: "E-Commerce",
    demo: "themeisle.com/hestia-shop-demo",
    demoUrl: "https://demo.themeisle.com/hestia-pro/shop/",
    gradient:
      "linear-gradient(135deg, oklch(0.55 0.22 259 / 0.85), oklch(0.72 0.20 210 / 0.75), oklch(0.82 0.15 197 / 0.6))",
    accent: "oklch(0.82 0.15 197)",
    accentRaw: "0.82 0.15 197",
    badgeColor: "oklch(0.82 0.15 197 / 0.2)",
    badgeBorder: "oklch(0.82 0.15 197 / 0.4)",
    icon: "🛒",
    tagLabel: "E-Commerce",
    navItems: ["Shop", "Cart", "Account"],
    heroTitle: "Premium Store",
    heroSub: "Curated products, seamless shopping",
  },
  {
    name: "Portfolio Website",
    category: "Personal Brand",
    demo: "onepagelove.com/portfolio-demo",
    demoUrl: "https://onepagelove.com/preview/2348",
    gradient:
      "linear-gradient(135deg, oklch(0.55 0.28 305 / 0.85), oklch(0.60 0.26 280 / 0.75), oklch(0.65 0.27 305 / 0.6))",
    accent: "oklch(0.75 0.22 305)",
    accentRaw: "0.75 0.22 305",
    badgeColor: "oklch(0.75 0.22 305 / 0.2)",
    badgeBorder: "oklch(0.75 0.22 305 / 0.4)",
    icon: "🎨",
    tagLabel: "Personal Brand",
    navItems: ["Work", "About", "Contact"],
    heroTitle: "Creative Studio",
    heroSub: "Design that speaks without words",
  },
  {
    name: "Small Business Landing",
    category: "Business",
    demo: "cruip.com/mosaic-demo",
    demoUrl: "https://cruip.com/mosaic/",
    gradient:
      "linear-gradient(135deg, oklch(0.55 0.22 145 / 0.85), oklch(0.65 0.20 170 / 0.75), oklch(0.72 0.20 145 / 0.6))",
    accent: "oklch(0.72 0.20 145)",
    accentRaw: "0.72 0.20 145",
    badgeColor: "oklch(0.72 0.20 145 / 0.2)",
    badgeBorder: "oklch(0.72 0.20 145 / 0.4)",
    icon: "🏪",
    tagLabel: "Business",
    navItems: ["Services", "Pricing", "Contact"],
    heroTitle: "Grow Your Business",
    heroSub: "Modern solutions for local success",
  },
];

function MockWebsitePreview({
  project,
  hovered,
}: {
  project: (typeof projects)[0];
  hovered: boolean;
}) {
  return (
    <div
      className="absolute inset-0"
      style={{
        background: project.gradient,
        transform: hovered ? "scale(1.06)" : "scale(1)",
        transition: "transform 0.5s ease",
      }}
    >
      {/* Mock browser chrome */}
      <div
        className="px-3 py-2 flex items-center gap-1.5"
        style={{
          background: "rgba(0,0,0,0.3)",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <div
          className="w-2 h-2 rounded-full"
          style={{ background: "oklch(0.65 0.25 28)" }}
        />
        <div
          className="w-2 h-2 rounded-full"
          style={{ background: "oklch(0.72 0.20 85)" }}
        />
        <div
          className="w-2 h-2 rounded-full"
          style={{ background: "oklch(0.72 0.20 145)" }}
        />
        <div
          className="flex-1 ml-2 h-4 rounded-full flex items-center justify-center"
          style={{ background: "rgba(255,255,255,0.12)", maxWidth: 140 }}
        >
          <span style={{ fontSize: 7, color: "rgba(255,255,255,0.6)" }}>
            {project.demo}
          </span>
        </div>
      </div>

      {/* Mock nav bar */}
      <div
        className="px-4 py-2 flex items-center justify-between"
        style={{ background: "rgba(0,0,0,0.2)" }}
      >
        <div className="flex items-center gap-1.5">
          <span style={{ fontSize: 9 }}>{project.icon}</span>
          <div
            className="h-2.5 rounded"
            style={{ width: 40, background: "rgba(255,255,255,0.5)" }}
          />
        </div>
        <div className="flex gap-2">
          {project.navItems.map((item) => (
            <div
              key={item}
              className="h-2 rounded"
              style={{
                width: 24 + item.length * 2,
                background: "rgba(255,255,255,0.3)",
              }}
            />
          ))}
        </div>
        <div
          className="h-5 rounded-full px-2 flex items-center"
          style={{
            background: `oklch(${project.accentRaw} / 0.6)`,
            minWidth: 28,
          }}
        >
          <div
            className="h-1.5 rounded"
            style={{ width: 20, background: "rgba(255,255,255,0.8)" }}
          />
        </div>
      </div>

      {/* Hero section */}
      <div className="px-4 pt-3">
        <div
          className="h-4 rounded mb-1.5"
          style={{ width: "75%", background: "rgba(255,255,255,0.75)" }}
        />
        <div
          className="h-2.5 rounded mb-1"
          style={{ width: "90%", background: "rgba(255,255,255,0.35)" }}
        />
        <div
          className="h-2 rounded mb-3"
          style={{ width: "60%", background: "rgba(255,255,255,0.25)" }}
        />
        <div className="flex gap-2 mb-3">
          <div
            className="h-6 rounded-full"
            style={{
              width: 64,
              background: `oklch(${project.accentRaw} / 0.85)`,
            }}
          />
          <div
            className="h-6 rounded-full"
            style={{
              width: 52,
              background: "rgba(255,255,255,0.2)",
              border: "1px solid rgba(255,255,255,0.3)",
            }}
          />
        </div>

        {/* Content blocks */}
        <div className="flex gap-2">
          <div
            className="rounded-lg flex-1 h-12"
            style={{
              background: "rgba(255,255,255,0.1)",
              border: "1px solid rgba(255,255,255,0.15)",
            }}
          />
          <div
            className="rounded-lg flex-1 h-12"
            style={{
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          />
          <div
            className="rounded-lg flex-1 h-12"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          />
        </div>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  index,
}: { project: (typeof projects)[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="flex-shrink-0 relative group"
      style={{
        width: 300,
        transition: "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
        transform: hovered
          ? "translateY(-12px) scale(1.02)"
          : "translateY(0) scale(1)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-ocid={`portfolio.item.${index + 1}`}
    >
      {/* Animated glow behind card */}
      <div
        className="absolute -inset-0.5 rounded-2xl blur-lg"
        style={{
          background: project.gradient,
          opacity: hovered ? 0.55 : 0,
          transition: "opacity 0.4s ease",
        }}
      />

      {/* Shimmer sweep on hover */}
      <div
        className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none z-10"
        style={{ opacity: hovered ? 1 : 0, transition: "opacity 0.3s ease" }}
      >
        <div
          className="absolute top-0 -left-full h-full"
          style={{
            width: "50%",
            background:
              "linear-gradient(105deg, transparent, rgba(255,255,255,0.07), transparent)",
            transform: hovered ? "translateX(600px)" : "translateX(0)",
            transition: "transform 0.7s ease",
          }}
        />
      </div>

      {/* Card body */}
      <div
        className="relative glass rounded-2xl overflow-hidden"
        style={{
          border: `1px solid oklch(${project.accentRaw} / ${hovered ? "0.45" : "0.2"})`,
          boxShadow: hovered
            ? `0 0 0 1px oklch(${project.accentRaw} / 0.3), 0 24px 64px oklch(${project.accentRaw} / 0.25)`
            : "none",
          transition: "border-color 0.3s ease, box-shadow 0.3s ease",
        }}
      >
        {/* Preview area */}
        <div className="relative overflow-hidden" style={{ height: 220 }}>
          <MockWebsitePreview project={project} hovered={hovered} />

          {/* Live Preview badge */}
          <div
            className="absolute top-3 right-3 z-20 flex items-center gap-1 px-2.5 py-1 rounded-full text-white"
            style={{
              background: `oklch(${project.accentRaw} / 0.85)`,
              boxShadow: `0 2px 12px oklch(${project.accentRaw} / 0.4)`,
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "0.05em",
              backdropFilter: "blur(6px)",
            }}
          >
            <span
              className="inline-block w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: "rgba(255,255,255,0.9)" }}
            />
            LIVE PREVIEW
          </div>

          {/* Hover overlay with CTA */}
          <div
            className="absolute inset-0 flex items-center justify-center z-20"
            style={{
              background: "rgba(4,8,18,0.75)",
              opacity: hovered ? 1 : 0,
              transition: "opacity 0.3s ease",
              backdropFilter: "blur(6px)",
            }}
          >
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white"
              style={{
                background: `linear-gradient(135deg, oklch(${project.accentRaw}), oklch(0.55 0.22 259))`,
                transform: hovered
                  ? "scale(1) translateY(0)"
                  : "scale(0.75) translateY(10px)",
                transition:
                  "transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) 0.05s",
                boxShadow: `0 0 0 2px oklch(${project.accentRaw} / 0.4), 0 8px 32px oklch(${project.accentRaw} / 0.5)`,
                letterSpacing: "0.03em",
              }}
              data-ocid="portfolio.primary_button"
            >
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              View Demo
            </a>
          </div>
        </div>

        {/* Card info */}
        <div className="p-5">
          <div className="flex items-center justify-between mb-2">
            {/* Colorful category badge */}
            <div
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest"
              style={{
                background: project.badgeColor,
                border: `1px solid ${project.badgeBorder}`,
                color: `oklch(${project.accentRaw})`,
              }}
            >
              <span>{project.icon}</span>
              {project.category}
            </div>

            {/* Open in new tab indicator */}
            <span
              className="flex items-center gap-0.5 text-xs"
              style={{ color: `oklch(${project.accentRaw} / 0.65)` }}
            >
              ↗ Open
            </span>
          </div>

          <div className="font-black text-white text-lg mb-1 leading-tight">
            {project.name}
          </div>

          <div
            className="text-xs truncate"
            style={{ color: "oklch(0.65 0.05 245)" }}
          >
            {project.demo}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir === "left" ? -320 : 320,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="portfolio" className="relative py-24 overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 20% 50%, oklch(0.82 0.15 197 / 0.05) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, oklch(0.65 0.27 305 / 0.04) 0%, transparent 55%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-4 tracking-widest uppercase"
            style={{
              background: "oklch(0.82 0.15 197 / 0.1)",
              border: "1px solid oklch(0.82 0.15 197 / 0.25)",
              color: "oklch(0.82 0.15 197)",
            }}
          >
            <span
              className="inline-block w-1.5 h-1.5 rounded-full"
              style={{ background: "oklch(0.82 0.15 197)" }}
            />
            Our Work
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white">
            Our{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.82 0.15 197), oklch(0.65 0.27 305))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Recent Work
            </span>
          </h2>
          <p
            className="mt-3 text-base"
            style={{ color: "oklch(0.68 0.04 245)" }}
          >
            A glimpse of websites we&apos;ve built for businesses like yours.
          </p>
        </div>

        {/* Carousel + controls */}
        <div className="relative">
          {/* Left arrow */}
          <button
            type="button"
            onClick={() => scroll("left")}
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-5 z-10 w-10 h-10 rounded-full items-center justify-center glass transition-all hover:scale-110"
            style={{ border: "1px solid oklch(0.60 0.22 259 / 0.3)" }}
            aria-label="Scroll left"
            data-ocid="portfolio.pagination_prev"
          >
            <span className="text-white text-sm">←</span>
          </button>

          {/* Right arrow */}
          <button
            type="button"
            onClick={() => scroll("right")}
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-5 z-10 w-10 h-10 rounded-full items-center justify-center glass transition-all hover:scale-110"
            style={{ border: "1px solid oklch(0.60 0.22 259 / 0.3)" }}
            aria-label="Scroll right"
            data-ocid="portfolio.pagination_next"
          >
            <span className="text-white text-sm">→</span>
          </button>

          {/* Scrollable row */}
          <div
            ref={scrollRef}
            className="flex gap-7 overflow-x-auto pb-6 px-1"
            style={{
              scrollSnapType: "x mandatory",
              msOverflowStyle: "none",
              scrollbarWidth: "none",
            }}
          >
            {projects.map((p, i) => (
              <div key={p.name} style={{ scrollSnapAlign: "start" }}>
                <ProjectCard project={p} index={i} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
