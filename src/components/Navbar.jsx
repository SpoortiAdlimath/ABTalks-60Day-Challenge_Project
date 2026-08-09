import { Code2 } from "lucide-react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950 text-white">
            <Code2 size={20} />
          </div>

          <div>
            <p className="text-base font-bold text-slate-950">ABTalks</p>
            <p className="text-[10px] font-medium uppercase tracking-wider text-slate-500">
              60 Day Challenge
            </p>
          </div>
        </Link>

        <Link
          to="/dashboard"
          className="rounded-xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Dashboard
        </Link>
      </div>
    </header>
  );
}

export default Navbar;