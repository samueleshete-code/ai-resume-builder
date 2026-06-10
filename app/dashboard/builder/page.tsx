"use client";
import { useState } from "react";
import ResumeEditor from "@/components/dashboard/ResumeEditor";
import ResumePreview from "@/components/dashboard/ResumePreview";

export default function BuilderPage() {
  const [activeSection, setActiveSection] = useState<"personal" | "experience" | "education" | "skills">("personal");

  const sections = [
    { id: "personal", label: "Personal Info", icon: "👤" },
    { id: "experience", label: "Experience", icon: "💼" },
    { id: "education", label: "Education", icon: "🎓" },
    { id: "skills", label: "Skills", icon: "⚡" },
  ] as const;

  return (
    <div className="h-full flex overflow-hidden">
      {/* Section nav */}
      <div className="w-48 bg-[#0d0d1a] border-r border-white/10 p-3 space-y-1 shrink-0">
        <p className="text-slate-500 text-[10px] uppercase tracking-wider font-semibold px-3 py-2">Sections</p>
        {sections.map((s) => (
          <button
            key={s.id}
            onClick={() => setActiveSection(s.id)}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 text-left ${
              activeSection === s.id
                ? "bg-indigo-500/15 text-indigo-300 border border-indigo-500/20"
                : "text-slate-500 hover:text-slate-300 hover:bg-white/5"
            }`}
          >
            <span>{s.icon}</span>
            <span className="font-medium">{s.label}</span>
          </button>
        ))}

        <div className="pt-4 border-t border-white/10 mt-4">
          <p className="text-slate-500 text-[10px] uppercase tracking-wider font-semibold px-3 py-2">AI Tools</p>
          <button className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-slate-500 hover:text-indigo-300 hover:bg-indigo-500/10 transition-all duration-200 text-left">
            <span>✨</span>
            <span className="font-medium">AI Suggestions</span>
          </button>
          <button className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-slate-500 hover:text-purple-300 hover:bg-purple-500/10 transition-all duration-200 text-left">
            <span>🎯</span>
            <span className="font-medium">ATS Checker</span>
          </button>
        </div>
      </div>

      {/* Editor + Preview */}
      <div className="flex-1 flex overflow-hidden">
        <ResumeEditor activeSection={activeSection} />
        <ResumePreview />
      </div>
    </div>
  );
}
