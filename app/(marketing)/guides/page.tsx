import Link from "next/link";
import { Clock } from "lucide-react";
import { STORIES } from "@/features/landing/data/stories";
import { SmartImage } from "@/components/marketing/smart-image";

export const metadata = {
  title: "Travel Guides — LankaMate",
  description:
    "Practical guides to travelling Sri Lanka: trains, food, surf, temples, and the quieter corners.",
};

export default function GuidesPage() {
  const [featured, ...rest] = STORIES;

  return (
    <div className="pt-24">
      <section className="mx-auto max-w-6xl px-6 pb-4 pt-12">
        <p className="text-primary text-sm font-semibold uppercase tracking-wide">
          Travel stories
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
          Guides &amp; inspiration
        </h1>
        <p className="text-muted-foreground mt-4 max-w-xl text-lg">
          Practical writing about travelling Sri Lanka — where to go, what to
          eat, and what nobody tells you until you arrive.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        {/* Featured */}
        <Link
          href={`/guides/${featured.slug}`}
          className="group relative mb-6 block h-[420px] overflow-hidden rounded-3xl"
        >
          <SmartImage
            src={featured.image}
            alt={featured.title}
            label={featured.title}
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-8">
            <span className="bg-secondary rounded-full px-3 py-1 text-xs font-semibold text-white">
              {featured.category}
            </span>
            <h2 className="mt-4 max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl">
              {featured.title}
            </h2>
            <p className="mt-3 max-w-xl text-white/80">{featured.excerpt}</p>
            <div className="mt-4 flex items-center gap-4 text-sm text-white/65">
              <span>{featured.author}</span>
              <span className="flex items-center gap-1.5">
                <Clock className="size-3.5" />
                {featured.readTime}
              </span>
            </div>
          </div>
        </Link>

        {/* Grid */}
        <div className="grid gap-5 sm:grid-cols-2">
          {rest.map((story) => (
            <Link
              key={story.slug}
              href={`/guides/${story.slug}`}
              className="group bg-card block overflow-hidden rounded-3xl border transition-all hover:shadow-lg"
            >
              <div className="relative h-48 overflow-hidden">
                <SmartImage
                  src={story.image}
                  alt={story.title}
                  label={story.category}
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              </div>
              <div className="p-6">
                <span className="text-primary text-xs font-semibold uppercase tracking-wide">
                  {story.category}
                </span>
                <h2 className="group-hover:text-primary mt-2 text-xl font-bold leading-tight transition-colors">
                  {story.title}
                </h2>
                <p className="text-muted-foreground mt-2 line-clamp-2 text-sm">
                  {story.excerpt}
                </p>
                <div className="text-muted-foreground mt-4 flex items-center gap-4 text-xs">
                  <span>{story.author}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="size-3" />
                    {story.readTime}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}