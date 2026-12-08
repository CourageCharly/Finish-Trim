export const studio = {
  name: "Haven",
  title: "Haven Interior Decor",
  email: "Couragecharly1@gmail.com",
  location: "Ajah, Lagos",
  phones: [{ label: "+2348034185437", href: "tel:+2348034185437" }],
  whatsapp: "2348034185437",
  hours: "Monday to Friday, 8am – 5pm",
};

export function messageLink(text = "Hello Haven, I would like to send a message.") {
  return `https://wa.me/${studio.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const consultation = {
  fee: "₦50,000",
  bookingUrl: "https://calendar.google.com/calendar/u/0/r",
};

export const nav = [
  { href: "/portfolio", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/shop", label: "Shop" },
  { href: "/contact", label: "Contact" },
] as const;

export type Photo = {
  src: string;
  alt: string;
};

export type Project = {
  slug: string;
  title: string;
  location: string;
  year: string;
  typology: string;
  summary: string;
  story: string[];
  scope: string[];
  materials: string[];
  cover: Photo;
  gallery: Photo[];
};

export const projects: Project[] = [
  {
    slug: "shore-house",
    title: "The Ikoyi House",
    location: "Ikoyi, Lagos",
    year: "2025",
    typology: "Residence",
    summary:
      "A modern living room built around one long sofa, marble underfoot, and glass onto the garden.",
    story: [
      "The house is a contemporary Lagos villa: tall glass, warm ivory walls, and a floor of large cream marble. The room needed a sofa that could hold the family without closing the view.",
      "We set a low bouclé sofa toward the garden, a marble table in front of it, and brass only where the light catches. A palm and one painting keep the wall quiet.",
    ],
    scope: [
      "Furniture plan and sofa",
      "Textile and finish palette",
      "Art placement",
      "Installation",
    ],
    materials: ["Cream bouclé", "Marble", "Walnut", "Brass", "Ivory render"],
    cover: {
      src: "/images/shore.jpg",
      alt: "A cream sofa in a modern Nigerian living room with marble floors and garden glass",
    },
    gallery: [
      {
        src: "/images/shore-2.jpg",
        alt: "Another view of the Ikoyi living room, with the sofa and marble table",
      },
      {
        src: "/images/shore-3.jpg",
        alt: "The Ikoyi living room seen from the garden doors",
      },
      {
        src: "/images/shore-4.jpg",
        alt: "The cream sofa and marble table in the Ikoyi house",
      },
    ],
  },
  {
    slug: "parlor-on-king",
    title: "Lekki Lounge",
    location: "Lekki, Lagos",
    year: "2025",
    typology: "Residence",
    summary:
      "A lounge of sculptural chairs and a short sofa, finished for conversation rather than display.",
    story: [
      "This sitting room sits off the main living space. It needed chairs people would actually pull in, not a row of unused formal seats.",
      "Two upholstered accent chairs face a low marble table. Walnut, brass legs, and a warm ivory wall. The light is tropical and even, through tall glass.",
    ],
    scope: ["Chair selection", "Upholstery", "Table and lighting", "Installation"],
    materials: ["Upholstered chairs", "Marble", "Walnut", "Brass", "Ivory walls"],
    cover: {
      src: "/images/parlor.jpg",
      alt: "Accent chairs in a modern Nigerian lounge with marble and warm ivory walls",
    },
    gallery: [
      {
        src: "/images/parlor-2.jpg",
        alt: "Another view of the Lekki lounge, across the marble table toward the chairs",
      },
      {
        src: "/images/parlor-3.jpg",
        alt: "The accent chairs and round marble table in the Lekki lounge",
      },
      {
        src: "/images/parlor-4.jpg",
        alt: "Walnut shelf and chair in the Lekki lounge",
      },
    ],
  },
  {
    slug: "cedar-kitchen",
    title: "Victoria Kitchen",
    location: "Victoria Island, Lagos",
    year: "2025",
    typology: "Kitchen",
    summary:
      "Walnut, marble, and brass. A working kitchen that still belongs to a modern Nigerian house.",
    story: [
      "The kitchen opens to a tropical garden. Marble on the wall and counters, walnut below, and an island sized for the household.",
      "The bathing room uses the same stone and brass. Daylight stays warm. Nothing is glossy for its own sake.",
    ],
    scope: [
      "Finish schedule",
      "Joinery direction",
      "Fixture selection",
      "Styling of shelves and bath",
    ],
    materials: ["Walnut", "Cream marble", "Unlacquered brass", "Linen"],
    cover: {
      src: "/images/kitchen.jpg",
      alt: "A walnut and marble kitchen in a modern Nigerian house, opening to a tropical garden",
    },
    gallery: [
      {
        src: "/images/kitchen-2.jpg",
        alt: "The kitchen island and brass tap, looking toward garden doors",
      },
      {
        src: "/images/bath.jpg",
        alt: "A marble bathing room with a stone tub, linen, and a garden window",
      },
      {
        src: "/images/kitchen-3.jpg",
        alt: "Walnut cabinets and a brass tap in the Victoria Island kitchen",
      },
    ],
  },
  {
    slug: "lantern-dining",
    title: "Banana Island Dining",
    location: "Banana Island, Lagos",
    year: "2025",
    typology: "Dining room",
    summary:
      "A long walnut table, upholstered dining chairs, and one pendant. Evening in a modern house.",
    story: [
      "The dining room is where the house gathers. The chairs are fully upholstered, with slim brass legs, so the table reads as one line.",
      "A plaster pendant keeps the light soft. Marble underfoot, ivory walls, and glass to the garden. The centerpiece is a low bowl, nothing taller than the conversation.",
    ],
    scope: ["Dining table and chairs", "Lighting", "Textile plan", "Table styling"],
    materials: ["Walnut", "Upholstered chairs", "Marble", "Brass", "Plaster"],
    cover: {
      src: "/images/dining.jpg",
      alt: "Upholstered dining chairs around a walnut table in a modern Nigerian dining room",
    },
    gallery: [
      {
        src: "/images/dining-2.jpg",
        alt: "A closer view of the dining chairs and pendant in the Banana Island house",
      },
      {
        src: "/images/dining-3.jpg",
        alt: "The walnut dining table and upholstered chairs",
      },
      {
        src: "/images/dining-4.jpg",
        alt: "The plaster pendant over the dining table",
      },
    ],
  },
  {
    slug: "guest-wing",
    title: "Abuja Suite",
    location: "Abuja",
    year: "2025",
    typology: "Suite",
    summary: "A primary bedroom in warm ivory, walnut, and linen, with morning light kept soft.",
    story: [
      "The suite is calm on purpose. A low walnut bed, oat linen, and a stone bedside table. The walls are the same warm ivory as the living room.",
      "A linen roman shade softens the first light. One lamp, no extra furniture. The room matches the rest of the house.",
    ],
    scope: ["Bed and bedding", "Window treatment", "Bedside lighting", "Edit of existing objects"],
    materials: ["Walnut", "Oat linen", "Marble", "Brass", "Plaster"],
    cover: {
      src: "/images/bedroom.jpg",
      alt: "A walnut bed in oat linen inside a modern Nigerian bedroom",
    },
    gallery: [
      {
        src: "/images/bedroom-2.jpg",
        alt: "A closer view of the linen bedding, walnut headboard, and bedside lamp",
      },
      {
        src: "/images/bedroom-3.jpg",
        alt: "The walnut bed and window light in the Abuja suite",
      },
      {
        src: "/images/bedroom-4.jpg",
        alt: "Linen bedding and the bedside lamp in the Abuja suite",
      },
    ],
  },
  {
    slug: "marsh-room",
    title: "Ikeja Sitting Room",
    location: "Ikeja, Lagos",
    year: "2024",
    typology: "Residence",
    summary: "A family sitting room with a deep sofa, two chairs, and one lamp for after dusk.",
    story: [
      "The brief was everyday use. A deep sofa for the evening, and two chairs that can turn toward the television or the garden.",
      "Marble floor, a flat rug, warm walls, and a ceramic lamp. The furniture is the same family as the pieces in the shop.",
    ],
    scope: ["Sofa and chairs", "Lighting", "Rug and textiles", "Styling"],
    materials: ["Bouclé sofa", "Accent chairs", "Marble", "Brass"],
    cover: {
      src: "/images/marsh.jpg",
      alt: "A sofa and chairs in a modern Nigerian sitting room",
    },
    gallery: [
      {
        src: "/images/marsh-2.jpg",
        alt: "Another view of the Ikeja sitting room, with the sofa and garden doors",
      },
      {
        src: "/images/marsh-3.jpg",
        alt: "The Ikeja sitting room from the garden doors",
      },
      {
        src: "/images/marsh-4.jpg",
        alt: "The sofa and lamp in the Ikeja sitting room",
      },
    ],
  },
];

export const services = [
  {
    number: "01",
    title: "Residential decoration",
    text: "Whole rooms for houses that are already standing. We plan the furniture, the color, and the light around the way the household actually lives.",
  },
  {
    number: "02",
    title: "Styling and installation",
    text: "The last layer: art, linen, ceramics, books, and the way a table looks when no one is expected. We place it, then we edit it.",
  },
  {
    number: "03",
    title: "Material direction",
    text: "Stone, timber, plaster, and cloth, chosen as one palette. Useful when an architect or maker is already at work and the finishes need a single hand.",
  },
  {
    number: "04",
    title: "Accompaniment",
    text: "Sourcing, scheduling, and time on site. We stay through delivery so the room that was drawn is the room you walk into.",
  },
] as const;

export const approach = [
  {
    number: "01",
    title: "Listen",
    text: "We start with the house as it is used: where the light falls, which rooms are avoided, and what should be left alone.",
  },
  {
    number: "02",
    title: "Compose",
    text: "A palette, a plan, and a short list of pieces. Samples live on the table until the materials agree with each other.",
  },
  {
    number: "03",
    title: "Place",
    text: "Installation is part of the design. We are there for the last cushion, and we take away what does not earn its place.",
  },
] as const;

export const testimonials = [
  {
    quote:
      "They understood the house before they moved a single chair. The sitting room finally feels like the way we live.",
    name: "Adaeze",
    place: "Ikoyi, Lagos",
  },
  {
    quote:
      "The lounge is where everyone ends up now. It was composed, not just filled with furniture.",
    name: "Tunde",
    place: "Lekki, Lagos",
  },
  {
    quote:
      "Clear from the first conversation to the day the bed was dressed. Nothing was left for us to guess.",
    name: "Fatima",
    place: "Abuja",
  },
  {
    quote:
      "The kitchen finally belongs to the rest of the house. Marble, walnut, and the garden, all in one palette.",
    name: "Chiamaka",
    place: "Victoria Island, Lagos",
  },
  {
    quote:
      "We use the sitting room every evening. The sofa and chairs were chosen for the family, not for a photograph.",
    name: "Ibrahim",
    place: "Ikeja, Lagos",
  },
  {
    quote:
      "The dining room is the one guests remember. Quiet, warm, and finished down to the last chair.",
    name: "Ngozi",
    place: "Banana Island, Lagos",
  },
] as const;

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProjects(slug: string, count = 3) {
  const index = projects.findIndex((project) => project.slug === slug);
  const start = index < 0 ? 0 : index + 1;
  return Array.from({ length: count }, (_, step) => projects[(start + step) % projects.length]);
}
