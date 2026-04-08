import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function Footer() {
  const t = useTranslations("Footer");
  const year = new Date().getFullYear();

  return (
    <footer className="bg-zinc-950 text-zinc-400">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <h3 className="text-white font-semibold text-xl mb-4">Economy as a Code</h3>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-sm">
              {t("tagline")}
            </p>
            <p className="text-zinc-600 text-xs mt-4 font-mono">{t("isbn")}</p>
          </div>

          <div>
            <h4 className="text-zinc-300 font-medium text-sm mb-5">Pages</h4>
            <ul className="space-y-3">
              {(["methodology", "useCases", "openSource"] as const).map((key) => {
                const hrefs: Record<string, string> = {
                  methodology: "/methodology",
                  useCases: "/use-cases",
                  openSource: "/open-source",
                };
                return (
                  <li key={key}>
                    <Link
                      href={hrefs[key]}
                      className="text-zinc-500 hover:text-white text-sm transition-colors"
                    >
                      {t(key)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h4 className="text-zinc-300 font-medium text-sm mb-5">Links</h4>
            <ul className="space-y-3">
              {(["about", "blog"] as const).map((key) => {
                const hrefs: Record<string, string> = {
                  about: "/about",
                  blog: "/blog",
                };
                return (
                  <li key={key}>
                    <Link
                      href={hrefs[key]}
                      className="text-zinc-500 hover:text-white text-sm transition-colors"
                    >
                      {t(key)}
                    </Link>
                  </li>
                );
              })}
              <li>
                <a
                  href="https://www.linkedin.com/in/tristanmeneret/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-500 hover:text-white text-sm transition-colors"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-800/50 mt-14 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-zinc-600 text-xs">
            {t("copyright", { year: year.toString() })}
          </p>
          <a
            href="https://www.linkedin.com/in/tristanmeneret/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-600 hover:text-zinc-400 text-xs transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
