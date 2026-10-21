export type ShopGroup = "Seating" | "Tables" | "Light" | "Cloth";

export type Product = {
  slug: string;
  name: string;
  price: string;
  detail: string;
  image: string;
  alt: string;
  position: string;
  group: ShopGroup;
};

export const shopGroups: { id: ShopGroup; title: string; text: string }[] = [
  {
    id: "Seating",
    title: "Seating",
    text: "Sofas, chairs, and a daybed for the rooms we furnish.",
  },
  {
    id: "Tables",
    title: "Tables",
    text: "Walnut and marble tables, made to sit with the seating.",
  },
  {
    id: "Light",
    title: "Light",
    text: "Lamps and a pendant that keep the room soft after dusk.",
  },
  {
    id: "Cloth",
    title: "Cloth",
    text: "Linen for the bed, in the same cloth as the suites.",
  },
];

export const products: Product[] = [
  {
    slug: "boucle-sofa",
    name: "Bouclé sofa",
    price: "₦1,250,000",
    detail: "A three-seat cream bouclé sofa. The seat the living rooms are arranged around.",
    image: "/images/sofa.jpg",
    alt: "A three-seat cream bouclé sofa in a modern Nigerian living room",
    position: "object-center",
    group: "Seating",
  },
  {
    slug: "accent-chairs",
    name: "Accent chairs",
    price: "₦480,000",
    detail: "A pair of cream bouclé chairs with brass legs. They turn toward the sofa or the garden.",
    image: "/images/chairs.jpg",
    alt: "A pair of cream bouclé accent chairs with brass legs",
    position: "object-center",
    group: "Seating",
  },
  {
    slug: "dining-chairs",
    name: "Dining chairs",
    price: "₦720,000",
    detail: "A set of six cream bouclé dining chairs with brass legs, made for a walnut table.",
    image: "/images/dining.jpg",
    alt: "Six cream dining chairs around a walnut table",
    position: "object-center",
    group: "Seating",
  },
  {
    slug: "daybed",
    name: "Daybed",
    price: "₦890,000",
    detail: "A low cream daybed for a sitting room that opens to the garden.",
    image: "/images/daybed.jpg",
    alt: "A cream daybed in a modern Nigerian sitting room",
    position: "object-[28%_58%]",
    group: "Seating",
  },
  {
    slug: "walnut-coffee-table",
    name: "Walnut coffee table",
    price: "₦340,000",
    detail: "A low walnut table with a thick top. It holds a bowl and a book, and nothing more.",
    image: "/images/shore.jpg",
    alt: "A walnut coffee table in front of a cream sofa",
    position: "object-[40%_74%]",
    group: "Tables",
  },
  {
    slug: "marble-table",
    name: "Marble table",
    price: "₦280,000",
    detail: "A round cream marble table on a black metal base, for the space between two chairs.",
    image: "/images/parlor.jpg",
    alt: "A round marble table between cream chairs",
    position: "object-[68%_62%]",
    group: "Tables",
  },
  {
    slug: "dining-table",
    name: "Dining table",
    price: "₦960,000",
    detail: "A long walnut dining table. It seats the six chairs without crowding the room.",
    image: "/images/dining-2.jpg",
    alt: "A walnut dining table in a modern Nigerian dining room",
    position: "object-[32%_58%]",
    group: "Tables",
  },
  {
    slug: "brass-floor-lamp",
    name: "Brass floor lamp",
    price: "₦165,000",
    detail: "A slim brass floor lamp for the corner beside the sofa.",
    image: "/images/shore-2.jpg",
    alt: "A brass floor lamp beside a cream sofa",
    position: "object-[46%_48%]",
    group: "Light",
  },
  {
    slug: "plaster-pendant",
    name: "Plaster pendant",
    price: "₦175,000",
    detail: "A hand-finished plaster shade. It hangs once, over the dining table.",
    image: "/images/dining-2.jpg",
    alt: "A plaster pendant above a walnut dining table",
    position: "object-[24%_18%]",
    group: "Light",
  },
  {
    slug: "brass-table-lamp",
    name: "Brass table lamp",
    price: "₦95,000",
    detail: "A small brass lamp for the bedside, with a linen shade.",
    image: "/images/bedroom-2.jpg",
    alt: "A brass table lamp beside oat linen bedding",
    position: "object-[62%_28%]",
    group: "Light",
  },
  {
    slug: "oat-linen",
    name: "Oat linen",
    price: "₦85,000",
    detail: "Bedding in oat linen: a cover and pillow slips in the same cloth.",
    image: "/images/bedroom-2.jpg",
    alt: "Oat linen bedding on a walnut bed",
    position: "object-center",
    group: "Cloth",
  },
];

export function orderLink(name: string) {
  const text = `Hello Haven, I would like to order the ${name}.`;
  return `https://wa.me/2349034437022?text=${encodeURIComponent(text)}`;
}
