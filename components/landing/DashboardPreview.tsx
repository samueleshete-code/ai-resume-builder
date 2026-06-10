export default function DashboardPreview() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-600/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-xs text-emerald-300 mb-4 border border-emerald-500/30">
            Live dashboard
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Your resume. Your control.
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            A powerful editor with live preview — like Notion meets Google Docs, built for job seekers.
          </p>
        </div>

        {/* Dashboard mockup */}
        <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-indigo-500/10">
          {/* Browser chrome */}
          <div className="bg-[#1a1a2e] px-4 py-3 flex items-center gap-3 border-b border-white/10">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <div className="flex-1 mx-4">
              <div className="bg-white/5 rounded-md px-3 py-1 text-xs text-slate-500 text-center">
                app.resumeai.com/dashboard
              </div>
            </div>
          </div>

          {/* App layout */}
          <div className="bg-[#0d0d1a] flex" style={{ minHeight: "480px" }}>
            {/* Sidebar */}
            <div className="w-52 bg-[#111122] border-r border-white/10 p-4 flex flex-col gap-1 shrink-0">
              <div className="flex items-center gap-2 mb-6 mt-2">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">AI</div>
                <span className="text-white text-sm font-semibold">ResumeAI</span>
              </div>
              {[
                { label: "Dashboard", icon: "⊞", active: false },
                { label: "Resume Builder", icon: "✦", active: true },
                { label: "Templates", icon: "⊟", active: false },
                { label: "Settings", icon: "⚙", active: false },
              ].map((item) => (
                <div
                  key={item.label}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs cursor-pointer transition-colors ${
                    item.active
                      ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
                      : "text-slate-500 hover:text-slate-300 hover:bg-white/5"
                  }`}
                >
                  <span>{item.icon}</span>
                  {item.label}
                </div>
              ))}
              <div className="mt-auto pt-4 border-t border-white/10">
                <div className="flex items-center gap-2 px-3 py-2">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs">JD</div>
                  <div>
                    <div className="text-white text-xs font-medium">John Doe</div>
                    <div className="text-slate-500 text-[10px]">Pro Plan</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Editor */}
            <div className="flex-1 p-6 overflow-hidden">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-white font-semibold text-base">Resume Builder</h3>
                <button className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs px-4 py-2 rounded-lg font-medium">
                  Export PDF
                </button>
              </div>

              {/* Section tabs */}
              <div className="flex gap-2 mb-6 flex-wrap">
                {["Personal Info", "Experience", "Education", "Skills"].map((tab, i) => (
                  <div
                    key={tab}
                    className={`px-3 py-1.5 rounded-lg text-xs cursor-pointer ${
                      i === 0 ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30" : "text-slate-500 bg-white/5"
                    }`}
                  >
                    {tab}
                  </div>
                ))}
              </div>

              {/* Form fields */}
              <div className="grid grid-cols-2 gap-3">
                {[["Full Name", "John Doe"], ["Job Title", "Senior Software Engineer"], ["Email", "john@example.com"], ["Phone", "+1 (555) 000-0000"]].map(([label, value]) => (
                  <div key={label}>
                    <div className="text-slate-500 text-[10px] mb-1">{label}</div>
                    <div className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-slate-300 text-xs">{value}</div>
                  </div>
                ))}
                <div className="col-span-2">
                  <div className="text-slate-500 text-[10px] mb-1">Professional Summary</div>
                  <div className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-slate-300 text-xs leading-relaxed">
                    Senior Software Engineer with 6+ years of experience building scalable web applications...
                  </div>
                </div>
              </div>
            </div>

            {/* Preview panel */}
            <div className="w-64 bg-white rounded-l-none rounded-r-none m-4 ml-0 rounded-xl overflow-hidden shrink-0 hidden lg:block">
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 text-white">
                <div className="font-bold text-sm">John Doe</div>
                <div className="text-indigo-100 text-xs">Senior Software Engineer</div>
                <div className="text-indigo-200 text-[10px] mt-1">john@example.com</div>
              </div>
              <div className="p-3 space-y-3">
                {["Experience", "Education", "Skills"].map((section) => (
                  <div key={section}>
                    <div className="text-slate-800 font-bold text-[10px] uppercase tracking-wider border-b border-slate-200 pb-1 mb-1.5">{section}</div>
                    <div className="space-y-1">
                      <div className="h-2 bg-slate-200 rounded w-full" />
                      <div className="h-2 bg-slate-200 rounded w-4/5" />
                      <div className="h-2 bg-slate-100 rounded w-3/4" />
                    </div>
                  </div>
                ))}
                <div className="flex flex-wrap gap-1 mt-2">
                  {["React", "TypeScript", "Node.js", "AWS"].map((skill) => (
                    <span key={skill} className="bg-indigo-100 text-indigo-700 text-[9px] px-1.5 py-0.5 rounded">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
