import { PhoneIcon, MapPinIcon, MailIcon } from "./Icons";

const contactInfo = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F5C842" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.1 19.79 19.79 0 01.07.46 2 2 0 012.07 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.16 6.16l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
      </svg>
    ),
    label: "Phone",
    value: "+91 75000 66650",
    href: "tel:+917500066650",
    isHighlight: true,
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F5C842" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    label: "Email",
    value: "sabir4ansari@gmail.com",
    href: "mailto:sabir4ansari@gmail.com",
    isHighlight: true,
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F5C842" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    label: "Address",
    value: "Plot No. 19, Fajalpur Mehrola,\nNear Guru Nanak Degree College,\nPreet Vihar, Rudrapur, U.S. Nagar",
    isHighlight: false,
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F5C842" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    label: "Store Hours",
    value: "Mon–Sat: 9:00 AM – 7:00 PM\nSunday: Closed",
    isHighlight: false,
  },
];

const quotePerks = [
  "No obligation quote",
  "Bulk order discounts",
  "GST invoice on every order",
  "Same-day response",
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 bg-muted">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="section-line mx-auto mb-4" />
          <h2 className="font-display text-4xl font-bold text-primary mb-3">Get in Touch</h2>
          <p className="text-gray-600">Ready to start your heavy engineering project? Reach out for a consultation and quote.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-4">
            <div className="rounded-xl p-6 flex items-start gap-4 border border-border bg-primary text-white" style={{ background: '#17305f' }}>
              <div className="contact-info-icon mt-0.5"><PhoneIcon className="w-5 h-5 text-yellow-400" /></div>
              <div>
                <p className="text-yellow-100 text-xs mb-0.5 uppercase tracking-wider font-semibold">Call Us</p>
                <a href="tel:+919634396323" className="font-display font-bold text-xl text-yellow">+91 9634396323</a>
              </div>
            </div>

            <div className="rounded-xl p-6 flex items-start gap-4 border border-border bg-primary text-white" style={{ background: '#17305f' }}>
              <div className="contact-info-icon mt-0.5"><MapPinIcon className="w-5 h-5 text-yellow-400" /></div>
              <div>
                <p className="text-yellow-100 text-xs mb-0.5 uppercase tracking-wider font-semibold">Address</p>
                <p className="text-white text-sm leading-relaxed">Preetvihar Rd, Fazalpur Mehrola, Rudrapur, Uttarakhand 263153</p>
              </div>
            </div>
          </div>

          <div className="bg-yellow rounded-xl p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-display font-bold text-primary text-3xl mb-3">Request a Quote</h3>
              <p className="text-primaryDark text-sm leading-relaxed mb-6">Share your project details and we&apos;ll provide a transparent estimate.</p>
            </div>

            <div className="flex flex-col gap-3">
              <a href="tel:+919634396323" className="flex items-center justify-center gap-2 bg-primary text-white font-display font-semibold text-lg py-3.5 px-6 rounded-lg">
                <PhoneIcon className="w-5 h-5 text-yellow-100" />
                <span>Call +91 9634396323</span>
              </a>
              <a href="mailto:bharatenterprise111@gmail.com" className="flex items-center justify-center gap-2 border-2 border-primary text-primary font-display font-semibold text-base py-3 px-6 rounded-lg">
                <MailIcon className="w-5 h-5 text-primary" />
                <span>Email Us</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
