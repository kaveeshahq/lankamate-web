import { LandingHero } from "@/components/marketing/landing-hero";
import { CategoryTiles } from "@/components/marketing/category-tiles";
import { TrendingDestinations } from "@/components/marketing/trending-destinations";

export default function LandingPage() {
  return (
    <>
      <LandingHero />
      <CategoryTiles />
      <TrendingDestinations />
    </>
  );
}