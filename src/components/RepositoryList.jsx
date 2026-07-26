export default function RepositoryList({repositories,loading}) {
    console.log("repoooooooooooooooooooooooo",repositories)
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 h-100 overflow-auto scrollbar-hide">

      <div className="mb-5 flex items-center justify-between">

        <h2 className="text-xl font-semibold text-white">
          Repositories
        </h2>

        <span className="rounded-lg bg-slate-800 px-3 py-1 text-sm text-slate-300">
          {repositories.length}
        </span>

      </div>

      {loading ? (
        <p className="text-slate-400">
          Loading repositories...
        </p>
      ) : repositories.length === 0 ? (
        <p className="text-slate-400">
          No repositories found.
        </p>
      ) : (
        <div className="space-y-3">

          {repositories.map((repo,index) => (
            <div
              key={index}
              className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 transition hover:border-emerald-500"
            >
              <p className="text-white">
                {repo.name}
              </p>
            </div>
          ))}

        </div>
      )}

    </div>
  );
}