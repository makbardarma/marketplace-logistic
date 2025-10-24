import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Budi Santoso",
    role: "Pengusaha E-Commerce",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
    text: "LogiMarket memudahkan saya membandingkan berbagai vendor. Hemat waktu dan biaya!",
  },
  {
    name: "Siti Rahmawati",
    role: "Manager Logistik",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
    text: "Platform yang sangat efisien. Live tracking-nya membantu kami monitor semua pengiriman.",
  },
  {
    name: "Ahmad Wijaya",
    role: "Pemilik Toko Online",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
    text: "Sejak pakai LogiMarket, customer satisfaction kami meningkat drastis. Recommended!",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900 mb-4">
            Apa Kata Mereka?
          </h2>
          <p className="text-lg text-slate-600">
            Testimoni dari pengguna LogiMarket
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center mb-4">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-teal-500"
                />
                <div className="ml-4">
                  <h4 className="text-slate-900 font-semibold">{t.name}</h4>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </div>
              </div>
              <p className="text-slate-600 italic">“{t.text}”</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
