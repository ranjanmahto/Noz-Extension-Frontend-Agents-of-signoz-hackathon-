export default function ServiceList({
  services,
  loading,
}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-6  h-100 overflow-auto scrollbar-hide ">

      <div className="mb-5 flex items-center justify-between">

        <h2 className="text-xl font-semibold text-white">
          Services
        </h2>

        <span className="rounded-lg bg-slate-800 px-3 py-1 text-sm text-slate-300">
          {services.length}
        </span>

      </div>

      {loading ? (
        <p className="text-slate-400">
          Loading services...
        </p>
      ) : services.length === 0 ? (
        <p className="text-slate-400">
          No services found.
        </p>
      ) : (
        <div className="space-y-3">

          {services.map((service,index) => (
            <div
              key={index}
              className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 transition hover:border-emerald-500"
            >
              <p className="text-white">
                {service.serviceName}
              </p>
            </div>
          ))}

        </div>
      )}
    </div>
  );
}