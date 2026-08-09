import { CheckCircle2 } from "lucide-react";

function RequirementList({ requirements }) {
  return (
    <div className="space-y-3">
      {requirements.map((requirement) => (
        <div
          key={requirement}
          className="flex items-start gap-3 rounded-2xl bg-slate-50 p-3"
        >
          <CheckCircle2
            size={19}
            className="mt-0.5 shrink-0 text-slate-700"
          />

          <span className="text-sm leading-5 text-slate-600">
            {requirement}
          </span>
        </div>
      ))}
    </div>
  );
}

export default RequirementList;