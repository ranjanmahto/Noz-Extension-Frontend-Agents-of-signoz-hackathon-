function Card({ title, connected }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">

      <div className="flex items-center justify-between">

        <div>

          <h3 className="text-lg font-semibold text-white">
            {title}
          </h3>

          <p className="mt-2 text-sm text-slate-400">
            {connected ? "Connected" : "Not Connected"}
          </p>

        </div>

        <div
          className={`h-4 w-4 rounded-full ${
            connected ? "bg-emerald-500" : "bg-red-500"
          }`}
        />

      </div>

    </div>
  );
}

export default function ConnectionStatus({
  githubConnected,
  signozConnected,
}) {
  return (
    <section className="grid gap-6 md:grid-cols-2">

      <Card
        title="GitHub"
        connected={githubConnected}
      />

      <Card
        title="SigNoz"
        connected={signozConnected}
      />

    </section>
  );
}