import React from "react";

export default function Footer() {
  return (
    <footer className="bg-black text-white border-t border-white/10 py-10 px-6 md:px-20">
      
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Brand */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold text-cyan-400">
            My Business
          </h2>
          <p className="text-white/50 text-sm mt-2">
            Building modern & responsive websites
          </p>
        </div>

        {/* Links */}
        <div className="flex gap-6 text-sm text-white/60">
          <a href="#home" className="hover:text-cyan-400 transition">Home</a>
          <a href="#services" className="hover:text-cyan-400 transition">Services</a>
          <a href="#portfolio" className="hover:text-cyan-400 transition">Portfolio</a>
          <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
        </div>

        {/* Social */}
        <div className="flex gap-4 text-white/60">
          <a href="#" className="hover:text-cyan-400 transition">Facebook</a>
          <a href="#" className="hover:text-cyan-400 transition">Instagram</a>
          <a href="#" className="hover:text-cyan-400 transition">LinkedIn</a>
        </div>
      </div>

      {/* Bottom */}
      <div className="text-center text-white/40 text-xs mt-8">
        © {new Date().getFullYear()} My Business. All rights reserved.
      </div>
    </footer>
  );
}
