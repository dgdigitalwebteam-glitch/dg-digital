import React from "react";

const testimonials = [
  {
    name: "Ali Hassan",
    role: "Startup Founder",
    feedback:
      "Excellent work! Website was fast, modern, and exactly what I wanted. Highly recommended.",
  },
  {
    name: "Sara Khan",
    role: "Business Owner",
    feedback:
      "Very professional team. They delivered my project on time with amazing design quality.",
  },
  {
    name: "John Smith",
    role: "Marketing Manager",
    feedback:
      "Great communication and clean UI design. Our landing page conversions improved a lot.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-black text-white py-20 px-6 md:px-20" id="testimonials">
      
      {/* Heading */}
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-bold text-cyan-400">
          Testimonials
        </h2>
        <p className="text-white/60 mt-3">
          What our clients say about us
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((item, index) => (
          <div
            key={index}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition duration-300 hover:-translate-y-2"
          >
            {/* Quote */}
            <p className="text-white/70 text-sm leading-relaxed">
              “{item.feedback}”
            </p>

            {/* Name */}
            <h3 className="mt-6 font-semibold text-cyan-300">
              {item.name}
            </h3>

            {/* Role */}
            <p className="text-white/50 text-xs">{item.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
