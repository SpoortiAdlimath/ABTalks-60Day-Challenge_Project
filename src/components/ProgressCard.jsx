import { Target } from "lucide-react";

function ProgressCard({ completed, total }) {
  const percentage = Math.round((completed / total) * 100);

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            Challenge progress
          </p>

          <h3 className="mt-1 text-2xl font-bold text-slate-950">
            {completed}
            <span className="text-base font-medium text-slate-400">
              {" "}
              / {total} days
            </span>
          </h3>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100">
          <Target size={20} />
        </div>
      </div>

      <div className="mt-5">
        <div className="mb-2 flex justify-between text-xs font-semibold">
          <span className="text-slate-500">Overall completion</span>
          <span className="text-slate-950">{percentage}%</span>
        </div>

        <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-slate-950 transition-all"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default ProgressCard;