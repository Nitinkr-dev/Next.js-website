const navLinks = [
  { href: "#about", label: "About Us" },
  { href: "#products", label: "Products" },
  { href: "#services", label: "Services" },
  { href: "#why-us", label: "Why Us" },
  { href: "#contact", label: "Contact" },
];

import { PhoneIcon, MailIcon, MapPinIcon } from "./Icons";

const contactDetails = [
  { icon: <PhoneIcon className="w-4 h-4 text-yellow-400" />, text: "+91 75000 66650", href: "tel:+917500066650" },
  { icon: <MailIcon className="w-4 h-4 text-yellow-400" />, text: "sabir4ansari@gmail.com", href: "mailto:sabir4ansari@gmail.com" },
  { icon: <MapPinIcon className="w-4 h-4 text-yellow-400" />, text: "Rudrapur, U.S. Nagar, Uttarakhand" },
];

export default function Footer() {
  return (
    <footer style={{ background: "#081633" }} className="py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-md bg-gray-800 flex items-center justify-center text-white font-bold">BE</div>
              <span className="text-white font-display font-bold text-lg">BHARAT ENTERPRISES</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">Premium heavy engineering and structural fabrication in Rudrapur, Uttarakhand.</p>
          </div>

          <div>
            <h5 className="font-display font-semibold text-base mb-3 text-yellow">Quick Links</h5>
            <div className="flex flex-col gap-1.5 text-gray-300 text-sm">
              <a href="/" className="hover:text-yellow transition-colors">Home</a>
              <a href="/about" className="hover:text-yellow transition-colors">About</a>
              <a href="/services" className="hover:text-yellow transition-colors">Services</a>
              <a href="/projects" className="hover:text-yellow transition-colors">Projects</a>
              <a href="/contact" className="hover:text-yellow transition-colors">Contact</a>
            </div>
          </div>

          <div>
            <h5 className="font-display font-semibold text-base mb-3 text-yellow">Contact</h5>
            <div className="flex flex-col gap-2 text-gray-300 text-sm">
              {contactDetails.map((c, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="text-yellow-400">{c.icon}</span>
                  {c.href ? (
                    <a href={c.href} className="hover:text-yellow transition-colors">{c.text}</a>
                  ) : (
                    <span>{c.text}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-gray-400 text-xs" style={{ borderColor: "#17305f" }}>
          <span>© {new Date().getFullYear()} Bharat Enterprises. All rights reserved.</span>
          <span>GST Registered · PFSI · Udyam</span>
        </div>
      </div>
    </footer>
  );
}
