export type Partner = {
  name: string;
  /** Used in place of the logo when there isn't one. */
  shortName?: string;
  logo?: { src: string; width: number; height: number };
};

export const partners: Partner[] = [
  {
    name: "Nigerian Bar Association, Lagos Branch",
    logo: { src: "/images/partners/nba-lagos.png", width: 196, height: 93 },
  },
  {
    name: "Nigerian Bar Association, Eti-Osa Branch",
    logo: { src: "/images/partners/nba-eti-osa.png", width: 498, height: 78 },
  },
  {
    name: "African Women Lawyers Association, Nigeria",
    logo: { src: "/images/partners/awla-nigeria.png", width: 447, height: 447 },
  },
  {
    name: "Abelar Africa",
    logo: { src: "/images/partners/abelar-africa.png", width: 240, height: 213 },
  },
  // Partners without a logo are shown as text until one is supplied and cleared for use.
  { name: "Slessors Lab" },
  { name: "United Nations Global AI Dialogue", shortName: "Global AI Dialogue" },
];
