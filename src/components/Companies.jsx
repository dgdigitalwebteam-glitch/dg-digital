import { motion } from "framer-motion";

const companies = [
  "Google",
  "Microsoft",
  "Amazon",
  "Meta",
  "Shopify",
  "Stripe",
];

export default function Companies() {
  return (
    <section className="py-16 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >

          <p className="text-center text-gray-500 font-semibold uppercase tracking-widest mb-10">
            Trusted Technologies & Platforms
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">

            {companies.map((company) => (
              <div
                key={company}
                className="bg-gray-50 border border-gray-200 rounded-2xl p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <h3 className="text-lg font-bold text-gray-700">
                  {company}
                </h3>
              </div>
            ))}

          </div>

        </motion.div>

      </div>
    </section>
  );
}
