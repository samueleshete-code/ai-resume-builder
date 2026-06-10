import Link from "next/link";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for getting started",
    features: [
      "1 resume",
      "3 basic templates",
      "PDF export",
      "ATS score check",
      "Email support",
    ],
    cta: "Get Started Free",
    href: "/signup",
    popular: false,
    gradient: "from-slate-700 to-slate-800",
  },
  {
    name: "Pro",
    price: "$9",
    period: "per month",
    description: "For active job seekers",
    features: [
      "Unlimited resumes",
      "20+ premium templates",
      "AI suggestions (100/mo)",
      "ATS optimization",
      "Job-specific tailoring",
      "Priority support",
    ],
    cta: "Start Pro",
    href: "/signup",
    popular: true,
    gradient: "from-indigo-600 to-purple-600",
  },
  {
    name: "Premium",
    price: "$19",
    period: "per month",
    description: "For power users & teams",
    features: [
      "Everything in Pro",
      "Unlimited AI suggestions",
      "Cover letter generator",
      "LinkedIn profile review",
      "Interview prep AI",
      "Dedicated account manager",
    ],
    cta: "Start Premium",
    href: "/signup",
    popular: false,
    gradient: "from-purple-700 to-pink-700",
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-xs text-pink-300 mb-4 border border-pink-500/30">
            Simple pricing
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Invest in your career
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            One good resume can change everything. Cancel anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`relative rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 ${
                plan.popular
                  ? "ring-2 ring-indigo-500 shadow-2xl shadow-indigo-500/20"
                  : "border border-white/10"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />
              )}
              {plan.popular && (
                <div className="absolute top-3 right-3">
                  <span className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs px-2.5 py-1 rounded-full font-medium">
                    Most popular
                  </span>
                </div>
              )}

              <div className="glass p-6">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${plan.gradient} mb-4 flex items-center justify-center`}>
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>

                <h3 className="text-white font-bold text-xl mb-1">{plan.name}</h3>
                <p className="text-slate-500 text-sm mb-4">{plan.description}</p>

                <div className="flex items-end gap-1 mb-6">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-slate-400 text-sm mb-1">/{plan.period}</span>
                </div>

                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2.5 text-sm text-slate-300">
                      <svg className="w-4 h-4 text-indigo-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href={plan.href}
                  className={`block w-full text-center py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                    plan.popular
                      ? "bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white hover:shadow-lg hover:shadow-indigo-500/25"
                      : "bg-white/10 hover:bg-white/15 text-white border border-white/10"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
