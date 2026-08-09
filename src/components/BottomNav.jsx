import { Home, Trophy, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

function BottomNav() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white px-4 py-2 md:hidden">
      <div className="mx-auto flex max-w-md items-center justify-around">
        <Link
          to="/dashboard"
          className={`flex flex-col items-center gap-1 px-5 py-1.5 ${
            isActive("/dashboard")
              ? "text-slate-950"
              : "text-slate-400"
          }`}
        >
          <Home size={20} />
          <span className="text-[11px] font-medium">Home</span>
        </Link>

        <Link
          to="/day/12"
          className={`flex flex-col items-center gap-1 px-5 py-1.5 ${
            isActive("/day/12")
              ? "text-slate-950"
              : "text-slate-400"
          }`}
        >
          <Trophy size={20} />
          <span className="text-[11px] font-medium">Challenge</span>
        </Link>

        <button className="flex flex-col items-center gap-1 px-5 py-1.5 text-slate-400">
          <User size={20} />
          <span className="text-[11px] font-medium">Profile</span>
        </button>
      </div>
    </nav>
  );
}

export default BottomNav;