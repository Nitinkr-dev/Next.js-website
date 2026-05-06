"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Where is Bharat Enterprises located?",
    a: "We are at Plot No. 19, Fajalpur Mehrola, Near Guru Nanak Degree College, Preet Vihar, Rudrapur, U.S. Nagar, Uttarakhand.",
  },
  {
    q: "Do you deliver to construction sites?",
    a: "Yes, we offer delivery for bulk orders across Rudrapur and nearby areas. Contact us to arrange delivery for your site.",
  },
  {
    q: "Are you an authorized Asian Paints dealer?",
    a: "Yes, we are an authorized dealer for Asian Paints products including Royale, Apex, Tractor Emulsion, and more. All products are 100% genuine.",
  },
  {
    q: "Can I get a GST invoice?",
    a: "Absolutely. We provide proper GST invoices for every purchase, making it easy for businesses to claim ITC.",
  },
  {
    q: "How do I get a price quote?",
    a: "Call us at +91 75000 66650 or email sabir4ansari@gmail.com with your material list. We'll send you a detailed quote promptly.",
  },
  {
    q: "Do you offer bulk or contractor discounts?",
    a: "Yes! Registered contractors and bulk buyers receive preferential pricing. Get in touch to discuss rates for your project.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white border border-border rounded-xl overflow-hidden">
      <button
        className="w-full flex items-center justify-between p-5 text-left gap-4"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="font-display font-semibold text-navy text-lg leading-snug">{q}</span>
        <span
          className="flex-shrink-0 w-7 h-7 rounded-full bg-yellow-50 border border-secondary flex items-center justify-center transition-transform duration-200"
          style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M7 2v10M2 7h10" stroke="#0D2B5E" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </span>
      </button>

      <div
        className="overflow-hidden transition-all duration-300"
        style={{ maxHeight: open ? "200px" : "0px" }}
      >
        <p className="px-5 pb-5 text-gray-500 text-sm leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <section className="py-20 px-4 bg-muted">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="section-line mx-auto mb-4" />
          <h2 className="font-display text-4xl font-bold text-navy mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-500">Quick answers to common questions.</p>
        </div>

        {/* Accordion */}
        <div className="flex flex-col gap-3">
          {faqs.map((f) => (
            <FAQItem key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </div>
    </section>
  );
}
