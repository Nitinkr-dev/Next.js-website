const reasons = [
  {
    emoji: "🏆",
    title: "15+ Years of Trust",
    desc: "Serving Rudrapur's builders, contractors, and homeowners with reliability for over a decade.",
  },
  {
    emoji: "🔖",
    title: "Genuine Products",
    desc: "Only original, branded materials — no counterfeits, no compromises on quality.",
  },
  {
    emoji: "💰",
    title: "Competitive Pricing",
    desc: "Best market rates on cement, paints, and hardware — bulk discounts always available.",
  },
  {
    emoji: "📦",
    title: "Ready Stock",
    desc: "Large inventory ensures you never face delays waiting for materials to arrive.",
  },
  {
    emoji: "🤝",
    title: "Personal Service",
    desc: "Talk directly with Mr. Mo. Sabir Ansari — not a call center, but a real person who cares.",
  },
  {
    emoji: "📄",
    title: "Proper GST Billing",
    desc: "Every transaction comes with a proper GST invoice — complete documentation, always.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="section-line mx-auto mb-4" />
          <h2 className="font-display text-4xl font-bold text-navy mb-3">
            Why Choose Bharat Enterprises?
          </h2>
        </div>

        {/* Reason cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((r) => (
            <div
              key={r.title}
              className="flex gap-4 p-5 rounded-xl border border-border hover:border-secondary hover:shadow-sm transition-all duration-200"
            >
              <div className="text-3xl flex-shrink-0">{r.emoji}</div>
              <div>
                <h4 className="font-display font-bold text-navy text-lg mb-1">{r.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
