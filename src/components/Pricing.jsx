import React from "react";

const plans = [
  {
    name: "Basic",
    price: "$99",
    features: [
      "1 Landing Page",
      "Responsive Design",
      "Basic SEO Setup",
      "Email Support",
    ],
    highlight: false,
  },
  {
    name: "Standard",
    price: "$199",
    features: [
      "5 Pages Website",
      "Modern UI Design",
      "SEO Optimization",
      "Fast Performance",
      "Priority Support",
    ],
    highlight: true,
  },
  {
    name: "Premium",
    price: "$399",
    features: [
      "Full Business Website",
      "Custom UI/UX Design",
      "Advanced SEO",
      "Admin Dashboard",
      "24/7 Support",
    ],
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section className="bg-black text-white py-20 px-6 md:px-20" id="pricing">
      
      {/* Heading */}
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-bold text-cyan-400">
          Pricing Plans
        </h2>
        <p className="text-white/60 mt-3">
          Choose the plan that fits your business needs
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`rounded-2xl p-8 border transition duration-300 hover:-translate-y-2 ${
              plan.highlight
                ? "bg-cyan-500/10 border-cyan-400 scale-105"
                : "bg-white/5 border-white/10 hover:bg-white/10"
            }`}
          >
            {/* Name */}
            <h3 className="text-2xl font-semibold text-white">
              {plan.name}
            </h3>

            {/* Price */}
            <p className="text-4xl font-bold text-cyan-400 mt-4">
              {plan.price}
            </p>

            {/* Features */}
            <ul className="mt-6 space-y-3 text-white/70 text-sm">
              {plan.features.map((feature, i) => (
                <li key={i}>✔ {feature}</li>
              ))}
            </ul>

            {/* Button */}
            <button className="mt-8 w-full py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 transition text-black font-semibold">
              Get Started
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
