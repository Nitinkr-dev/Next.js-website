const services = [
  {
    emoji: "🚚",
    title: "Bulk Supply & Delivery",
    desc: "We supply cement, wire, and hardware in bulk to construction sites across U.S. Nagar with fast delivery.",
  },
  {
    emoji: "🛒",
    title: "Project Procurement",
    desc: "Share your BOM — we source and supply all materials in one order, saving time and reducing vendor hassle.",
  },
  {
    emoji: "💬",
    title: "Material Consultation",
    desc: "Not sure which product to use? Our team gives you honest, expert advice to pick the right material.",
  },
  {
    emoji: "🏷️",
    title: "Contractor Pricing",
    desc: "Registered contractors get special rates on cement, pipes, paint and other high-volume materials.",
  },
  {
    emoji: "🔁",
    title: "Easy Returns",
    desc: "Unused sealed materials can be returned hassle-free within 7 days of purchase with original invoice.",
  },
  {
    emoji: "📋",
    title: "GST Billing",
    desc: "Proper GST invoices for all purchases — suitable for businesses, contractors, and ITC claims.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 px-4 bg-primary text-white">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="section-line mx-auto mb-4" />
          <h2 className="font-display text-4xl font-bold text-white mb-3">Our Core Expertise</h2>
          <p className="text-yellow-100 max-w-xl mx-auto">
            Fabrication, tin shade works, trolleys, civil works, repair & maintenance, and manpower supply.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <div
              key={s.title}
              className="rounded-xl p-6 border border-navyLight transition-transform hover:scale-105 hover:rotate-[1deg] hover:shadow-xl"
              style={{ background: "#17305f" }}
            >
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center text-2xl mb-4">
                {s.emoji}
              </div>
              <h3 className="font-display font-bold text-white text-xl mb-2">{s.title}</h3>
              <p className="text-blue-200 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
