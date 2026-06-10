"use client";

type Section = "personal" | "experience" | "education" | "skills";

export default function ResumeEditor({ activeSection }: { activeSection: Section }) {
  return (
    <div className="flex-1 overflow-y-auto p-6 border-r border-white/10">
      <div className="max-w-xl mx-auto">
        {activeSection === "personal" && <PersonalForm />}
        {activeSection === "experience" && <ExperienceForm />}
        {activeSection === "education" && <EducationForm />}
        {activeSection === "skills" && <SkillsForm />}
      </div>
    </div>
  );
}

function SectionHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-6">
      <h3 className="text-white font-semibold text-lg">{title}</h3>
      <p className="text-slate-500 text-sm">{subtitle}</p>
    </div>
  );
}

function Field({ label, type = "text", placeholder, defaultValue, span = 1 }: {
  label: string; type?: string; placeholder?: string; defaultValue?: string; span?: number;
}) {
  return (
    <div className={span === 2 ? "col-span-2" : "col-span-1"}>
      <label className="block text-slate-300 text-sm font-medium mb-1.5">{label}</label>
      {type === "textarea" ? (
        <textarea
          rows={3}
          defaultValue={defaultValue}
          placeholder={placeholder}
          className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 text-sm outline-none transition-colors resize-none"
        />
      ) : (
        <input
          type={type}
          defaultValue={defaultValue}
          placeholder={placeholder}
          className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 text-sm outline-none transition-colors"
        />
      )}
    </div>
  );
}

function PersonalForm() {
  return (
    <div>
      <SectionHeader title="Personal Information" subtitle="Your basic contact and profile details" />
      <div className="grid grid-cols-2 gap-4">
        <Field label="First Name" placeholder="John" defaultValue="John" />
        <Field label="Last Name" placeholder="Doe" defaultValue="Doe" />
        <Field label="Job Title" placeholder="Software Engineer" defaultValue="Senior Software Engineer" span={2} />
        <Field label="Email" type="email" placeholder="john@example.com" defaultValue="john@example.com" />
        <Field label="Phone" type="tel" placeholder="+1 (555) 000-0000" defaultValue="+1 (555) 123-4567" />
        <Field label="Location" placeholder="San Francisco, CA" defaultValue="San Francisco, CA" />
        <Field label="LinkedIn" placeholder="linkedin.com/in/johndoe" defaultValue="linkedin.com/in/johndoe" />
        <Field
          label="Professional Summary"
          type="textarea"
          defaultValue="Senior Software Engineer with 6+ years building scalable web applications. Passionate about clean code, developer experience, and shipping fast."
          span={2}
        />
      </div>
      <AISuggestionBanner text="AI can rewrite your summary to be 3x more impactful for this role." />
    </div>
  );
}

function ExperienceForm() {
  return (
    <div>
      <SectionHeader title="Work Experience" subtitle="Add your most recent positions first" />
      <div className="space-y-6">
        {[
          { company: "TechCorp Inc.", title: "Senior Software Engineer", period: "Jan 2022 – Present" },
          { company: "Startup XYZ", title: "Full Stack Developer", period: "Mar 2020 – Dec 2021" },
        ].map((job, i) => (
          <div key={i} className="bg-white/[0.03] border border-white/10 rounded-xl p-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">Position {i + 1}</span>
              <button className="text-slate-600 hover:text-red-400 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Company" defaultValue={job.company} />
              <Field label="Job Title" defaultValue={job.title} />
              <Field label="Start Date" placeholder="Jan 2022" defaultValue={job.period.split("–")[0].trim()} />
              <Field label="End Date" placeholder="Present" defaultValue={job.period.split("–")[1]?.trim()} />
              <Field label="Key Achievements" type="textarea" placeholder="• Built X that improved Y by Z%..." span={2} />
            </div>
          </div>
        ))}
      </div>
      <button className="mt-4 w-full py-3 border border-dashed border-white/20 rounded-xl text-slate-500 hover:text-indigo-300 hover:border-indigo-500/50 transition-colors text-sm flex items-center justify-center gap-2">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        Add another position
      </button>
    </div>
  );
}

function EducationForm() {
  return (
    <div>
      <SectionHeader title="Education" subtitle="Your degrees and certifications" />
      <div className="bg-white/[0.03] border border-white/10 rounded-xl p-4 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Institution" defaultValue="MIT" span={2} />
          <Field label="Degree" defaultValue="B.S. Computer Science" span={2} />
          <Field label="Start Year" defaultValue="2014" />
          <Field label="End Year" defaultValue="2018" />
          <Field label="GPA (optional)" placeholder="3.9 / 4.0" />
          <Field label="Honors (optional)" placeholder="Summa Cum Laude" />
        </div>
      </div>
      <button className="mt-4 w-full py-3 border border-dashed border-white/20 rounded-xl text-slate-500 hover:text-indigo-300 hover:border-indigo-500/50 transition-colors text-sm flex items-center justify-center gap-2">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        Add another degree
      </button>
    </div>
  );
}

function SkillsForm() {
  const skills = ["React", "TypeScript", "Node.js", "Python", "AWS", "PostgreSQL", "Docker", "GraphQL"];
  return (
    <div>
      <SectionHeader title="Skills" subtitle="Add your technical and professional skills" />
      <div className="mb-4">
        <label className="block text-slate-300 text-sm font-medium mb-1.5">Add skill</label>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="e.g. React, Python, Leadership..."
            className="flex-1 bg-white/5 border border-white/10 hover:border-white/20 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 text-sm outline-none transition-colors"
          />
          <button className="bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/30 text-indigo-300 px-4 py-2 rounded-xl text-sm font-medium transition-colors">
            Add
          </button>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span key={skill} className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 text-slate-300 px-3 py-1.5 rounded-lg text-sm group hover:border-red-500/30 transition-colors cursor-pointer">
            {skill}
            <svg className="w-3 h-3 text-slate-600 group-hover:text-red-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </span>
        ))}
      </div>
      <AISuggestionBanner text="Based on your experience, AI suggests adding: Redis, CI/CD, System Design." />
    </div>
  );
}

function AISuggestionBanner({ text }: { text: string }) {
  return (
    <div className="mt-6 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-xl p-4 flex items-start gap-3">
      <span className="text-lg">✨</span>
      <div className="flex-1 min-w-0">
        <p className="text-slate-300 text-sm">{text}</p>
        <button className="text-indigo-400 hover:text-indigo-300 text-xs font-medium mt-1.5 transition-colors">
          Apply AI suggestion →
        </button>
      </div>
    </div>
  );
}
