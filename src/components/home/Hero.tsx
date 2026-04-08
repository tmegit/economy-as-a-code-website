import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function Hero() {
  const t = useTranslations("Home.hero");

  return (
    <section className="relative bg-white pt-32 pb-24 md:pt-44 md:pb-32 overflow-hidden">
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f4f4f5_1px,transparent_1px),linear-gradient(to_bottom,#f4f4f5_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,white_70%)]" />

      <div className="relative max-w-4xl mx-auto px-4 md:px-6 text-center">
        {/* Badge pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 mb-8">
          <span className="w-2 h-2 rounded-full bg-indigo-500" />
          <span className="text-sm font-medium text-indigo-700">Open Source ESG Methodology</span>
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-zinc-900 tracking-tight leading-[1.1]">
          {t("title")}
        </h1>
        <p className="mt-6 text-xl md:text-2xl text-zinc-400 font-light max-w-2xl mx-auto leading-relaxed">
          {t("description")}
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/methodology"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-zinc-900 text-white font-medium rounded-full hover:bg-zinc-800 transition-colors text-sm"
          >
            {t("cta")}
            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
          <a
            href="https://github.com/tmegit/economy-as-a-code"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-3.5 border border-zinc-200 text-zinc-600 font-medium rounded-full hover:border-zinc-300 hover:bg-zinc-50 transition-colors text-sm"
          >
            <svg className="mr-2 w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            {t("ctaSecondary")}
          </a>
        </div>

        {/* Trust indicators */}
        <div className="mt-16 pt-10 border-t border-zinc-100">
          <p className="text-xs font-medium text-zinc-400 uppercase tracking-widest mb-6">
            Méthodologie utilisée par 100+ structures
          </p>
          <div className="flex items-center justify-center gap-8 md:gap-12 text-zinc-300">
            <span className="text-sm font-semibold text-zinc-400">SOCIÉTÉ.COM</span>
            <span className="text-zinc-200">|</span>
            <span className="text-sm font-semibold text-zinc-400">IN FRANCE</span>
            <span className="text-zinc-200">|</span>
            <span className="text-sm font-semibold text-zinc-400">ROLAND BERGER</span>
            <span className="text-zinc-200">|</span>
            <span className="text-sm font-semibold text-zinc-400">PWC</span>
          </div>
        </div>
      </div>
    </section>
  );
}
