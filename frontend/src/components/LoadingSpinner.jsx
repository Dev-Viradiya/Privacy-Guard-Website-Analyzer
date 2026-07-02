export default function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center py-8 animate-in fade-in duration-500">
      <div className="animate-spin rounded-full h-10 w-10 border-4 border-slate-200 border-t-blue-500"></div>
      <p className="ml-4 text-slate-600">Scanning for trackers and cookies... This may take a moment.</p>
    </div>
  );
}
