import { setRequestLocale, getTranslations } from "next-intl/server";
import { getAllPosts } from "@/lib/blog";
import { Link } from "@/i18n/navigation";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return { title: t("blog.title"), description: t("blog.description") };
}

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Blog" });
  const posts = getAllPosts(locale);

  return (
    <div className="pt-32 md:pt-40">
      <section className="pb-16 md:pb-20 text-center">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <h1 className="text-4xl md:text-6xl font-bold text-zinc-900 tracking-tight">{t("title")}</h1>
          <p className="mt-5 text-xl text-zinc-400 max-w-2xl mx-auto">{t("subtitle")}</p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-zinc-50">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          {posts.length === 0 ? (
            <p className="text-center text-zinc-400 text-lg">{t("noPosts")}</p>
          ) : (
            <div className="space-y-5">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="block bg-white rounded-2xl border border-zinc-100 p-8 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 group"
                >
                  <div className="flex items-center gap-3 text-sm text-zinc-400 mb-3">
                    <time dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString(locale, {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                    <span>&middot;</span>
                    <span>{t("readingTime", { minutes: post.readingTime })}</span>
                  </div>
                  <h2 className="text-xl font-semibold text-zinc-900 group-hover:text-indigo-600 transition-colors">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-zinc-400 leading-relaxed">{post.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span key={tag} className="text-xs font-medium bg-zinc-50 text-zinc-500 px-3 py-1 rounded-full border border-zinc-100">
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
