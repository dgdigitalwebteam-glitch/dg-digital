import React, { useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await emailjs.send(
        "service_6nbj6x7",
        "template_83tgy4e",
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
          time: new Date().toLocaleString(),
        },
        "RuAFV_TMe2HjfvTpi"
      );

      setStatus("✅ Message sent successfully!");
      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      setStatus("❌ Failed to send message.");
    }

    setTimeout(() => setStatus(""), 3000);
  };

  return (
    <section className="bg-black text-white py-20 px-6 md:px-20" id="contact">
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-bold text-cyan-400">
          Contact Us
        </h2>
        <p className="text-white/60 mt-3">
          Let's build something amazing together
        </p>
      </div>

      <div className="max-w-3xl mx-auto bg-white/5 border border-white/10 rounded-2xl p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-black border border-white/10 focus:border-cyan-400 outline-none"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-black border border-white/10 focus:border-cyan-400 outline-none"
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-black border border-white/10 focus:border-cyan-400 outline-none"
            required
          />

          <button
            type="submit"
            className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-semibold rounded-lg transition"
          >
            Send Message
          </button>

          {status && (
            <p className="text-center text-green-400">{status}</p>
          )}
        </form>
      </div>
    </section>
  );
}

