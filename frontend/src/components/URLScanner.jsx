import { useState } from "react";

export default function URLScanner({ onScan, isLoading }) {
  const [url, setUrl] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (url.trim()) {
      onScan(url.trim());
    }
  };

  return (
    <div className="bg-white/70 backdrop-blur-xl p-6 rounded-2xl border border-slate-200/80 shadow-lg">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
        <input
          type="url"
          placeholder="https://example.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
          className="flex-grow p-4 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-200/80 transition duration-300 text-slate-900 placeholder-slate-400"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="btn-gradient text-white font-semibold py-4 px-8 rounded-lg active:scale-95 shadow-lg shadow-indigo-500/30 disabled:opacity-70"
        >
          {isLoading ? "Scanning..." : "Analyze Site"}
        </button>
      </form>
    </div>
  );
}
