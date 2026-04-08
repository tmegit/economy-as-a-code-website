import { setRequestLocale, getTranslations } from "next-intl/server";
import IndicatorCard from "@/components/methodology/IndicatorCard";
import ImpactMatrix from "@/components/methodology/ImpactMatrix";
import FormulaBlock from "@/components/methodology/FormulaBlock";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return {
    title: t("methodology.title"),
    description: t("methodology.description"),
  };
}

export default async function MethodologyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Methodology" });

  return (
    <div className="pt-32 md:pt-40">
      {/* Header */}
      <section className="pb-16 md:pb-20 text-center">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 mb-6">
            <span className="text-sm font-medium text-indigo-700">EaaC Framework</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-zinc-900 tracking-tight">
            {t("title")}
          </h1>
          <p className="mt-5 text-xl text-zinc-400 max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </div>
      </section>

      {/* Definition */}
      <section className="py-16 md:py-24 bg-zinc-50">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold text-zinc-900 tracking-tight mb-6">
            {t("definition.title")}
          </h2>
          <p className="text-lg text-zinc-500 leading-relaxed">
            {t("definition.content")}
          </p>
        </div>
      </section>

      {/* Indicators */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-5xl font-bold text-zinc-900 tracking-tight mb-16 text-center">
            {t("indicators.title")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {(["ie", "is", "if", "ic"] as const).map((key) => (
              <IndicatorCard
                key={key}
                name={t(`indicators.${key}.name`)}
                formula={t(`indicators.${key}.formula`)}
                direct={t(`indicators.${key}.direct`)}
                indirect={t(`indicators.${key}.indirect`)}
                induced={t(`indicators.${key}.induced`)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Matrix */}
      <section className="py-20 md:py-32 bg-zinc-50">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-zinc-900 tracking-tight">
              {t("matrix.title")}
            </h2>
            <p className="mt-5 text-lg text-zinc-400 max-w-2xl mx-auto">
              {t("matrix.description")}
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-zinc-100 p-6 md:p-10">
            <ImpactMatrix />
          </div>
          <div className="mt-10 max-w-xl mx-auto">
            <FormulaBlock formula={t("matrix.formula")} label="Impact ESG Total" />
          </div>
        </div>
      </section>

      {/* Sources */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold text-zinc-900 tracking-tight mb-6">
            {t("sources.title")}
          </h2>
          <p className="text-lg text-zinc-400 leading-relaxed mb-10">
            {t("sources.description")}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {(["rne", "insee", "fiscal", "ademe"] as const).map((key) => (
              <div key={key} className="bg-zinc-50 rounded-xl border border-zinc-100 p-5 flex items-center gap-4">
                <div className="flex-shrink-0 w-2 h-2 rounded-full bg-indigo-500" />
                <span className="text-zinc-600 font-medium">{t(`sources.items.${key}`)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
