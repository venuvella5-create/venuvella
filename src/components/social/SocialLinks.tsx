import { SOCIAL_LINKS, type SocialName } from "@/lib/social";

export function SocialIcon({
  name,
  size = 18,
}: {
  name: SocialName;
  size?: number;
}) {
  const shared = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (name === "pinterest") {
    return (
      <svg {...shared}>
        <circle cx="12" cy="12" r="9.5" />
        <path d="M10.2 17.6V7h3.1a2.9 2.9 0 0 1 0 5.8h-3.1" />
      </svg>
    );
  }

  if (name === "youtube") {
    return (
      <svg {...shared}>
        <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
        <path d="M10.2 9.4v5.2L15 12z" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  return (
    <svg {...shared}>
      <path d="M13.5 3.5v11a3.6 3.6 0 1 1-3.6-3.6" />
      <path d="M13.5 3.5c.3 2.2 1.8 3.9 4 4.1" />
    </svg>
  );
}

/**
 * Links to Venuvella's social accounts.
 * "pills" shows the names (footer); "icons" shows round icon buttons.
 */
export function SocialLinks({
  variant = "pills",
  className = "",
}: {
  variant?: "pills" | "icons";
  className?: string;
}) {
  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`}>
      {SOCIAL_LINKS.map((link) => (
        <li key={link.name}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Venuvella on ${link.label}`}
            title={link.label}
            className={
              variant === "pills"
                ? "inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[var(--line)] bg-white/70 px-4 text-[11px] font-semibold uppercase tracking-[0.12em] transition hover:border-[var(--amber)] hover:bg-[var(--amber)] hover:text-[#070c29]"
                : "inline-flex size-10 items-center justify-center rounded-full border border-[var(--line)] transition hover:border-[var(--amber)] hover:bg-[var(--amber)] hover:text-[#070c29]"
            }
          >
            <SocialIcon name={link.name} />
            {variant === "pills" && <span>{link.label}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
