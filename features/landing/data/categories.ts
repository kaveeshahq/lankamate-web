export interface Category {
  key: string;
  name: string;
  blurb: string;
  image: string;
}

export const CATEGORIES: Category[] = [
  { key: "beaches", name: "Beaches", blurb: "Golden sands & turquoise waves", image: "/categories/beaches.jpg" },
  { key: "mountains", name: "Hill Country", blurb: "Misty peaks & tea trails", image: "/categories/mountains.jpg" },
  { key: "wildlife", name: "Wildlife", blurb: "Leopards, elephants & safaris", image: "/categories/wildlife.jpg" },
  { key: "culture", name: "Culture", blurb: "Ancient temples & heritage", image: "/categories/culture.jpg" },
  { key: "waterfalls", name: "Waterfalls", blurb: "Hidden cascades in the jungle", image: "/categories/waterfalls.jpg" },
  { key: "adventure", name: "Adventure", blurb: "Surf, hike & climb", image: "/categories/adventure.jpg" },
  { key: "food", name: "Food", blurb: "Spice, curry & street eats", image: "/categories/food.jpg" },
  { key: "hidden", name: "Hidden Gems", blurb: "Off the beaten path", image: "/categories/hidden.jpg" },
];