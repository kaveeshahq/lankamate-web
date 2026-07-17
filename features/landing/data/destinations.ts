export interface Destination {
  id: string;
  name: string;
  region: string;
  blurb: string;
  rating: number;
  reviews: number;
  bestTime: string;
  priceFrom: number;
  image: string;
}

export const DESTINATIONS: Destination[] = [
  {
    id: "sigiriya",
    name: "Sigiriya",
    region: "Central Province",
    blurb: "The legendary Lion Rock fortress rising from the plains.",
    rating: 4.9,
    reviews: 3200,
    bestTime: "Jan – Apr",
    priceFrom: 30,
    image: "/destinations/sigiriya.jpg",
  },
  {
    id: "ella",
    name: "Ella",
    region: "Uva Province",
    blurb: "Tea-covered hills, waterfalls, and the Nine Arch Bridge.",
    rating: 4.8,
    reviews: 2800,
    bestTime: "Jan – May",
    priceFrom: 25,
    image: "/destinations/ella.jpg",
  },
  {
    id: "haputale",
    name: "Haputale",
    region: "Uva Province",
    blurb: "Cloud-wrapped ridge town with Lipton's Seat tea-estate views.",
    rating: 4.7,
    reviews: 640,
    bestTime: "Jan – Mar",
    priceFrom: 18,
    image: "/destinations/haputale.jpg",
  },
  {
    id: "belihuloya",
    name: "Belihuloya",
    region: "Sabaragamuwa",
    blurb: "Cool mountain streams, pine forests, and quiet trekking trails.",
    rating: 4.6,
    reviews: 380,
    bestTime: "Feb – May",
    priceFrom: 16,
    image: "/destinations/belihuloya.jpg",
  },
  {
    id: "badulla",
    name: "Badulla",
    region: "Uva Province",
    blurb: "Gateway to the hills — waterfalls, temples, and railway charm.",
    rating: 4.5,
    reviews: 520,
    bestTime: "Jan – Apr",
    priceFrom: 17,
    image: "/destinations/badulla.jpg",
  },
  {
    id: "diyaluma",
    name: "Diyaluma Falls",
    region: "Uva Province",
    blurb: "Sri Lanka's second-highest falls with natural infinity pools.",
    rating: 4.8,
    reviews: 910,
    bestTime: "Feb – Jun",
    priceFrom: 15,
    image: "/destinations/diyaluma.jpg",
  },
  {
    id: "galle",
    name: "Galle Fort",
    region: "Southern Province",
    blurb: "A Dutch colonial fort town wrapped by the Indian Ocean.",
    rating: 4.7,
    reviews: 2100,
    bestTime: "Nov – Apr",
    priceFrom: 20,
    image: "/destinations/galle.jpg",
  },
  {
    id: "yala",
    name: "Yala Safari",
    region: "Southern Province",
    blurb: "Track leopards and elephants across the wild savannah.",
    rating: 4.8,
    reviews: 1900,
    bestTime: "Feb – Jul",
    priceFrom: 45,
    image: "/destinations/yala.jpg",
  },
];