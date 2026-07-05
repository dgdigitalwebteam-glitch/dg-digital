import React from "react";

const steps = [
  {
    number: "01",
    title: "Planning",
    description:
      "We understand your business goals, audience, and project requirements in detail.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "We create modern UI/UX designs that are clean, attractive, and user-friendly.",
  },
  {
    number: "03",
    title: "Development",
    description:
      "We convert designs into fast, responsive, and scalable web applications.",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "We test everything and deploy your website live with full optimization.",
  },
];

export default function Process() {
  return (
    <section className="bg-black text-white py-20 px-6 md:px-20" id="process">
      
      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-cyan-400">
          Our Process
        </h2>
        <p className="text-white/60 mt-3">
          Simple workflow to deliver high-quality results
        </p>
      </div>

      {/* Steps */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step, index) => (
          <div
            key={index}
            className="relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition duration-300 hover:-translate-y-2"
          >
            {/* Number */}
            <span className="text-5xl font-bold text-cyan-500/30">
              {step.number}
            </span>

            {/* Title */}
            <h3 className="text-xl font-semibold mt-4 text-white">
              {step.title}
            </h3>

            {/* Description */}
            <p className="text-white/60 mt-2 text-sm leading-relaxed">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
