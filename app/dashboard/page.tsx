import Link from "next/link";

const recentResumes = [
  { name: "Software Engineer – Google", updated: "2h ago", score: 92, status: "active" },
  { name: "Frontend Developer – Stripe", updated: "1d ago", score: 78, status: "draft" },
  { name: "Full Stack – Startup", updated: "3d ago", score: 85, status: "active" },
];

const stats = [
  { label: "Resumes Created", value: "3", icon: "📄", change: "+1 this week" },
  { label: "ATS Score (avg)", value: "85%", icon: "🎯", change: "+12% vs last" },
  { label: "Profile Views", value: "24", icon: "👁", change: "+8 this week" },
  { label: "Downloads", value: "7", icon: "⬇", change: "+3 this week" },
];

export default function DashboardPage() {
  return (
    <div className="h-full overflow-y-auto p-6">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Welcome */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">Good morning, John 👋</h2>
            <p className="text-slate-400 text-sm mt-1">Your ATS score is up 12% — keep going.</p>
          </div>
          <Link
            href="/dashboard/builder"
            className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Resume
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <div key={i} className="bg-[#111122] border border-white/10 rounded-2xl p-5 hover:border-white/20 transition-colors">
              <div className="text-2xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-bold text-white mb-0.5">{stat.value}</div>
              <div className="text-slate-400 text-xs font-medium">{stat.label}</div>
              <div className="text-emerald-400 text-xs mt-1">{stat.change}</div>
            </div>
          ))}
        </div>

        {/* Recent resumes */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Your Resumes</h3>
            <Link href="/dashboard/builder" className="text-indigo-400 hover:text-indigo-300 text-sm transition-colors">
              View all
            </Link>
          </div>
          <div className="space-y-3">
            {recentResumes.map((resume, i) => (
              <div key={i} className="bg-[#111122] border border-white/10 rounded-xl p-4 flex items-center justify-between hover:border-white/20 transition-all duration-200 hover:bg-[#131326] group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-white font-medium text-sm">{resume.name}</div>
                    <div className="text-slate-500 text-xs">Updated {resume.updated}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="hidden sm:flex items-center gap-2">
                    <div className="text-xs text-slate-400">ATS</div>
                    <div className={`text-xs font-semibold ${resume.score >= 85 ? "text-emerald-400" : "text-amber-400"}`}>
                      {resume.score}%
                    </div>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                    resume.status === "active"
                      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                      : "bg-slate-500/10 text-slate-400 border border-slate-500/20"
                  }`}>
                    {resume.status}
                  </span>
                  <Link
                    href="/dashboard/builder"
                    className="text-slate-500 hover:text-indigo-400 transition-colors"
                    aria-label="Edit resume"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI tip card */}
        <div className="bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-2xl p-5 flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div>
            <div className="text-white font-semibold text-sm mb-1">AI Tip of the day</div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Your "Frontend Developer" resume is missing quantified achievements. Adding numbers (e.g., "improved load time by 40%") can boost your ATS score by up to 15%.
            </p>
            <button className="text-indigo-400 hover:text-indigo-300 text-xs mt-2 font-medium transition-colors">
              Apply AI suggestions →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
