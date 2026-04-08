"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

export default function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  function switchLocale(newLocale: "fr" | "en") {
    router.replace(pathname, { locale: newLocale });
  }

  return (
    <div className="flex items-center gap-0.5 text-sm bg-zinc-50 rounded-full p-0.5">
      <button
        onClick={() => switchLocale("fr")}
        className={`px-3 py-1 rounded-full transition-all ${
          locale === "fr"
            ? "bg-white text-zinc-900 font-medium shadow-sm"
            : "text-zinc-400 hover:text-zinc-600"
        }`}
      >
        FR
      </button>
      <button
        onClick={() => switchLocale("en")}
        className={`px-3 py-1 rounded-full transition-all ${
          locale === "en"
            ? "bg-white text-zinc-900 font-medium shadow-sm"
            : "text-zinc-400 hover:text-zinc-600"
        }`}
      >
        EN
      </button>
    </div>
  );
}
