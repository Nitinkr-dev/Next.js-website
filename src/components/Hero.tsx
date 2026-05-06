import Reveal from "@/components/Reveal";

const stats = [
  { value: "500+", label: "Projects Completed" },
  { value: "30+", label: "Years of Excellence" },
  { value: "10+", label: "Expert Engineers" },
  { value: "150+", label: "Happy Clients" },
];

export default function Hero() {
  return (
    <section className="relative py-20 sm:py-28 px-4 overflow-hidden bg-muted text-primary">
  <div className="absolute inset-0 bg-[url('/hero-bg.svg')] bg-cover bg-center opacity-70 -z-10" />

      {/* animated decorative background shapes */}
      <div aria-hidden className="absolute inset-0 -z-20 pointer-events-none">
        <svg className="absolute left-8 top-12 w-56 h-56 opacity-40 float-y" style={{ animationDuration: '9s', animationDelay: '0s' }} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g1" x1="0%" x2="100%">
              <stop offset="0%" stopColor="#FFF3CC" />
              <stop offset="100%" stopColor="#EAF2FF" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="100" r="80" fill="url(#g1)" />
        </svg>

        <svg className="absolute right-12 top-32 w-72 h-72 opacity-28 float-y" style={{ animationDuration: '12s', animationDelay: '0.6s' }} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g2" x1="0%" x2="100%">
              <stop offset="0%" stopColor="#FDE7A9" />
              <stop offset="100%" stopColor="#F6F9FF" />
            </linearGradient>
          </defs>
          <rect x="10" y="10" width="180" height="180" rx="40" fill="url(#g2)" />
        </svg>

        <svg className="absolute -left-10 bottom-8 w-40 h-40 opacity-24 float-y" style={{ animationDuration: '7s', animationDelay: '1.1s' }} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g3" x1="0%" x2="100%">
              <stop offset="0%" stopColor="#FFF6E0" />
              <stop offset="100%" stopColor="#EAF2FF" />
            </linearGradient>
          </defs>
          <path d="M40,80 C40,40 160,10 160,80 C160,150 40,120 40,80 Z" fill="url(#g3)" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        <Reveal distance={40} duration={0.7}>
          <div>
            <p className="inline-flex items-center gap-2 bg-yellow-50 text-primary rounded-full px-3 py-1 text-sm font-semibold mb-6">
              GST · PFSI · UDYAM
            </p>

            <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight mb-4">
              Premium Heavy Engineering
              <br />
              <span className="text-yellow-600">& Structural Fabrication</span>
            </h1>

            <p className="text-gray-700 text-lg mb-8 max-w-md leading-relaxed">
              Bharat Enterprises — turnkey industrial solutions: fabrication, tin shades, trolley
              manufacturing, civil works and skilled manpower supply in Rudrapur.
            </p>

            <div className="flex flex-wrap gap-3">
              <a href="#contact" className="cta-btn px-6 py-3 text-base cta-glow bg-yellow text-primary">
                Get a Quote
              </a>
              <a href="#services" className="outline-btn px-6 py-3 text-base inline-flex items-center gap-2">
                Explore Services
              </a>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} distance={24} duration={0.55} delay={i * 0.1}>
              <div className="stat-card text-center bg-white">
                <p className="font-display text-yellow-600 text-4xl font-bold">{s.value}</p>
                <p className="text-gray-400 text-sm mt-1">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
