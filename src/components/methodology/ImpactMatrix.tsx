"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

const indicators = ["ie", "is", "if", "ic"] as const;
const effects = ["direct", "indirect", "induced", "total"] as const;

const labels: Record<string, string> = {
  ie: "Impact Éco",
  is: "Impact Social",
  if: "Impact Fiscal",
  ic: "Impact Carbone",
};

const abbrs: Record<string, Record<string, string>> = {
  ie: { direct: "IE_D", indirect: "IE_I", induced: "IE_In", total: "IE_ent" },
  is: { direct: "IS_D", indirect: "IS_I", induced: "IS_In", total: "IS_ent" },
  if: { direct: "IF_D", indirect: "IF_I", induced: "IF_In", total: "IF_ent" },
  ic: { direct: "IC_D", indirect: "IC_I", induced: "IC_In", total: "IC_ent" },
};

export default function ImpactMatrix() {
  const t = useTranslations("Methodology.matrix");
  const [activeCell, setActiveCell] = useState<string | null>(null);

  const effectLabels = {
    direct: t("direct"),
    indirect: t("indirect"),
    induced: t("induced"),
    total: t("total"),
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="p-3 text-left text-sm font-semibold text-zinc-400 border-b border-zinc-100" />
            {effects.map((effect) => (
              <th
                key={effect}
                className={`p-3 text-center text-sm font-semibold border-b border-zinc-100 ${
                  effect === "total" ? "text-zinc-900 bg-zinc-50" : "text-zinc-600"
                }`}
              >
                {effectLabels[effect]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {indicators.map((ind) => (
            <tr key={ind}>
              <td className="p-3 text-sm font-semibold text-zinc-700 border-b border-zinc-100 whitespace-nowrap">
                {labels[ind]}
              </td>
              {effects.map((effect) => {
                const cellId = `${ind}-${effect}`;
                const isActive = activeCell === cellId;
                const isTotal = effect === "total";
                return (
                  <td
                    key={cellId}
                    className={`p-3 text-center border-b border-zinc-100 cursor-pointer transition-all ${
                      isTotal ? "bg-zinc-50/50" : ""
                    } ${isActive ? "bg-indigo-50 ring-1 ring-indigo-200" : "hover:bg-zinc-50"}`}
                    onMouseEnter={() => setActiveCell(cellId)}
                    onMouseLeave={() => setActiveCell(null)}
                  >
                    <span className={`font-mono text-sm font-medium ${isActive ? "text-indigo-600" : "text-zinc-500"}`}>
                      {abbrs[ind][effect]}
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
          <tr className="bg-zinc-950">
            <td className="p-3 text-sm font-semibold text-white rounded-bl-lg">
              {t("total")} ESG
            </td>
            {effects.map((effect) => (
              <td key={effect} className={`p-3 text-center ${effect === "total" ? "rounded-br-lg" : ""}`}>
                <span className="font-mono text-sm font-bold text-indigo-400">
                  {effect === "direct" ? "ED_ent" : effect === "indirect" ? "EI_ent" : effect === "induced" ? "EIn_ent" : "IESG_ent"}
                </span>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
