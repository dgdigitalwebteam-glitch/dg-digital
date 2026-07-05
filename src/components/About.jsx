import React from "react";

export default function About() {
  return (
    <section className="bg-black text-white py-20 px-6 md:px-20" id="about">
      <div className="text-center">
        <h2 className="text-4xl font-bold text-cyan-400">About Us</h2>
        <p className="text-white/60 mt-4 max-w-2xl mx-auto">
          We are a modern digital agency building fast, responsive and
          professional websites using React and Tailwind CSS.
        </p>
      </div>
    </section>
  );
}
