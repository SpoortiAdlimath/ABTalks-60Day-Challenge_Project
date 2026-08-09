import { Flame, Medal, Rocket, Trophy } from "lucide-react";

const icons = {
  Flame,
  Medal,
  Rocket,
  Trophy,
};

function AchievementCard({ achievement }) {
  const Icon = icons[achievement.icon] || Trophy;

  return (
    <div
      className={`min-w-[145px] rounded-2xl border p-4 ${
        achievement.unlocked
          ? "border-slate-200 bg-white"
          : "border-slate-100 bg-slate-50 opacity-50"
      }`}
    >
      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100">
        <Icon size={18} />
      </div>

      <p className="text-sm font-bold text-slate-950">
        {achievement.title}
      </p>

      <p className="mt-1 text-xs leading-5 text-slate-500">
        {achievement.description}
      </p>
    </div>
  );
}

export default AchievementCard;