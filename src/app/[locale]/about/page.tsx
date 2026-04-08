import { setRequestLocale, getTranslations } from "next-intl/server";
import Image from "next/image";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return { title: t("about.title"), description: t("about.description") };
}

const timelineKeys = ["2022", "2024", "2025", "soon"] as const;

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "About" });

  return (
    <div className="pt-32 md:pt-40">
      <section className="pb-16 md:pb-20 text-center">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <h1 className="text-4xl md:text-6xl font-bold text-zinc-900 tracking-tight">{t("title")}</h1>
          <p className="mt-5 text-xl text-zinc-400 max-w-2xl mx-auto">{t("subtitle")}</p>
        </div>
      </section>

      {/* Bio */}
      <section className="py-16 md:py-24 bg-zinc-50">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-shrink-0">
              <Image
                src="/images/tristan-meneret.jpg"
                alt="Tristan Méneret"
                width={160}
                height={160}
                className="rounded-2xl object-cover w-32 h-32 md:w-40 md:h-40"
              />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-zinc-900">{t("bio.name")}</h2>
              <p className="text-indigo-600 font-medium mt-1">{t("bio.role")}</p>
              <p className="mt-4 text-lg text-zinc-400 leading-relaxed">{t("bio.description")}</p>
              <a
                href="https://www.linkedin.com/in/tristanmeneret/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-5 px-5 py-2 rounded-full border border-zinc-200 text-sm font-medium text-zinc-600 hover:border-zinc-300 hover:bg-white transition-all"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold text-zinc-900 tracking-tight mb-16">{t("timeline.title")}</h2>
          <div className="relative">
            <div className="absolute left-5 top-0 bottom-0 w-px bg-zinc-200" />
            <div className="space-y-10">
              {timelineKeys.map((key) => (
                <div key={key} className="relative flex items-start gap-8 pl-14">
                  <div className="absolute left-3.5 top-1 w-3.5 h-3.5 rounded-full bg-zinc-900 ring-4 ring-zinc-50" />
                  <div>
                    <span className="text-sm font-bold text-zinc-900 uppercase tracking-wider">
                      {key === "soon" ? (locale === "fr" ? "Prochainement" : "Coming soon") : key}
                    </span>
                    <p className="mt-1.5 text-zinc-400 leading-relaxed">{t(`timeline.items.${key}`)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
