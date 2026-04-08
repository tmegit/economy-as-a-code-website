import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function CTASection() {
  const t = useTranslations("Home.cta");

  return (
    <section className="py-20 md:py-32 bg-zinc-50">
      <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-zinc-900 tracking-tight">
          {t("title")}
        </h2>
        <p className="mt-5 text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          {t("description")}
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/open-source"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-zinc-900 text-white font-medium rounded-full hover:bg-zinc-800 transition-colors text-sm"
          >
            {t("book")}
          </Link>
          <Link
            href="/use-cases"
            className="inline-flex items-center justify-center px-8 py-3.5 border border-zinc-200 text-zinc-600 font-medium rounded-full hover:border-zinc-300 hover:bg-white transition-colors text-sm"
          >
            {t("useCases")}
          </Link>
        </div>
      </div>
    </section>
  );
}
