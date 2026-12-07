export type Room = { name: string; image: string; alt: string };
export type Property = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  location: string;
  address: string | null;
  apartmentType: string | null;
  bedrooms: number | null;
  bathrooms: number | null;
  maxGuests: number | null;
  nightlyPrice: number | null;
  status: "Coming Soon" | "Available";
  exteriorImage: string;
  rooms: Room[];
  livingRoomImages: string[];
  bedroomImages: string[];
  kitchenImages: string[];
  bathroomImages: string[];
  balconyImages: string[];
  amenities: string[];
  nearbyAttractions: string[];
  mapsUrl: string | null;
  airbnbUrl: string | null;
  whatsapp: string | null;
  checkIn: string | null;
  checkOut: string | null;
  houseRules: string[];
  reviews: { name: string; text: string }[];
  featured: boolean;
  demonstration: boolean;
};
const rooms: Room[] = [
  {
    name: "Living room",
    image: "/images/sunlit-home.jpg",
    alt: "A real apartment living room with parquet, plants and patterned curtains",
  },
  {
    name: "Bedroom",
    image: "/images/bedroom-study.jpg",
    alt: "A real bedroom with soft bedding, natural light and bedside lamps",
  },
  {
    name: "Kitchen",
    image: "/images/kitchen-light.jpg",
    alt: "A real residential kitchen with a breakfast counter and timber floor",
  },
  {
    name: "A little more",
    image: "/images/everyday-room.jpg",
    alt: "A table set for tea beside sheer curtains and indoor plants",
  },
];
export const properties: Property[] = [
  [
    "willow-house",
    "The Willow House",
    "Lulu Mall & Sushant Golf City",
    "A soft landing. A slower way to stay.",
  ],
  [
    "olive-house",
    "The Olive House",
    "Ekana Stadium & Gomti Nagar Extension",
    "Room for quiet moments and good company.",
  ],
  [
    "sunday-home",
    "The Sunday Home",
    "Lucknow",
    "A little Sunday feeling, any day of the week.",
  ],
].map(([slug, name, location, shortDescription], i) => ({
  id: String(i + 1),
  slug,
  name,
  location,
  shortDescription,
  description:
    "An introduction to a future House of Sukoon home. Think natural textures, thoughtful corners and the everyday comforts that make a stay feel personal. This is a demonstration concept; photographs and neighbourhood categories are illustrative, and final property details will be shared before bookings open.",
  address: null,
  apartmentType: null,
  bedrooms: null,
  bathrooms: null,
  maxGuests: null,
  nightlyPrice: null,
  status: "Coming Soon",
  exteriorImage: "/images/room-study.jpg",
  rooms: rooms.map((room, roomIndex) =>
    roomIndex === 0
      ? {
          ...room,
          image: [
            "/images/sunlit-home.jpg",
            "/images/reading-light.jpg",
            "/images/everyday-room.jpg",
          ][i],
          name: i === 2 ? "A quiet corner" : room.name,
          alt: [
            "A sunlit apartment living room with parquet, plants and patterned curtains",
            "A real living corner with a dark sofa, timber chest, indoor plant and reading lamp",
            "A table set for tea beside sheer curtains and indoor plants",
          ][i],
        }
      : room,
  ),
  livingRoomImages: [
    ["/images/sunlit-home.jpg"],
    ["/images/reading-light.jpg"],
    ["/images/everyday-room.jpg"],
  ][i],
  bedroomImages: ["/images/bedroom-study.jpg"],
  kitchenImages: ["/images/kitchen-light.jpg"],
  bathroomImages: [],
  balconyImages: [],
  amenities: [],
  nearbyAttractions: [],
  mapsUrl: null,
  airbnbUrl: null,
  whatsapp: null,
  checkIn: null,
  checkOut: null,
  houseRules: [],
  reviews: [],
  featured: true,
  demonstration: true,
}));
