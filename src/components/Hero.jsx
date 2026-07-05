import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaCheckCircle,
  FaCode,
  FaGlobe,
  FaLaptopCode,
  FaWhatsapp,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="bg-gradient-to-b from-blue-50 via-white to-white py-20"
    >
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold mb-6">
            🚀 Professional Web Development Agency
          </span>

          <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900">
            Build Your
            <span className="text-blue-600"> Dream Website </span>
            With DG Digital
          </h1>

          <p className="text-gray-600 text-lg mt-6 leading-8">
            We design modern, responsive and high-performance business
            websites, eCommerce stores and digital solutions that help
            companies grow faster online.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">
            <a
              href="#contact"
              className="bg-blue-600 hover:bg-blue-700 text-white px-7 py-4 rounded-xl font-semibold flex items-center gap-2 transition"
            >
              Get Free Quote
              <FaArrowRight />
            </a>

            <a
              href="https://wa.me/923713727350"
              target="_blank"
              rel="noreferrer"
              className="border border-green-500 text-green-600 hover:bg-green-500 hover:text-white px-7 py-4 rounded-xl font-semibold flex items-center gap-2 transition"
            >
              <FaWhatsapp />
              WhatsApp
            </a>
          </div>

          <div className="grid grid-cols-2 gap-5 mt-12">
            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-green-500 text-xl" />
              <span>Modern UI Design</span>
            </div>

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-green-500 text-xl" />
              <span>SEO Friendly</span>
            </div>

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-green-500 text-xl" />
              <span>Fast Performance</span>
            </div>

            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-green-500 text-xl" />
              <span>100% Responsive</span>
            </div>
          </div>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="bg-white rounded-3xl shadow-2xl p-10 border">

            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-bold">
                DG Digital
              </h3>

              <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
                Online
              </span>
            </div>

            <div className="space-y-5">

              <div className="flex items-center gap-4 bg-gray-50 p-5 rounded-2xl">
                <FaLaptopCode className="text-blue-600 text-3xl" />

                <div>
                  <h4 className="font-bold">
                    Website Development
                  </h4>

                  <p className="text-gray-500 text-sm">
                    Responsive & Modern Websites
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-gray-50 p-5 rounded-2xl">
                <FaCode className="text-purple-600 text-3xl" />

                <div>
                  <h4 className="font-bold">
                    Custom Web Apps
                  </h4>

                  <p className="text-gray-500 text-sm">
                    React • Tailwind CSS
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-gray-50 p-5 rounded-2xl">
                <FaGlobe className="text-green-600 text-3xl" />

                <div>
                  <h4 className="font-bold">
                    Global Services
                  </h4>

                  <p className="text-gray-500 text-sm">
                    Clients Worldwide
                  </p>
                </div>
              </div>

            </div>

            <div className="grid grid-cols-3 gap-4 mt-10">

              <div className="text-center">
                <h2 className="text-3xl font-bold text-blue-600">
                  100+
                </h2>

                <p className="text-gray-500 text-sm">
                  Projects
                </p>
              </div>

              <div className="text-center">
                <h2 className="text-3xl font-bold text-blue-600">
                  50+
                </h2>

                <p className="text-gray-500 text-sm">
                  Clients
                </p>
              </div>

              <div className="text-center">
                <h2 className="text-3xl font-bold text-blue-600">
                  24/7
                </h2>

                <p className="text-gray-500 text-sm">
                  Support
                </p>
              </div>

            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
