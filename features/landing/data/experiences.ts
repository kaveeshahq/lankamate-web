export interface Experience {
  id: string;
  name: string;
  blurb: string;
  duration: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  tag?: string;
}

export const EXPERIENCES: Experience[] = [
  {
    id: "whale",
    name: "Blue Whale Watching",
    blurb: "Sail out from Mirissa to meet the largest animal on earth.",
    duration: "5 hours",
    price: 45,
    rating: 4.8,
    reviews: 1240,
    image: "/experiences/whale.jpg",
    tag: "Nov – Apr",
  },
  {
    id: "safari",
    name: "Yala Leopard Safari",
    blurb: "Dawn jeep safari through the island's most famous national park.",
    duration: "Half day",
    price: 55,
    rating: 4.9,
    reviews: 2100,
    image: "/experiences/safari.jpg",
    tag: "Most booked",
  },
  {
    id: "train",
    name: "Kandy to Ella Train",
    blurb: "The world's most scenic rail journey through tea country.",
    duration: "7 hours",
    price: 12,
    rating: 4.9,
    reviews: 3400,
    image: "/experiences/train.jpg",
    tag: "Iconic",
  },
  {
    id: "surf",
    name: "Arugam Bay Surfing",
    blurb: "Ride legendary point breaks on the east coast.",
    duration: "2 hours",
    price: 25,
    rating: 4.7,
    reviews: 890,
    image: "/experiences/surf.jpg",
    tag: "May – Sep",
  },
  {
    id: "tea",
    name: "Tea Estate Experience",
    blurb: "Pluck, process, and taste Ceylon tea in the highlands.",
    duration: "3 hours",
    price: 20,
    rating: 4.6,
    reviews: 760,
    image: "/experiences/tea.jpg",
  },
  {
    id: "cooking",
    name: "Sri Lankan Cooking Class",
    blurb: "Master rice and curry with a local family.",
    duration: "4 hours",
    price: 35,
    rating: 4.9,
    reviews: 1120,
    image: "/experiences/cooking.jpg",
  },
  {
    id: "hike",
    name: "Adam's Peak Sunrise Hike",
    blurb: "Climb 5,500 steps through the night for a sacred sunrise.",
    duration: "8 hours",
    price: 18,
    rating: 4.8,
    reviews: 1450,
    image: "/experiences/hike.jpg",
    tag: "Dec – May",
  },
  {
    id: "diving",
    name: "Reef Diving in Trincomalee",
    blurb: "Explore coral gardens and wrecks in warm, clear water.",
    duration: "4 hours",
    price: 60,
    rating: 4.7,
    reviews: 540,
    image: "/experiences/diving.jpg",
  },
  {
    id: "turtles",
    name: "Sea Turtle Hatchery",
    blurb: "Meet rescued turtles and release hatchlings at Kosgoda.",
    duration: "2 hours",
    price: 10,
    rating: 4.6,
    reviews: 680,
    image: "/experiences/turtles.jpg",
  },
  {
    id: "balloon",
    name: "Hot Air Balloon over Sigiriya",
    blurb: "Drift above the Lion Rock and jungle at sunrise.",
    duration: "3 hours",
    price: 210,
    rating: 4.9,
    reviews: 420,
    image: "/experiences/balloon.jpg",
    tag: "Nov – Apr",
  },
];

export interface Collection {
  id: string;
  title: string;
  subtitle: string;
  count: number;
  image: string;
  span?: "wide" | "tall";
}

export const COLLECTIONS: Collection[] = [
  {
    id: "weekend",
    title: "Perfect Weekend Escapes",
    subtitle: "Two days, big memories",
    count: 12,
    image: "/collections/weekend.jpg",
    span: "wide",
  },
  {
    id: "couples",
    title: "Best Places for Couples",
    subtitle: "Romance, island style",
    count: 9,
    image: "/collections/couples.jpg",
  },
  {
    id: "family",
    title: "Family-Friendly Adventures",
    subtitle: "Fun for every age",
    count: 15,
    image: "/collections/family.jpg",
  },
  {
    id: "budget",
    title: "Budget Travel Picks",
    subtitle: "Big trips, small spend",
    count: 18,
    image: "/collections/budget.jpg",
  },
  {
    id: "luxury",
    title: "Luxury Experiences",
    subtitle: "Indulge completely",
    count: 8,
    image: "/collections/luxury.jpg",
    span: "tall",
  },
  {
    id: "hidden",
    title: "Hidden Gems",
    subtitle: "Where locals go",
    count: 21,
    image: "/collections/hidden.jpg",
  },
];