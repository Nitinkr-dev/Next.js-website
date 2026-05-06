const highlights = [
  {
    title: "One-Stop Shop",
    desc: "Paints · Pipes · Cement · Sanitary · Electrical · Tools · Machinery",
    className: "bg-white border border-border col-span-2",
    titleClass: "text-navy",
    descClass: "text-gray-500",
  },
  {
    title: "Bulk Orders",
    desc: "Special pricing for contractors & builders",
    className: "bg-navy",
    titleClass: "text-secondary",
    descClass: "text-blue-200",
  },
  {
    title: "Free Advice",
    desc: "Expert material selection for your project",
    className: "bg-white border border-secondary",
    titleClass: "text-navy",
    descClass: "text-gray-500",
  },
];

import { MapPinIcon, PhoneIcon, MailIcon } from "./Icons";

const contactTags = [
  { icon: <MapPinIcon className="w-4 h-4" />, text: "Rudrapur, U.S. Nagar" },
  { icon: <PhoneIcon className="w-4 h-4" />, text: "+91 75000 66650", href: "tel:+917500066650" },
  { icon: <MailIcon className="w-4 h-4" />, text: "sabir4ansari@gmail.com", href: "mailto:sabir4ansari@gmail.com" },
];

export default function About() {
  return (
    <section id="about" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        {/* Text */}
        <div>
          <div className="section-line mb-4" />
          <h2 className="font-display text-4xl font-bold text-primary mb-5">Welcome to Bharat Enterprises</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Located at Preetvihar Rd, Fazalpur Mehrola, Rudrapur, Bharat Enterprises provides heavy
            engineering, fabrication, and turnkey industrial services across Uttarakhand.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            We are certified (GST, PFSI, Udyam) and offer manufacturing, tin shade fabrication,
            trolley production, civil works, repair & maintenance and skilled manpower supply.
          </p>

          <div className="flex flex-wrap gap-3">
            {contactTags.map((t) =>
              t.href ? (
                <a
                  key={t.text}
                  href={t.href}
                  className="product-tag flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium hover:bg-yellow-100 transition-colors"
                >
                  <span>{t.icon}</span>
                  {t.text}
                </a>
              ) : (
                <span
                  key={t.text}
                  className="product-tag flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium"
                >
                  <span>{t.icon}</span>
                  {t.text}
                </span>
              )
            )}
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {highlights.map((h) => (
            <div key={h.title} className={`rounded-xl p-5 ${h.className}`}>
              <p className={`font-display font-bold text-xl mb-1 ${h.titleClass}`}>{h.title}</p>
              <p className={`text-sm ${h.descClass}`}>{h.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
