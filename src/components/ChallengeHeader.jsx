import { ArrowLeft, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";

function ChallengeHeader({ day }) {
  return (
    <div className="mb-6 flex items-center justify-between">
      <Link
        to="/dashboard"
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700"
      >
        <ArrowLeft size={19} />
      </Link>

      <div className="flex items-center gap-2 text-sm font-semibold text-slate-500">
        <CalendarDays size={17} />
        Day {day} / 60
      </div>

      <div className="w-10" />
    </div>
  );
}

export default ChallengeHeader;