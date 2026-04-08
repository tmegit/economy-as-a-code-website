export default function FormulaBlock({ formula, label }: { formula: string; label?: string }) {
  return (
    <div className="bg-zinc-50 border border-zinc-100 rounded-lg px-6 py-4 my-4">
      {label && (
        <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider mb-2">{label}</p>
      )}
      <p className="font-mono text-lg text-zinc-900 font-medium">{formula}</p>
    </div>
  );
}
