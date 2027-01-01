export function Badge({ text }: { text: string }) {
  const tone =
    /Critical|Emergency|Overdue|Out of stock/.test(text) ? 'bg-red-100 text-red-800'
    : /High|Abnormal|Urgent|Low stock|Partial|Pending|Borderline/.test(text) ? 'bg-amber-100 text-amber-900'
    : /Available|Paid|Normal|Ready|Reviewed|Completed|Checked In|Discharged/.test(text) ? 'bg-emerald-100 text-emerald-800'
    : 'bg-[#f8ede5] text-[#172333]';
  return <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-bold ${tone}`}>{text}</span>;
}

export function Bar({ value, max }: { value: number; max: number }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div className="h-3 w-full overflow-hidden rounded-full bg-[#f8ede5]">
      <div className="h-full rounded-full bg-[#172333]" style={{ width: `${pct}%` }} />
    </div>
  );
}

export function SectionTitle({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="mb-4">
      <h2 className="text-2xl font-extrabold text-[#172333]">{title}</h2>
      <p className="text-sm text-[#1d2227]/70">{sub}</p>
    </div>
  );
}
