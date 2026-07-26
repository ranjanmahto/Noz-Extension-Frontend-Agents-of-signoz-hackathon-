import { useEffect, useState } from "react";
import api from "../services/api";

export default function MappingCard({
  services,
  repositories,
  enabled,
  loading,
  onSaved,
}) {
  const [mappings, setMappings] = useState({});
  const [saving, setSaving] = useState(false);

  const allMapped =
    services.length > 0 &&
    services.every((service) => mappings[service.serviceName]);

  useEffect(() => {
    const initial = {};

    services.forEach((service) => {
      initial[service.serviceName] = "";
    });

    setMappings(initial);
  }, [services]);

  function handleChange(serviceName, repository) {
    setMappings((prev) => ({
      ...prev,
      [serviceName]: repository,
    }));
  }

  async function handleSave() {
    const payload = Object.entries(mappings).map(
      ([service, repository]) => ({
        service,
        repository,
      })
    );

    try {
      setSaving(true);

      await api.post("/mapping", {
        mappings: payload,
      });

      onSaved();
    } catch (err) {
      console.log(err);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">
          Service Mapping
        </h2>

        <span className="rounded-lg bg-slate-800 px-3 py-1 text-sm text-slate-300">
          {services.length}
        </span>
      </div>

      {!enabled && (
        <div className="rounded-lg border border-yellow-700 bg-yellow-900/20 p-4 text-yellow-300">
          Connect GitHub and SigNoz before creating mappings.
        </div>
      )}

      {enabled && !loading && (
        <>
          <div className="space-y-4">
            {services.map((service) => (
              <div
                key={service.serviceName}
                className="grid gap-4 md:grid-cols-2"
              >
                <div className="rounded-lg bg-slate-800 px-4 py-3 text-white">
                  {service.serviceName}
                </div>

                <select
                  value={mappings[service.serviceName] || ""}
                  onChange={(e) =>
                    handleChange(service.serviceName, e.target.value)
                  }
                  className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-emerald-500"
                >
                  <option value="">
                    Select Repository
                  </option>

                  {repositories.map((repo) => (
                    <option
                      key={repo.id}
                      value={repo.name}
                    >
                      {repo.name}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          <button
            onClick={handleSave}
            disabled={saving || !allMapped}
            className="mt-8 rounded-lg bg-emerald-500 px-6 py-3 font-semibold text-black transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save Mapping"}
          </button>
        </>
      )}
    </div>
  );
}