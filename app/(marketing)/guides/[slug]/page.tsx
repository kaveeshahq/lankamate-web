import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, ArrowRight } from "lucide-react";
import { STORIES, getStory } from "@/features/landing/data/stories";
import { SmartImage } from "@/components/marketing/smart-image";

/** Pre-renders all five articles at build time. */
export function generateStaticParams() {
  return STORIES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) return { title: "Guide not found — LankaMate" };
  return {
    title: `${story.title} — LankaMate`,
    description: story.excerpt,
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = getStory(slug);

  if (!story) notFound();

  const related = STORIES.filter((s) => s.slug !== story.slug).slice(0, 3);

  return (
    <article className="pt-20">
      {/* Hero */}
      <header className="relative h-[52vh] min-h-[380px]">
        <SmartImage
          src={story.image}
          alt={story.title}
          label={story.category}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30" />

        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-3xl px-6 pb-12">
            <span className="bg-secondary rounded-full px-3 py-1 text-xs font-semibold text-white">
              {story.category}
            </span>
            <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              {story.title}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-white/75">
              <span>{story.author}</span>
              <span className="flex items-center gap-1.5">
                <Clock className="size-3.5" />
                {story.readTime}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-6 py-14">
        <Link
          href="/guides"
          className="text-muted-foreground hover:text-primary mb-10 inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
        >
          <ArrowLeft className="size-4" />
          All guides
        </Link>

        <p className="text-muted-foreground text-xl leading-relaxed">
          {story.standfirst}
        </p>

        <div className="mt-10 space-y-6">
          {story.body.map((block, i) => {
            if (block.type === "heading") {
              return (
                <h2
                  key={i}
                  className="pt-4 text-2xl font-bold tracking-tight"
                >
                  {block.text}
                </h2>
              );
            }

            if (block.type === "list") {
              return (
                <ul key={i} className="space-y-2.5">
                  {block.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="bg-primary mt-2.5 size-1.5 shrink-0 rounded-full" />
                      <span className="text-foreground/85 leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              );
            }

            if (block.type === "tip") {
              return (
                <div
                  key={i}
                  className="bg-secondary/8 border-secondary rounded-r-xl border-l-4 p-5"
                >
                  <p className="text-secondary text-xs font-semibold uppercase tracking-wide">
                    Good to know
                  </p>
                  <p className="text-foreground/85 mt-1.5 leading-relaxed">
                    {block.text}
                  </p>
                </div>
              );
            }

            if (block.type === "quote") {
              return (
                <blockquote
                  key={i}
                  className="border-primary my-8 border-l-4 pl-6"
                >
                  <p className="text-xl font-medium italic leading-relaxed">
                    {block.text}
                  </p>
                </blockquote>
              );
            }

            return (
              <p key={i} className="text-foreground/85 leading-relaxed">
                {block.text}
              </p>
            );
          })}
        </div>

        {/* CTA */}
        <div className="from-primary to-primary/85 relative mt-16 overflow-hidden rounded-3xl bg-gradient-to-br p-8 text-white">
          <div className="bg-accent/20 pointer-events-none absolute -right-12 -top-12 size-52 rounded-full blur-3xl" />
          <div className="relative">
            <h2 className="text-2xl font-bold tracking-tight">
              Ready to plan this trip?
            </h2>
            <p className="mt-2 max-w-md text-white/85">
              Tell LankaMate your dates, budget, and what you&apos;re into.
              You&apos;ll have a full day-by-day itinerary in about a minute.
            </p>
            <Link
              href="/register"
              className="text-primary mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold shadow-lg transition-transform hover:scale-105"
            >
              Start planning free
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Related */}
      <section className="border-t">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="mb-8 text-2xl font-bold tracking-tight">
            More guides
          </h2>
          <div className="grid gap-5 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/guides/${r.slug}`}
                className="group bg-card block overflow-hidden rounded-2xl border transition-all hover:shadow-lg"
              >
                <div className="relative h-36 overflow-hidden">
                  <SmartImage
                    src={r.image}
                    alt={r.title}
                    label={r.category}
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                </div>
                <div className="p-4">
                  <span className="text-primary text-xs font-semibold uppercase tracking-wide">
                    {r.category}
                  </span>
                  <h3 className="group-hover:text-primary mt-1.5 line-clamp-2 font-bold leading-tight transition-colors">
                    {r.title}
                  </h3>
                  <p className="text-muted-foreground mt-2 flex items-center gap-1 text-xs">
                    <Clock className="size-3" />
                    {r.readTime}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}