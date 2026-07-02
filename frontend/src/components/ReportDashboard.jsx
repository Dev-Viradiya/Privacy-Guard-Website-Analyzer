import { Cookie, FileText } from "lucide-react";
import RiskScoreCard from "./RiskScoreCard";
import TrackerList from "./TrackerList";

export default function ReportDashboard({ data }) {
  if (!data) return null;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 mt-10">
      <h2 className="text-2xl font-bold mb-6 border-b border-slate-200 pb-4 text-slate-900">
        Privacy Report for: <span className="text-blue-600 font-mono break-all">{data.url}</span>
      </h2>

      <RiskScoreCard score={data.riskScore} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TrackerList trackers={data.trackers} />

        <div className="bg-white p-6 rounded-xl border-t-4 border-amber-400 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200">
          <div className="flex items-center mb-4">
            <div className="p-3 rounded-full bg-amber-100 mr-4">
              <Cookie className="h-6 w-6 text-amber-600" />
            </div>
            <h4 className="font-semibold text-lg text-slate-900">Cookie Analysis</h4>
          </div>
          <p className="text-5xl font-bold text-slate-900">{data.cookies.count}</p>
          <p className="mt-3 text-sm text-slate-600">
            {data.cookies.thirdParty
              ? "Includes third-party cookies, which can track you across different sites."
              : "Only first-party cookies detected. Good!"}
          </p>
        </div>
      </div>

      <div className="mt-6 bg-white p-6 rounded-xl border-t-4 border-green-400 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200">
        <div className="flex items-center">
          <div className="p-3 rounded-full bg-green-100 mr-4">
            <FileText className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <h4 className="font-semibold text-lg text-slate-900">Privacy Policy</h4>
            <div className="mt-1 text-sm text-slate-600">
              {data.privacyPolicy.found ? (
                <>
                  Status: ✅ Found!{" "}
                  <a
                    href={data.privacyPolicy.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 hover:underline ml-2 break-all"
                  >
                    Read Policy
                  </a>
                </>
              ) : (
                "Status: ❌ Not found. A missing policy is a major red flag."
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
