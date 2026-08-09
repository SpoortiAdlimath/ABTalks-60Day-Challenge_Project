import { useState } from "react";
import { X, Settings as SettingsIcon, Check } from "lucide-react";

function SettingsModal({ onClose }) {
  const [dailyReminders, setDailyReminders] = useState(true);
  const [publicProgress, setPublicProgress] = useState(true);
  const [streakNotifications, setStreakNotifications] = useState(true);

  const handleSave = () => {
    // Save settings locally
    const settings = {
      dailyReminders,
      publicProgress,
      streakNotifications,
    };

    localStorage.setItem(
      "abtalksSettings",
      JSON.stringify(settings)
    );

    onClose(true);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 px-4 backdrop-blur-sm">

      <div className="w-full max-w-[610px] rounded-[30px] bg-white p-6 shadow-2xl sm:p-8">

        {/* HEADER */}
        <div className="flex items-center justify-between">

          <div className="flex items-center gap-4">

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-900">
              <SettingsIcon size={24} />
            </div>

            <div>
              <h2 className="text-2xl font-black text-slate-950">
                Settings
              </h2>

              <p className="mt-1 text-xs font-medium text-slate-400">
                Manage your challenge preferences
              </p>
            </div>

          </div>

          <button
            onClick={() => onClose(false)}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200"
            aria-label="Close settings"
          >
            <X size={21} />
          </button>

        </div>


        {/* SETTINGS */}
        <div className="mt-7 space-y-4">

          {/* DAILY REMINDERS */}
          <SettingItem
            title="Daily reminders"
            description="Get reminded about today's challenge."
            enabled={dailyReminders}
            onToggle={() =>
              setDailyReminders(!dailyReminders)
            }
          />

          {/* PUBLIC PROGRESS */}
          <SettingItem
            title="Public progress"
            description="Show your challenge progress publicly."
            enabled={publicProgress}
            onToggle={() =>
              setPublicProgress(!publicProgress)
            }
          />

          {/* STREAK NOTIFICATIONS */}
          <SettingItem
            title="Streak notifications"
            description="Receive streak milestone updates."
            enabled={streakNotifications}
            onToggle={() =>
              setStreakNotifications(!streakNotifications)
            }
          />

        </div>


        {/* SAVE BUTTON */}
        <button
          onClick={handleSave}
          className="mt-7 flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 py-4 text-sm font-black text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-indigo-600"
        >
          <Check size={18} />
          Done
        </button>

      </div>

    </div>
  );
}


/* ============================= */
/* SETTING ITEM */
/* ============================= */

function SettingItem({
  title,
  description,
  enabled,
  onToggle,
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-5">

      <div className="min-w-0">

        <h3 className="text-base font-black text-slate-900">
          {title}
        </h3>

        <p className="mt-1 text-sm leading-6 text-slate-500">
          {description}
        </p>

      </div>


      {/* TOGGLE */}
      <button
        type="button"
        onClick={onToggle}
        aria-label={`Toggle ${title}`}
        className={`relative h-7 w-12 flex-shrink-0 rounded-full transition ${
          enabled
            ? "bg-indigo-600"
            : "bg-slate-300"
        }`}
      >

        <span
          className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow-sm transition ${
            enabled
              ? "left-6"
              : "left-1"
          }`}
        />

      </button>

    </div>
  );
}

export default SettingsModal;