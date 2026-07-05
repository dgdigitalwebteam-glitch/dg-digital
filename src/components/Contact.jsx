import React, { useState } from "react";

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

  const handleSubmit = (e) => {
    e.preventDefault();

    // Here you can connect EmailJS later
    console.log("Form Data:", formData);

    setStatus("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });

    setTimeout(() => setStatus(""), 3000);
  };

  return (
    <section className="bg-black text-white py-20 px-6 md:px-20" id="contact">
      
      {/* Heading */}
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-bold text-cyan-400">
          Contact Us
        </h2>
        <p className="text-white/60 mt-3">
          Let's build something amazing together
        </p>
      </div>

      {/* Form */}
      <div className="max-w-3xl mx-auto bg-white/5 border border-white/10 rounded-2xl p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Name */}
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-black border border-white/10 focus:border-cyan-400 outline-none"
            required
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-black border border-white/10 focus:border-cyan-400 outline-none"
            required
          />

          {/* Message */}
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-black border border-white/10 focus:border-cyan-400 outline-none"
            required
          ></textarea>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-semibold rounded-lg transition"
          >
            Send Message
          </button>

          {/* Status */}
          {status && (
            <p className="text-center text-green-400 text-sm">
              {status}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
