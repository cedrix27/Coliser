interface Insight {
  value: string;
  label: string;
  description: string;
}

export function ProfileInsights({ insights }: { insights: Insight[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {insights.map((insight) => (
        <div
          key={insight.label}
          className="rounded-3xl border border-white/70 bg-white/80 p-6 text-sm text-muted-foreground shadow-[0_18px_60px_rgba(12,56,44,0.1)]"
        >
          <p className="text-xs uppercase tracking-[0.32em] text-primary">
            {insight.label}
          </p>
          <p className="mt-2 font-display text-3xl font-semibold text-foreground">
            {insight.value}
          </p>
          <p className="mt-2 leading-relaxed">{insight.description}</p>
        </div>
      ))}
    </div>
  );
}
