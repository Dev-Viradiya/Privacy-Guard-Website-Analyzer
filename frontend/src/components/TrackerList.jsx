import { ShieldAlert } from "lucide-react";

export default function TrackerList({ trackers }) {
  return (
    <div className="bg-white p-6 rounded-xl border-t-4 border-red-400 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200">
      <div className="flex items-center mb-4">
        <div className="p-3 rounded-full bg-red-100 mr-4">
          <ShieldAlert className="h-6 w-6 text-red-600" />
        </div>
        <h4 className="font-semibold text-lg text-slate-900">Known Trackers</h4>
      </div>
      <p className="text-5xl font-bold text-slate-900">{trackers.length}</p>
      <ul className="mt-3 text-sm text-slate-600 list-disc list-inside space-y-1">
        {trackers.length > 0 ? (
          trackers.map((tracker, idx) => (
            <li key={idx}>{tracker.replace("www.", "").split(".")[0]}</li>
          ))
        ) : (
          <li>No known trackers found.</li>
        )}
      </ul>
    </div>
  );
}
