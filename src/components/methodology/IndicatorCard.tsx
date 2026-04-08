import FormulaBlock from "./FormulaBlock";

interface IndicatorCardProps {
  name: string;
  formula: string;
  direct: string;
  indirect: string;
  induced: string;
}

export default function IndicatorCard({
  name,
  formula,
  direct,
  indirect,
  induced,
}: IndicatorCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-zinc-100 p-8 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
      <h3 className="text-xl font-semibold text-zinc-900 mb-4">{name}</h3>
      <FormulaBlock formula={formula} />
      <ul className="mt-5 space-y-3">
        {[direct, indirect, induced].map((item, i) => (
          <li key={i} className="flex items-start gap-3 text-zinc-400">
            <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-zinc-300 mt-2" />
            <span className="leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
