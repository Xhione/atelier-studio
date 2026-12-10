// The fictional studio behind the demo.
export const STUDIO = {
  name: "Atelier.",
  short: "Atelier",
  tagline: "Interior architecture studio",
  cities: "Copenhagen & Lisbon",
  email: "hello@atelier.example",
  phone: "+45 31 20 48 90",
  instagram: "@atelier.studio",
  offices: [
    { city: "Copenhagen", lines: ["Bredgade 21, 2nd floor", "1260 Copenhagen K"] },
    { city: "Lisbon", lines: ["Rua das Flores 64", "1200-195 Lisbon"] },
  ],
  founded: 2014,
} as const;

export const NAV = [
  { n: "01", label: "Work", href: "/work" },
  { n: "02", label: "Studio", href: "/#studio" },
  { n: "03", label: "Process", href: "/#process" },
  { n: "04", label: "Contact", href: "/contact" },
] as const;

export const PROJECT_TYPES = ["Home renovation", "New home interior", "Kitchen or bathroom", "Hotel", "Restaurant or café", "Office", "Something else"] as const;
export const BUDGETS = ["Under €25k", "€25–75k", "€75–150k", "€150k+"] as const;
