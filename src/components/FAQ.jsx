import React, { useState } from "react";

const faqs = [
  {
    question: "How long does it take to build a website?",
    answer:
      "Usually 3–10 days depending on project size and features required.",
  },
  {
    question: "Do you provide responsive design?",
    answer:
      "Yes, all websites are fully responsive and work on mobile, tablet, and desktop.",
  },
  {
    question: "Can I request changes after delivery?",
    answer:
      "Yes, we offer revisions so you can request changes after initial delivery.",
  },
  {
    question: "Do you also provide hosting?",
    answer:
      "We can help you deploy your website on platforms like Vercel, Netlify, or custom hosting.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-black text-white py-20 px-6 md:px-20" id="faq">
      
      {/* Heading */}
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-bold text-cyan-400">
          FAQ
        </h2>
        <p className="text-white/60 mt-3">
          Frequently asked questions
        </p>
      </div>

      {/* FAQ Items */}
      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((item, index) => (
          <div
            key={index}
            className="border border-white/10 rounded-xl bg-white/5"
          >
            {/* Question */}
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full text-left px-5 py-4 flex justify-between items-center"
            >
              <span className="font-medium">{item.question}</span>
              <span className="text-cyan-400 text-xl">
                {openIndex === index ? "−" : "+"}
              </span>
            </button>

            {/* Answer */}
            {openIndex === index && (
              <div className="px-5 pb-4 text-white/60 text-sm">
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
