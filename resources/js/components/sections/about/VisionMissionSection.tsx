import { motion } from "framer-motion";
import { Eye, Target } from "lucide-react";

export default function VisionMissionSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-cyan-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8">
        <motion.div
          className="relative p-8 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-500 text-white"
          whileHover={{ scale: 1.02 }}
        >
          <Eye className="w-12 h-12 mb-4" />
          <h3 className="text-2xl mb-4 font-semibold">Visi Kami</h3>
          <p className="text-white/90">
            Menjadi platform logistik digital terkemuka di Asia Tenggara yang
            menghubungkan jutaan pengirim dengan vendor terpercaya.
          </p>
        </motion.div>

        <motion.div
          className="relative p-8 rounded-2xl bg-gradient-to-br from-cyan-600 to-blue-500 text-white"
          whileHover={{ scale: 1.02 }}
        >
          <Target className="w-12 h-12 mb-4" />
          <h3 className="text-2xl mb-4 font-semibold">Misi Kami</h3>
          <p className="text-white/90">
            Menyediakan solusi logistik inovatif dan terpercaya, membantu bisnis
            berkembang melalui teknologi yang mudah diakses.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
