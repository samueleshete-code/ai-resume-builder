export default function ResumePreview() {
  return (
    <div className="w-[380px] shrink-0 bg-[#0a0a14] border-l border-white/10 overflow-y-auto hidden lg:block">
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">Live Preview</span>
          <div className="flex gap-1.5">
            <button className="text-slate-600 hover:text-slate-300 p-1 rounded transition-colors" aria-label="Zoom out">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10H7" />
              </svg>
            </button>
            <button className="text-slate-600 hover:text-slate-300 p-1 rounded transition-colors" aria-label="Zoom in">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
              </svg>
            </button>
          </div>
        </div>

        {/* A4 paper */}
        <div className="bg-white rounded-lg shadow-2xl text-gray-900 text-[10px] leading-relaxed overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-700 px-5 py-5 text-white">
            <h2 className="text-lg font-bold tracking-tight">John Doe</h2>
            <p className="text-indigo-200 text-xs mt-0.5">Senior Software Engineer</p>
            <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2 text-[9px] text-indigo-200">
              <span>john@example.com</span>
              <span>+1 (555) 123-4567</span>
              <span>San Francisco, CA</span>
            </div>
          </div>

          <div className="px-5 py-4 space-y-4">
            {/* Summary */}
            <div>
              <SectionTitle>Summary</SectionTitle>
              <p className="text-gray-600 text-[9px] leading-relaxed">
                Senior Software Engineer with 6+ years building scalable web applications. Passionate about clean code, developer experience, and shipping fast.
              </p>
            </div>

            {/* Experience */}
            <div>
              <SectionTitle>Experience</SectionTitle>
              <div className="space-y-3">
                {[
                  {
                    title: "Senior Software Engineer",
                    company: "TechCorp Inc.",
                    period: "Jan 2022 – Present",
                    bullets: ["Led development of core platform serving 2M+ users", "Reduced page load time by 45% through optimization", "Mentored 4 junior engineers"],
                  },
                  {
                    title: "Full Stack Developer",
                    company: "Startup XYZ",
                    period: "Mar 2020 – Dec 2021",
                    bullets: ["Built React dashboard used by 50+ enterprise clients", "Designed REST API processing 10K req/day"],
                  },
                ].map((job, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-semibold text-gray-800 text-[10px]">{job.title}</div>
                        <div className="text-indigo-600 text-[9px] font-medium">{job.company}</div>
                      </div>
                      <div className="text-gray-400 text-[8px] shrink-0">{job.period}</div>
                    </div>
                    <ul className="mt-1 space-y-0.5 ml-2">
                      {job.bullets.map((b, j) => (
                        <li key={j} className="text-gray-600 text-[9px] before:content-['•'] before:mr-1 before:text-indigo-500">{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <SectionTitle>Education</SectionTitle>
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-semibold text-gray-800 text-[10px]">B.S. Computer Science</div>
                  <div className="text-indigo-600 text-[9px]">MIT</div>
                </div>
                <div className="text-gray-400 text-[8px]">2014 – 2018</div>
              </div>
            </div>

            {/* Skills */}
            <div>
              <SectionTitle>Skills</SectionTitle>
              <div className="flex flex-wrap gap-1">
                {["React", "TypeScript", "Node.js", "Python", "AWS", "PostgreSQL", "Docker", "GraphQL"].map((skill) => (
                  <span key={skill} className="bg-indigo-50 text-indigo-700 border border-indigo-100 px-2 py-0.5 rounded text-[8px] font-medium">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ATS score */}
        <div className="mt-4 bg-[#111122] border border-white/10 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-400 text-xs font-medium">ATS Score</span>
            <span className="text-emerald-400 text-sm font-bold">87%</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-1.5">
            <div className="bg-gradient-to-r from-indigo-500 to-emerald-500 h-1.5 rounded-full" style={{ width: "87%" }} />
          </div>
          <p className="text-slate-500 text-xs mt-2">Add more quantified achievements to reach 95%+</p>
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-2">
      <h4 className="text-[10px] font-bold text-gray-800 uppercase tracking-wider">{children}</h4>
      <div className="flex-1 h-px bg-indigo-200" />
    </div>
  );
}
