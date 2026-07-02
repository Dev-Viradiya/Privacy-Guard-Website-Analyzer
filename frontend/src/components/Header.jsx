import { ShieldCheck } from "lucide-react";

export default function Header() {
  return (
    <header className="text-center mb-12">
      <div className="inline-block bg-white p-4 rounded-full border border-slate-200 mb-4 shadow-md">
        <ShieldCheck className="h-12 w-12 text-blue-500" />
      </div>
      <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">Privacy Guard</h1>
      <p className="text-slate-500 mt-3 text-lg">Uncover the digital footprint of any website.</p>
    </header>
  );
}
