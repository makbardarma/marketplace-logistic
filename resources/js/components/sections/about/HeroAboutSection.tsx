import { motion } from "framer-motion";
import { Link } from "@inertiajs/react";


export default function HeroAboutSection() {
  const stats = [
    { number: "10,000+", label: "Pengiriman Sukses" },
    { number: "50+", label: "Vendor Aktif" },
    { number: "5,000+", label: "Pengguna Aktif" },
    { number: "25+", label: "Kota Terjangkau" },
  ];

  return (
    <section className="relative py-24 bg-gradient-to-br from-[#2563EB]/10 via-white to-[#F97316]/10 overflow-hidden text-center">
      {/* ===== Animated Background ===== */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-20 right-10 w-96 h-96 bg-[#2563EB] rounded-full opacity-20 blur-3xl"
          animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
          transition={{ duration: 18, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 left-10 w-80 h-80 bg-[#F97316] rounded-full opacity-20 blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], rotate: [360, 180, 0] }}
          transition={{ duration: 15, repeat: Infinity }}
        />
      </div>

      {/* ===== Hero Content ===== */}
      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <motion.h1
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Tentang{" "}
          <span className="bg-gradient-to-r from-[#2563EB] to-[#F97316] bg-clip-text text-transparent">
            LogiMarket
          </span>
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Platform marketplace logistik digital yang menghubungkan pengirim,
          perusahaan, dan vendor profesional di seluruh Indonesia.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row justify-center items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <Link
            href="/"
            className="bg-gradient-to-r from-[#2563EB] to-[#F97316] hover:from-[#1d4ed8] hover:to-[#fb923c] text-white px-8 py-4 rounded-xl text-lg shadow-md hover:shadow-lg transition-all duration-300"
          >
            Kembali ke Beranda
          </Link>
          <Link
            href="/contact"
            className="border-2 border-[#2563EB] hover:border-[#F97316] text-[#2563EB] hover:text-[#F97316] px-8 py-4 rounded-xl text-lg transition-all duration-300"
          >
            Hubungi Kami
          </Link>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              className="text-center"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="text-4xl lg:text-5xl font-semibold bg-gradient-to-r from-[#2563EB] to-[#F97316] bg-clip-text text-transparent mb-2">
                {s.number}
              </div>
              <div className="text-slate-600">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
