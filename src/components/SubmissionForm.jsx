import { CheckCircle2, Github, Linkedin, Send } from "lucide-react";
import { useState } from "react";

function SubmissionForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
          <CheckCircle2 size={28} />
        </div>

        <h3 className="mt-4 text-xl font-bold text-slate-950">
          Day 12 completed!
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Great work. Your challenge streak is now 12 days.
        </p>

        <button
          onClick={() => setSubmitted(false)}
          className="mt-5 text-sm font-semibold text-slate-700 underline"
        >
          Edit submission
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div>
        <h3 className="text-lg font-bold text-slate-950">
          Submit your proof
        </h3>

        <p className="mt-1 text-sm leading-5 text-slate-500">
          Add links to prove today's work.
        </p>
      </div>

      <div className="mt-5 space-y-4">
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            GitHub repository
          </label>

          <div className="relative">
            <Github
              size={18}
              className="absolute left-3 top-3.5 text-slate-400"
            />

            <input
              type="url"
              required
              placeholder="https://github.com/..."
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm outline-none transition focus:border-slate-950 focus:bg-white"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            GitHub commit
          </label>

          <div className="relative">
            <Github
              size={18}
              className="absolute left-3 top-3.5 text-slate-400"
            />

            <input
              type="url"
              required
              placeholder="https://github.com/.../commit/..."
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm outline-none transition focus:border-slate-950 focus:bg-white"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            LinkedIn post
          </label>

          <div className="relative">
            <Linkedin
              size={18}
              className="absolute left-3 top-3.5 text-slate-400"
            />

            <input
              type="url"
              required
              placeholder="https://linkedin.com/posts/..."
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm outline-none transition focus:border-slate-950 focus:bg-white"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 py-3.5 text-sm font-bold text-white transition hover:bg-slate-800"
      >
        Submit Day 12
        <Send size={17} />
      </button>
    </form>
  );
}

export default SubmissionForm;