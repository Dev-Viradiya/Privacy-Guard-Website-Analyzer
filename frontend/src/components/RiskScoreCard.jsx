export default function RiskScoreCard({ score }) {
  let colorClass = "text-green-600";
  let borderClass = "border-green-400";
  let desc = "Low Risk";

  if (score > 75) {
    colorClass = "text-red-600";
    borderClass = "border-red-400";
    desc = "High Risk";
  } else if (score > 40) {
    colorClass = "text-amber-600";
    borderClass = "border-amber-400";
    desc = "Moderate Risk";
  }

  return (
    <div className={`bg-white text-center p-6 rounded-xl mb-6 transition-all duration-500 border-t-4 shadow-sm hover:-translate-y-1 hover:shadow-md ${borderClass}`}>
      <h3 className="text-lg font-semibold text-slate-700">Overall Privacy Risk</h3>
      <p className={`text-7xl font-bold my-2 ${colorClass}`}>{score}</p>
      <p className="text-slate-500 text-lg">{desc}</p>
    </div>
  );
}
