"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import LocaleSwitcher from "./LocaleSwitcher";
import { useState } from "react";

const navItems = [
  { key: "methodology", href: "/methodology" },
  { key: "useCases", href: "/use-cases" },
  { key: "openSource", href: "/open-source" },
  { key: "about", href: "/about" },
  { key: "blog", href: "/blog" },
] as const;

export default function Header() {
  const t = useTranslations("Navigation");
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-zinc-100">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-zinc-900 font-semibold text-lg tracking-tight">
            Economy as a Code
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={`px-3 py-2 text-sm rounded-full transition-colors ${
                    isActive
                      ? "text-zinc-900 font-medium"
                      : "text-zinc-400 hover:text-zinc-900"
                  }`}
                >
                  {t(item.key)}
                </Link>
              );
            })}
            <div className="ml-4 pl-4 border-l border-zinc-100">
              <LocaleSwitcher />
            </div>
          </nav>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-zinc-500 hover:text-zinc-900 p-2"
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <nav className="lg:hidden pb-4 border-t border-zinc-100 mt-2 pt-4">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3 py-2 text-sm rounded-lg transition-colors ${
                      isActive
                        ? "text-zinc-900 font-medium bg-zinc-50"
                        : "text-zinc-400 hover:text-zinc-900"
                    }`}
                  >
                    {t(item.key)}
                  </Link>
                );
              })}
              <div className="mt-2 pt-2 border-t border-zinc-100 px-3">
                <LocaleSwitcher />
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
