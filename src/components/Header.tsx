import { Users, Calendar, RotateCcw } from "lucide-react";

interface Props {
  orgId: string;
  service: string;
  setService: (v: string) => void;
  resetQueue: () => Promise<{ error: string | null } | void>;
}

export function Header({
  orgId,
  service,
  setService,
  resetQueue,
}: Readonly<Props>) {
  const today = () => new Date().toISOString().slice(0, 10);

  const handleReset = async () => {
    const confirmed = confirm("Are you sure you want to reset today's queue?");
    if (!confirmed) return;
    const res = await resetQueue();
    if (res?.error) {
      alert("Error resetting: " + res.error);
    } else {
      alert("✅ Queue reset successfully!");
    }
  };

  return (
    <div className="mb-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Users className="w-8 h-8 text-blue-600" />
            Queue Admin
          </h1>
          <p className="text-gray-600 mt-1">
            Organization: <span className="font-medium">{orgId}</span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-gray-200">
            <Calendar className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">{today()}</span>
          </div>

          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="px-4 py-2 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm font-medium"
          >
            <option value="lunch">🍽️ Lunch Service</option>
            <option value="dinner">🌙 Dinner Service</option>
          </select>

          <button
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
          >
            <RotateCcw className="w-4 h-4" />
            Reset Queue
          </button>
        </div>
      </div>
    </div>
  );
}
