import { setRequestLocale, getTranslations } from "next-intl/server";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return { title: t("useCases.title"), description: t("useCases.description") };
}

const useCases = [
  {
    key: "csrd",
    num: "01",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    key: "marketing",
    num: "02",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
      </svg>
    ),
  },
  {
    key: "investment",
    num: "03",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
] as const;

export default async function UseCasesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "UseCases" });

  return (
    <div className="pt-32 md:pt-40">
      <section className="pb-16 md:pb-20 text-center">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <h1 className="text-4xl md:text-6xl font-bold text-zinc-900 tracking-tight">{t("title")}</h1>
          <p className="mt-5 text-xl text-zinc-400 max-w-2xl mx-auto">{t("subtitle")}</p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-zinc-50">
        <div className="max-w-4xl mx-auto px-4 md:px-6 space-y-5">
          {useCases.map(({ key, num, icon }) => (
            <div key={key} className="bg-white rounded-2xl border border-zinc-100 p-8 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 group">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-14 h-14 bg-zinc-50 rounded-2xl flex items-center justify-center text-zinc-600 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                  {icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h2 className="text-xl font-semibold text-zinc-900">
                      {t(`${key}.title`)}
                    </h2>
                    <span className="text-xs font-mono text-zinc-300">{num}</span>
                  </div>
                  <p className="text-zinc-400 leading-relaxed mb-5">
                    {t(`${key}.description`)}
                  </p>
                  <div className="inline-flex items-center gap-2 bg-zinc-50 border border-zinc-100 rounded-full px-4 py-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 flex-shrink-0" />
                    <span className="text-sm font-medium text-zinc-600">
                      {t(`${key}.highlight`)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
