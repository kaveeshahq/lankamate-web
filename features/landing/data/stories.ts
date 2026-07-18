export interface Story {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export const STORIES: Story[] = [
  {
    id: "hill-country",
    title: "Riding the Rails Through Sri Lanka's Tea Country",
    excerpt:
      "The Kandy–Ella line is often called the most beautiful train journey on earth. Here's how to do it properly — which side to sit on, when to board, and where to stop along the way.",
    category: "Journeys",
    author: "Nimali Perera",
    readTime: "8 min read",
    image: "/stories/train.jpg",
    featured: true,
  },
  {
    id: "street-food",
    title: "A Beginner's Guide to Sri Lankan Street Food",
    excerpt:
      "From kottu roti to isso wade — what to order, where to find it, and how to handle the spice.",
    category: "Food",
    author: "Dilan Fernando",
    readTime: "6 min read",
    image: "/stories/food.jpg",
  },
  {
    id: "surf-guide",
    title: "Where to Surf in Sri Lanka, Month by Month",
    excerpt:
      "Two monsoons mean there's always a coast working. A season-by-season breakdown for surfers.",
    category: "Adventure",
    author: "Sam Whitaker",
    readTime: "7 min read",
    image: "/stories/surf.jpg",
  },
  {
    id: "temple-etiquette",
    title: "Visiting Temples: What Every Traveller Should Know",
    excerpt:
      "Small gestures of respect open doors. A practical guide to temple etiquette across the island.",
    category: "Culture",
    author: "Anushka Silva",
    readTime: "5 min read",
    image: "/stories/temple.jpg",
  },
  {
    id: "hidden-south",
    title: "Beyond Galle: The South Coast Locals Keep Quiet About",
    excerpt:
      "Empty beaches, family-run guesthouses, and the best rice and curry you'll ever eat.",
    category: "Hidden Gems",
    author: "Nimali Perera",
    readTime: "9 min read",
    image: "/stories/south.jpg",
  },
];

export interface Testimonial {
  id: string;
  name: string;
  country: string;
  quote: string;
  rating: number;
  visited: string;
  avatar: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Emma Larsen",
    country: "Denmark",
    quote:
      "The itinerary LankaMate built genuinely felt like it came from a local friend. It grouped things geographically so we never wasted a day in transit.",
    rating: 5,
    visited: "Ella & the south coast",
    avatar: "/testimonials/emma.jpg",
  },
  {
    id: "t2",
    name: "Marco Rossi",
    country: "Italy",
    quote:
      "I asked the chat assistant a hundred questions at 2am and it answered every one. Tips about temple dress codes saved me real embarrassment.",
    rating: 5,
    visited: "Kandy & Sigiriya",
    avatar: "/testimonials/marco.jpg",
  },
  {
    id: "t3",
    name: "Priya Nair",
    country: "India",
    quote:
      "The budget breakdown was the surprise winner. I could see exactly where my money was going before I even landed.",
    rating: 5,
    visited: "Yala & Mirissa",
    avatar: "/testimonials/priya.jpg",
  },
  {
    id: "t4",
    name: "James Okafor",
    country: "United Kingdom",
    quote:
      "Two weeks planned in about ten minutes. It even suggested the Nine Arch Bridge at a time when the crowds had gone.",
    rating: 5,
    visited: "Hill country",
    avatar: "/testimonials/james.jpg",
  },
];

/** Instagram-style traveller photo grid. */
export const TRAVELLER_PHOTOS: { src: string; alt: string }[] = [
  { src: "/gallery/1.png", alt: "Nine Arch Bridge" },
  { src: "/gallery/2.png", alt: "Sigiriya rock" },
  { src: "/gallery/3.png", alt: "Beach sunset" },
  { src: "/gallery/4.png", alt: "Tea plantation" },
  { src: "/gallery/5.jpg", alt: "Elephant safari" },
  { src: "/gallery/6.jpg", alt: "Temple detail" },
  { src: "/gallery/7.webp", alt: "Surfer at sunrise" },
  { src: "/gallery/8.webp", alt: "Street food stall" },
];