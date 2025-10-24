import { motion } from "framer-motion";
import { ImageWithFallback } from "@/components/common/ImageWithFallback";

export default function CompanyProfileSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900 mb-6">
            Profil Perusahaan
          </h2>
          <p className="text-lg text-slate-600 mb-6">
            LogiMarket berdiri tahun 2023 dengan visi merevolusi industri
            logistik di Indonesia melalui inovasi teknologi digital.
          </p>
          <p className="text-lg text-slate-600">
            Kami membantu pengirim menemukan vendor terbaik dengan sistem
            perbandingan harga dan tracking real-time yang aman, cepat, dan
            terpercaya.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1709715357520-5e1047a2b691?crop=entropy&fit=max&w=1080"
            alt="Team Meeting"
            className="rounded-2xl shadow-2xl"
          />
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-[#2563EB] to-[#F97316] rounded-2xl opacity-20 blur-2xl" />
        </motion.div>
      </div>
    </section>
  );
}
