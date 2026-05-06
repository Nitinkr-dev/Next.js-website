const steps = [
  {
    num: "01",
    title: "Share Your Requirements",
    desc: "Call us or visit the store with your material list or project drawings. We'll understand exactly what you need.",
  },
  {
    num: "02",
    title: "Get a Transparent Quote",
    desc: "We provide itemized pricing with no hidden charges. GST invoice included on every order.",
  },
  {
    num: "03",
    title: "Confirm & We Arrange",
    desc: "After order confirmation, we pack and arrange delivery or keep ready for pickup — as you prefer.",
  },
  {
    num: "04",
    title: "Delivered to You",
    desc: "Fast, reliable delivery to your site across Rudrapur and nearby areas. Quality checked before dispatch.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 px-4 bg-muted">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="section-line mx-auto mb-4" />
          <h2 className="font-display text-4xl font-bold text-navy mb-3">How It Works</h2>
          <p className="text-gray-500">From enquiry to delivery — simple and transparent.</p>
        </div>

        {/* Steps */}
        <div className="flex flex-col gap-4">
          {steps.map((step) => (
            <div
              key={step.num}
              className="flex items-start gap-5 bg-white rounded-xl p-6 border border-border"
            >
              <div className="process-num">{step.num}</div>
              <div>
                <h4 className="font-display font-bold text-navy text-xl mb-1">{step.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
