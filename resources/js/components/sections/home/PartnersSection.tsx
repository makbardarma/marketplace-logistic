import { motion } from "framer-motion";

const partners = [
  "JNE",
  "J&T Express",
  "SiCepat",
  "Ninja Xpress",
  "AnterAja",
  "ID Express",
  "Wahana",
  "TIKI",
];

export default function PartnersSection() {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900">
            Partner Vendor Terpercaya
          </h2>
        </motion.div>

        {/* Slider */}
        <div className="relative">
          <motion.div
            className="flex space-x-12"
            animate={{ x: [0, -1000] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            {[...partners, ...partners].map((partner, index) => (
              <motion.div
                key={index}
                className="flex-shrink-0 w-40 h-20 bg-slate-100 rounded-xl flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300"
                whileHover={{ scale: 1.1 }}
              >
                <span className="text-lg text-slate-700 font-medium">
                  {partner}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
