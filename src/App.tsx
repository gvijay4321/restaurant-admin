// src/App.tsx
import { useState, useEffect } from "react";
import { AlertCircle } from "lucide-react";
import { useQueue } from "./hooks/useQueue";
import { StatsPanel } from "./components/StatsPanel";
import { Header } from "./components/Header";
import { QueueArea } from "./components/QueueArea";

function App() {
  const [service, setService] = useState("lunch");
  const [orgId, setOrgId] = useState("Dhanam Mess");

  const { queue, loading, error, handleAction, resetQueue } = useQueue(
    orgId,
    service
  );

  // Initial load of URL params (org and svc)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlOrgId = params.get("org") || "default";
    const urlService = params.get("svc") || "lunch";

    setOrgId(urlOrgId);
    setService(urlService);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <Header
            orgId={orgId}
            service={service}
            setService={setService}
            resetQueue={resetQueue}
          />
          {/* Stats */}
          <StatsPanel queue={queue} />
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-center gap-2 text-red-800">
              <AlertCircle className="w-5 h-5" />
              <span className="font-medium">Error: {error}</span>
            </div>
          </div>
        )}

        {/* Queue area */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <QueueArea
            queue={queue}
            loading={loading}
            service={service}
            onAction={handleAction}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
