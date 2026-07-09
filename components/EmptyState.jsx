export default function EmptyState({ title, body, action }) {
  return (
    <div className="border border-dashed border-border rounded-lg p-10 text-center">
      <p className="font-display text-lg font-semibold">{title}</p>
      {body && <p className="text-sm text-slate mt-2 max-w-sm mx-auto">{body}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
