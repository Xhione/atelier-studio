// The six sample projects of the fictional studio. Used by the seed and by the nightly demo reset.
// Photos: Unsplash (free to use, https://unsplash.com/license).

const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2400&q=80`;

export type SampleProject = {
  slug: string;
  title: string;
  category: "RESIDENTIAL" | "HOSPITALITY" | "WORKSPACE";
  location: string;
  year: number;
  area: string;
  scope: string;
  summary: string;
  story: string;
  cover: string;
  gallery: string[];
};

export const HERO_IMAGE = u("1758565811178-6341e9999f48");
export const STUDIO_IMAGE = u("1532204182725-d0f67855ac87");
export const DETAIL_IMAGES = [u("1583329550487-0fa300a4cd1a"), u("1612196808827-9ff25cb6137a"), u("1724920190056-8746b87686b3")];

export const sampleProjects: SampleProject[] = [
  {
    slug: "hillside-house",
    title: "Hillside House",
    category: "RESIDENTIAL",
    location: "Sintra, Portugal",
    year: 2025,
    area: "240 m²",
    scope: "Interior architecture, furniture, styling",
    summary: "A family home that opens to the forest. Glass, oak and lime plaster, and nothing that competes with the view.",
    story:
      "The owners asked for one thing: when you walk in, you should see the trees before you see the furniture. We lowered everything below the window line and kept the palette to three materials.\n\nThe living room is a single long room with a sunken seating area. Oak floors run through every space without a threshold, so the house reads as one calm surface.\n\nCustom pieces were made by a joiner twenty minutes away. Lighting is hidden in the ceiling joints, so in the evening the room glows without a single visible lamp.",
    cover: u("1774311237295-a65a4c1ff38a"),
    gallery: [u("1758565811176-ccd94357a844"), u("1601993957728-1e56ab70c5a8"), u("1605774337664-7a846e9cdf17"), u("1784790601988-7915393bc5a1")],
  },
  {
    slug: "linden-apartment",
    title: "Linden Apartment",
    category: "RESIDENTIAL",
    location: "Copenhagen, Denmark",
    year: 2025,
    area: "96 m²",
    scope: "Full renovation, storage, lighting",
    summary: "A 1930s flat made lighter and twice as useful, with storage hidden in every wall.",
    story:
      "Small rooms, low light and too many doors. We removed two walls, kept the original herringbone floor and painted everything in one warm white.\n\nAll storage lives inside a deep wall of cabinets with push-to-open doors, so the rooms stay empty and quiet.\n\nThe result feels bigger than it is, and every object in it was chosen to stay for decades.",
    cover: u("1583847268964-b28dc8f51f92"),
    gallery: [u("1705321963943-de94bb3f0dd3"), u("1625585598750-3535fe40efb3"), u("1667312939978-64cf31718a6e"), u("1609081144289-eacc3108cd03")],
  },
  {
    slug: "oak-and-stone-kitchen",
    title: "Oak & Stone Kitchen",
    category: "RESIDENTIAL",
    location: "Aarhus, Denmark",
    year: 2024,
    area: "38 m²",
    scope: "Kitchen design, joinery, stone",
    summary: "A kitchen built around a single block of limestone and oiled oak that will age beautifully.",
    story:
      "The clients cook every day and host every weekend. The island is one solid limestone block, long enough for eight people to work around it.\n\nWall units were replaced by one open oak shelf and a tall pantry, so the room feels like a living space, not a workshop.\n\nEvery handle, tap and switch was chosen in the same brushed brass, so nothing looks accidental.",
    cover: u("1535230387253-9cd5be991a86"),
    gallery: [u("1758565810954-7c97ad680715"), u("1758565811145-619f5e20f196"), u("1653267408946-c4f8421392cd")],
  },
  {
    slug: "hotel-sora",
    title: "Hotel Sora",
    category: "HOSPITALITY",
    location: "Lisbon, Portugal",
    year: 2024,
    area: "22 rooms",
    scope: "Guest rooms, lobby, custom furniture",
    summary: "Twenty-two rooms designed for sleep: soft light, warm textiles and silence.",
    story:
      "A boutique hotel in an old merchant house. Guests arrive tired, so every room was designed around one question: how do you fall asleep here?\n\nHeadboards are upholstered walls that absorb sound. Bedside lights dim to candle level, and blackout linen curtains close the whole window wall.\n\nThe furniture was produced for the project in small batches, so each room is slightly different but clearly part of one family.",
    cover: u("1765862835282-cd3d9190d246"),
    gallery: [u("1781572725438-ac8c41476752"), u("1765862835260-47843a7bba45"), u("1757344454333-cc666252e596"), u("1779903726446-6f796d533d47")],
  },
  {
    slug: "fold-studio",
    title: "Fold Studio",
    category: "WORKSPACE",
    location: "Berlin, Germany",
    year: 2023,
    area: "410 m²",
    scope: "Office interior, acoustics, furniture",
    summary: "A design office where focus and conversation each have their own room.",
    story:
      "Forty people, one open floor, and complaints about noise. We divided the space with soft curtains and timber screens instead of walls, so light still reaches every desk.\n\nQuiet rooms line the windows. The kitchen and a long shared table sit in the middle, where talking is welcome.\n\nThe team moved in on a Monday and said the office finally felt like their own work: precise, light and calm.",
    cover: u("1772751541531-e084e8f56630"),
    gallery: [u("1449247709967-d4461a6a6103"), u("1779700314631-1f18b467e0a7"), u("1622579522991-f2c1089b8fc2")],
  },
  {
    slug: "cafe-mira",
    title: "Café Mira",
    category: "HOSPITALITY",
    location: "Porto, Portugal",
    year: 2023,
    area: "120 m²",
    scope: "Interior, counter, seating, signage",
    summary: "A neighbourhood café with one long counter, morning light and room for slow coffee.",
    story:
      "The owner wanted a place where people stay for a second cup. We opened the façade, put the counter along the full length of the room and kept the floor in polished concrete.\n\nTables are a mix of small rounds for two and one long communal table near the window.\n\nMaterials are honest and easy to clean: oak, steel and lime plaster, so the café looks as good in ten years as it does today.",
    cover: u("1685602729695-0664ea4e5c06"),
    gallery: [u("1633073490205-27c0ad419a84"), u("1635236796520-68dd8df87895"), u("1623903800664-a840b8be323b"), u("1604578762246-41134e37f9cc")],
  },
];

export const sampleInquiries = [
  {
    name: "Clara Jensen",
    email: "clara.jensen@example.com",
    projectType: "Home renovation",
    budget: "€75–150k",
    timeline: "Spring 2027",
    message: "We bought a 1920s house in Hellerup and want to open up the ground floor and redo the kitchen.",
    status: "NEW" as const,
    daysAgo: 0,
  },
  {
    name: "Tomás Ferreira",
    email: "tomas@example.com",
    projectType: "Restaurant or café",
    budget: "€25–75k",
    timeline: "As soon as possible",
    message: "Small bakery with 20 seats. Looking for a warm, simple interior and a new counter.",
    status: "NEW" as const,
    daysAgo: 1,
  },
  {
    name: "Mia Hoffmann",
    email: "mia.hoffmann@example.com",
    projectType: "Office",
    budget: "€150k+",
    timeline: "Q3 2027",
    message: "Our team of 60 is moving to a new floor in Berlin. We need help with acoustics and furniture.",
    status: "REPLIED" as const,
    daysAgo: 4,
  },
];
