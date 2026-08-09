import { ArrowUpRight, Clock3 } from "lucide-react";
import { Link } from "react-router-dom";

function TaskCard({ challenge }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
          DAY {challenge.day}
        </span>

        <span className="flex items-center gap-1 text-xs font-medium text-slate-500">
          <Clock3 size={14} />
          {challenge.duration}
        </span>
      </div>

      <h3 className="text-xl font-bold tracking-tight text-slate-950">
        {challenge.title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-slate-500">
        {challenge.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {challenge.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600"
          >
            {skill}
          </span>
        ))}
      </div>

      <Link
        to={`/day/${challenge.day}`}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 py-3.5 text-sm font-bold text-white transition hover:bg-slate-800"
      >
        Continue Day {challenge.day}
        <ArrowUpRight size={17} />
      </Link>
    </div>
  );
}

export default TaskCard;