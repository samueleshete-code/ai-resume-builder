const testimonials = [
  {
    quote: "I got hired in 2 weeks using this tool. The AI tailored my resume perfectly for each role. Three interviews, two offers — I couldn't believe it.",
    name: "Sarah K.",
    title: "Software Engineer at Google",
    avatar: "SK",
    color: "from-indigo-500 to-purple-600",
    rating: 5,
  },
  {
    quote: "Best resume builder ever built. I've tried Zety, Resumake, Canva — nothing comes close. The ATS optimization alone is worth 10x the price.",
    name: "Marcus T.",
    title: "Product Manager at Stripe",
    avatar: "MT",
    color: "from-purple-500 to-pink-600",
    rating: 5,
  },
  {
    quote: "Clean, fast, and genuinely professional. My new resume looks like it was designed by a senior designer. Got a 40% salary bump in my new role.",
    name: "Priya R.",
    title: "UX Designer at Figma",
    avatar: "PR",
    color: "from-blue-500 to-indigo-600",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-xs text-amber-300 mb-4 border border-amber-500/30">
            Real results
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            From our users
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Over 50,000 professionals have landed jobs using ResumeAI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="glass rounded-2xl p-6 hover:bg-white/[0.08] transition-all duration-300 hover:-translate-y-1 border border-white/10 hover:border-white/20 flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, j) => (
                  <svg key={j} className="w-4 h-4 text-amber-400 fill-amber-400" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-slate-300 text-sm leading-relaxed flex-1 mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-sm font-bold shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="text-white font-medium text-sm">{t.name}</div>
                  <div className="text-slate-500 text-xs">{t.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
