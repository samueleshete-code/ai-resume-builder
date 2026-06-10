const templates = [
  { name: "Modern Pro", category: "Tech", color: "from-indigo-600 to-purple-700", popular: true },
  { name: "Executive", category: "Finance", color: "from-slate-700 to-slate-900", popular: false },
  { name: "Creative Edge", category: "Design", color: "from-pink-600 to-rose-700", popular: false },
  { name: "Clean Minimal", category: "All", color: "from-blue-600 to-cyan-700", popular: true },
  { name: "Impact", category: "Sales", color: "from-orange-600 to-amber-700", popular: false },
  { name: "Scholar", category: "Academic", color: "from-emerald-600 to-teal-700", popular: false },
];

export default function TemplatesPage() {
  return (
    <div className="h-full overflow-y-auto p-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white mb-1">Templates</h2>
          <p className="text-slate-400 text-sm">Choose a template that fits your industry and style</p>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {["All", "Tech", "Finance", "Design", "Sales", "Academic"].map((cat, i) => (
            <button
              key={cat}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                i === 0
                  ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
                  : "text-slate-500 bg-white/5 hover:bg-white/10 hover:text-slate-300 border border-transparent"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {templates.map((tpl, i) => (
            <div
              key={i}
              className="group bg-[#111122] border border-white/10 hover:border-white/20 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              {/* Preview */}
              <div className="relative h-44 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${tpl.color} opacity-80`} />
                <div className="relative p-4 text-white">
                  <div className="font-bold text-sm">John Doe</div>
                  <div className="text-white/70 text-xs">Senior Engineer</div>
                  <div className="mt-2 space-y-1">
                    {[...Array(3)].map((_, j) => (
                      <div key={j} className={`h-1.5 rounded bg-white/30 ${j === 1 ? "w-3/4" : j === 2 ? "w-1/2" : "w-full"}`} />
                    ))}
                  </div>
                </div>
                {tpl.popular && (
                  <div className="absolute top-2 right-2 bg-white/20 backdrop-blur text-white text-[10px] px-2 py-0.5 rounded-full font-medium">
                    Popular
                  </div>
                )}
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button className="bg-white text-gray-900 text-xs font-semibold px-4 py-2 rounded-lg">
                    Use Template
                  </button>
                </div>
              </div>

              <div className="p-4 flex items-center justify-between">
                <div>
                  <div className="text-white font-medium text-sm">{tpl.name}</div>
                  <div className="text-slate-500 text-xs">{tpl.category}</div>
                </div>
                <button className="text-indigo-400 hover:text-indigo-300 text-xs font-medium transition-colors">
                  Preview →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
