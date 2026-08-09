import { Flame, ChevronRight } from "lucide-react";

function StreakCard({ streak }) {
  return (
    <div className="overflow-hidden rounded-3xl bg-slate-950 p-5 text-white shadow-lg">
      <div className="flex items-start justify-between">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
              <Flame size={20} />
            </div>

            <span className="text-sm font-medium text-slate-300">
              Current streak
            </span>
          </div>

          <div className="flex items-end gap-2">
            <span className="text-4xl font-bold tracking-tight">
              {streak}
            </span>

            <span className="mb-1 text-sm text-slate-400">
              days
            </span>
          </div>
        </div>

        <div className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">
          🔥 Keep going
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
        <p className="text-sm text-slate-300">
          One more day to reach a 12-day streak.
        </p>

        <ChevronRight size={18} className="text-slate-400" />
      </div>
    </div>
  );
}

export default StreakCard;