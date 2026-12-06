/**
 * Venuvella's official social accounts.
 * Change a link here and it updates everywhere on the site
 * (footer, home page, Vee, phone menu and search-engine data).
 */
export type SocialName = "pinterest" | "youtube" | "tiktok";

export const SOCIAL_LINKS: {
  name: SocialName;
  label: string;
  href: string;
}[] = [
  {
    name: "pinterest",
    label: "Pinterest",
    href: "https://www.pinterest.com/VenuvellaCurates/",
  },
  {
    name: "youtube",
    label: "YouTube",
    href: "https://youtube.com/@venuvella-e2o",
  },
  {
    name: "tiktok",
    label: "TikTok",
    href: "https://www.tiktok.com/@venuvella5",
  },
];
