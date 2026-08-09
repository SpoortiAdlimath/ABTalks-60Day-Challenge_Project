import { UserRound } from "lucide-react";

function EmptyState() {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-5">
      <div className="flex gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100">
          <UserRound size={20} />
        </div>

        <div>
          <h3 className="font-bold text-slate-950">
            Complete your profile
          </h3>

          <p className="mt-1 text-sm leading-5 text-slate-500">
            Add your GitHub and LinkedIn profiles to showcase your progress.
          </p>

          <button className="mt-3 text-sm font-bold text-slate-950 underline">
            Complete profile
          </button>
        </div>
      </div>
    </div>
  );
}

export default EmptyState;