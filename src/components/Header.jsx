export default function Header() {
  return (
    <header className="mb-10 flex items-center justify-between border-b border-slate-800 pb-6">
      <div>
        <h1 className="text-4xl font-bold text-white">
          Noz-Extension
        </h1>

        
      </div>

      <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2">
        <span className="text-sm font-medium text-emerald-400">
         AI Investigating agent
        </span>
      </div>
    </header>
  );
}