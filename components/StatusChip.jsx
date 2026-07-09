const styles = {
  OPEN: "bg-teal/10 text-teal border-teal/30",
  CLOSED: "bg-danger/10 text-danger border-danger/30",
  Remote: "bg-amber/15 text-[#8a5a06] border-amber/40",
  default: "bg-black/5 text-slate border-border",
};

export default function StatusChip({ children, tone = "default" }) {
  const cls = styles[tone] || styles.default;
  return (
    <span
      className={`inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wide px-2 py-0.5 rounded border ${cls}`}
    >
      {children}
    </span>
  );
}
