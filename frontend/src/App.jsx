import { useState } from "react";
import Header from "./components/Header";
import URLScanner from "./components/URLScanner";
import LoadingSpinner from "./components/LoadingSpinner";
import ReportDashboard from "./components/ReportDashboard";

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [scanData, setScanData] = useState(null);

  const handleScan = async (url) => {
    setIsLoading(true);
    setError(null);
    setScanData(null);

    try {
      const response = await fetch("http://localhost:3001/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setScanData(data);
    } catch (err) {
      setError(err.message);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 text-slate-800 font-sans">
      <div className="container mx-auto p-4 md:p-8 max-w-3xl">
        <Header />

        <URLScanner onScan={handleScan} isLoading={isLoading} />

        {isLoading && <LoadingSpinner />}

        {error && (
          <div className="mt-8 bg-red-100 border border-red-300 text-red-800 px-5 py-4 rounded-lg relative animate-in fade-in">
            <strong className="font-bold">Oops! Something went wrong. </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        {!isLoading && !error && scanData && <ReportDashboard data={scanData} />}
      </div>

      <footer className="text-center p-4 text-slate-400 text-sm mt-8">
        <p>© 2026 Privacy Guard. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
