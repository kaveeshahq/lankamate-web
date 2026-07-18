import { LandingHero } from "@/components/marketing/landing-hero";
import { CategoryTiles } from "@/components/marketing/category-tiles";
import { TrendingDestinations } from "@/components/marketing/trending-destinations";
import { ExperiencesSection } from "@/components/marketing/experiences-section";
import { SeasonalBanner } from "@/components/marketing/seasonal-banner";
import { CollectionsSection } from "@/components/marketing/collections-section";
import { AiPlannerSection } from "@/components/marketing/ai-planner-section";
import { StoriesSection } from "@/components/marketing/stories-section";
import { TestimonialsSection } from "@/components/marketing/testimonials-section";

export default function LandingPage() {
  return (
    <>
      <LandingHero />
      <CategoryTiles />
      <TrendingDestinations />
      <ExperiencesSection />
      <SeasonalBanner />
      <CollectionsSection />
      <AiPlannerSection />
      <StoriesSection />
      <TestimonialsSection />
    </>
  );
}