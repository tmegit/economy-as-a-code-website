import { setRequestLocale, getTranslations } from "next-intl/server";
import { getPostBySlug, getPostSlugs } from "@/lib/blog";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeHighlight from "rehype-highlight";

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of routing.locales) {
    for (const slug of getPostSlugs(locale)) {
      params.push({ locale, slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = getPostBySlug(locale, slug);
  return {
    title: `${post.title} — Economy as a Code`,
    description: post.description,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Blog" });
  const post = getPostBySlug(locale, slug);

  return (
    <div className="pt-24 md:pt-32">
      <article className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <Link
            href="/blog"
            className="inline-flex items-center text-sm text-zinc-400 hover:text-zinc-900 transition-colors mb-8"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            {t("backToBlog")}
          </Link>

          <header className="mb-12">
            <div className="flex items-center gap-3 text-sm text-zinc-400 mb-4">
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString(locale, {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
              <span>&middot;</span>
              <span>{t("readingTime", { minutes: post.readingTime })}</span>
              <span>&middot;</span>
              <span>{post.author}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-zinc-900 tracking-tight leading-tight">
              {post.title}
            </h1>
            <div className="mt-4 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="text-xs font-medium bg-zinc-100 text-zinc-600 px-2.5 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </header>

          <div className="prose prose-zinc prose-lg max-w-none prose-headings:tracking-tight prose-a:text-indigo-600 prose-a:no-underline hover:prose-a:underline">
            <MDXRemote
              source={post.content}
              options={{
                mdxOptions: {
                  remarkPlugins: [remarkGfm],
                  rehypePlugins: [rehypeSlug, rehypeHighlight],
                },
              }}
            />
          </div>
        </div>
      </article>
    </div>
  );
}
