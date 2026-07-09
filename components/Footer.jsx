export default function Footer() {
  return (
    <footer className="border-t border-border mt-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <p className="font-mono text-xs text-slate">
          Ticket Board — a demo job board. Data is stored in your browser only.
        </p>
        <p className="font-mono text-xs text-slate">
          Built with Next.js · Deployed on Vercel
        </p>
      </div>
    </footer>
  );
}
