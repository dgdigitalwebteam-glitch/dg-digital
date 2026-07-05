import { motion } from "framer-motion";
import {
  FaLaptopCode,
  FaShoppingCart,
  FaMobileAlt,
  FaSearch,
  FaPalette,
  FaTools,
} from "react-icons/fa";

const services = [
  {
    icon: <FaLaptopCode />,
    title: "Website Development",
    description:
      "Professional business websites built with modern technologies and responsive design.",
  },
  {
    icon: <FaShoppingCart />,
    title: "E-Commerce Solutions",
    description:
      "Complete online stores with secure payments, product management and fast performance.",
  },
  {
    icon: <FaMobileAlt />,
    title: "Responsive Design",
    description:
      "Every website works perfectly on desktop, tablet and mobile devices.",
  },
  {
    icon: <FaSearch />,
    title: "SEO Optimization",
    description:
      "Improve Google visibility with clean code, speed optimization and SEO best practices.",
  },
  {
    icon: <FaPalette />,
    title: "UI / UX Design",
    description:
      "Modern, attractive and user-friendly interfaces that increase customer engagement.",
  },
  {
    icon: <FaTools />,
    title: "Maintenance & Support",
    description:
      "Regular updates, bug fixes, security improvements and technical support.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold uppercase tracking-widest">
            Our Services
          </span>

          <h2 className="text-4xl font-bold mt-4 text-gray-900">
            Digital Solutions That Help Businesses Grow
          </h2>

          <p className="text-gray-600 mt-5 max-w-3xl mx-auto">
            DG Digital delivers professional web solutions designed to
            strengthen your online presence, attract more customers and grow
            your business.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100"
            >
              <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-3xl mb-6">
                {service.icon}
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {service.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {service.description}
              </p>

              <button className="mt-8 text-blue-600 font-semibold hover:translate-x-1 transition">
                Learn More →
              </button>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
