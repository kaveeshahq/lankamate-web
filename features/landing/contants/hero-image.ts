export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  eyebrow: string;
  headline: string;
  highlight: string;
  body: string;
}

/**
 * Hero carousel slides. Slide 1 keeps the original Nine Arch Bridge image;
 * the rest read from /public/hero/ so you control the photography.
 */
export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "ella",
    image:
      "https://images.unsplash.com/photo-1566296314736-6eaac1ca0cb9?q=80&w=2400&auto=format&fit=crop",
    alt: "Blue train crossing the Nine Arch Bridge in Ella",
    eyebrow: "AI-powered travel planning",
    headline: "Discover the",
    highlight: "real Sri Lanka",
    body: "From golden beaches to misty tea country — your intelligent local guide crafts every day of the journey, just for you.",
  },
  {
    id: "sigiriya",
    image: "/hero/sigiriya.jpg",
    alt: "Sigiriya rock fortress rising above the jungle",
    eyebrow: "2,000 years of history",
    headline: "Climb a",
    highlight: "king's fortress",
    body: "Sigiriya, Dambulla, Polonnaruwa — ancient cities that still take your breath away. We'll route them properly.",
  },
  {
    id: "beaches",
    image: "/hero/beach.jpg",
    alt: "Palm-fringed beach on Sri Lanka's south coast",
    eyebrow: "1,340km of coastline",
    headline: "Find your",
    highlight: "stretch of sand",
    body: "Surf at Arugam Bay, whales off Mirissa, quiet coves near Tangalle. Every coast has its season — we know which.",
  },
  {
    id: "wildlife",
    image: "/hero/wildlife.jpg",
    alt: "Wild elephants in a Sri Lankan national park",
    eyebrow: "Leopards, elephants, blue whales",
    headline: "Meet the",
    highlight: "wild island",
    body: "Yala, Udawalawe, Wilpattu. Dawn safaris timed for the best sightings, planned around your route.",
  },
  {
    id: "tea",
    image: "/hero/tea.jpg",
    alt: "Tea plantations in Sri Lanka's hill country",
    eyebrow: "Ceylon's green heart",
    headline: "Wander the",
    highlight: "hill country",
    body: "Endless tea terraces, cool mountain air, and the most beautiful train ride in the world.",
  },
];

/** Kept for any component still importing the single image. */
export const HERO_IMAGE = HERO_SLIDES[0].image;

export const CATEGORY_IMAGES = {
  beaches: "/categories/beaches.jpg",
  mountains: "/categories/mountains.jpg",
  wildlife: "/categories/wildlife.jpg",
  culture: "/categories/culture.jpg",
  waterfalls: "/categories/waterfalls.jpg",
  tea: "/categories/tea.jpg",
};