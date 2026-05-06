"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const items = [
  {
    name: "Arjun Mehta",
    title: "Plant Manager",
    quote:
      "We hired them for a tin shade and civil work project. The team was professional, the materials used were top quality, and they finished the job on time without any hidden costs.",
  },
  {
    name: "Sarah Khan",
    title: "Operations Head",
    quote:
      "Their trolley manufacturing is excellent. The trolleys are heavy-duty and perfect for our daily factory needs. Great service and very easy to communicate with.",
  },
  {
    name: "Rajesh Kumar",
    title: "Supply Chain Supervisor",
    quote:
    "Bharat Enterprises has been a very reliable partner for us. Their manpower supply is prompt, and the workers are well-trained. Highly recommended.",
  },
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % items.length), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="testimonials" className="py-16 px-4 bg-white">
      <div className="max-w-4xl mx-auto text-center mb-8">
        <h3 className="font-display text-2xl font-bold text-primary mb-2">Client Feedback</h3>
        <p className="text-gray-600">What our clients say about working with us.</p>
      </div>

      <div className="max-w-3xl mx-auto relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.6 }}
            className="bg-primary text-white rounded-xl p-8 shadow-lg"
          >
            <p className="mb-4 leading-relaxed">“{items[idx].quote}”</p>
            <div className="mt-4 text-sm font-semibold">{items[idx].name}</div>
            <div className="text-xs text-yellow-100">{items[idx].title}</div>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-center gap-2 mt-4">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={`w-2 h-2 rounded-full ${i === idx ? "bg-primary" : "bg-gray-300"}`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
