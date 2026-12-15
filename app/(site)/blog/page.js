import { UTHABITI_BLOG_BASE, UTHABITI_HOME, getBlogs, uthabitiPostUrl } from "@/lib/blog";

// Re-evaluate publish schedule every minute (ISR)
export const revalidate = 60;

export const metadata = {
  title: "Blog | Africa Childcare Forum",
  description:
    "Reflections on building stronger childcare systems across Africa, by Uthabiti Africa.",
};

export default function BlogIndexPage() {
  const blogs = getBlogs();
  // Newest first
  const [featured, ...rest] = [...blogs].sort(
    (a, b) => new Date(b.publishAt) - new Date(a.publishAt) || b.id - a.id
  );
  if (!featured) return null;

  return (
    <main className="bg-stone-50 pt-24 pb-20">
      <header className="mx-auto max-w-6xl px-6 py-12 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-amber-700">
          ACFMombasa2026 · 13–15 October 2026 · Mombasa, Kenya
        </p>
        <h1 className="mt-4 text-4xl font-bold text-stone-900 md:text-6xl">
          Africa Childcare Forum Blog
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-stone-600">
          Reflections on building stronger childcare systems across Africa. Full
          articles are published on the Uthabiti Africa blog.
        </p>
        <p className="mx-auto mt-4 max-w-2xl text-sm text-stone-600">
          Read more on{" "}
          <a
            href={UTHABITI_BLOG_BASE}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-amber-700 hover:underline"
          >
            uthabitiafrica.org/blog
          </a>
          , and learn more about the organisation at{" "}
          <a
            href={UTHABITI_HOME}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-amber-700 hover:underline"
          >
            Uthabiti Africa
          </a>
          .
        </p>
      </header>

      <section className="mx-auto max-w-6xl px-6">
        <a
          href={uthabitiPostUrl(featured.slug)}
          target="_blank"
          rel="noopener noreferrer"
          className="group grid overflow-hidden rounded-3xl bg-white shadow-lg md:grid-cols-2"
        >
          <img
            src={featured.images[0]}
            alt={featured.title}
            className="h-72 w-full object-cover md:h-full"
          />
          <div className="flex flex-col justify-center p-8 md:p-12">
            <span className="text-sm font-semibold text-amber-700">Featured</span>
            <h2 className="mt-3 text-2xl font-bold text-stone-900 group-hover:text-amber-700 md:text-3xl">
              {featured.title}
            </h2>
            <p className="mt-4 text-stone-600">{featured.excerpt}</p>
            <span className="mt-6 text-sm font-medium text-stone-500">
              {featured.author} · {featured.readMinutes} min read
            </span>
            <span className="mt-4 inline-flex text-sm font-semibold text-amber-700 group-hover:underline">
              Read more on Uthabiti Africa →
            </span>
          </div>
        </a>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((b) => (
            <a
              key={b.slug}
              href={uthabitiPostUrl(b.slug)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow transition hover:-translate-y-1 hover:shadow-xl"
            >
              <img src={b.images[0]} alt={b.title} className="h-52 w-full object-cover" />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-bold text-stone-900 group-hover:text-amber-700">
                  {b.title}
                </h3>
                <p className="mt-3 line-clamp-3 text-sm text-stone-600">{b.excerpt}</p>
                <span className="mt-auto pt-4 text-xs text-stone-500">
                  {b.author} · {b.readMinutes} min read
                </span>
                <span className="mt-3 text-sm font-semibold text-amber-700 group-hover:underline">
                  Read more →
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-amber-200 bg-white px-6 py-8 text-center shadow-sm">
          <h2 className="text-xl font-bold text-stone-900">Learn more about Uthabiti Africa</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-stone-600">
            These ACF posts are published on the Uthabiti Africa blog, alongside more writing
            about childcare systems, the care economy and the organisation&apos;s work across Africa.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={UTHABITI_BLOG_BASE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-lg bg-amber-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-amber-800"
            >
              Visit the Uthabiti blog
            </a>
            <a
              href={UTHABITI_HOME}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-lg border border-amber-700 px-5 py-2.5 text-sm font-semibold text-amber-800 hover:bg-amber-50"
            >
              About Uthabiti Africa
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
